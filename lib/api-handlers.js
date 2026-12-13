const geminiKey = process.env.GEMINI_API_KEY?.trim();
const wisprKey = process.env.WISPRFLOW_API_KEY?.trim();
const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

function sendJson(response, status, payload) {
  response.status(status).setHeader('Cache-Control', 'no-store');
  return response.json(payload);
}

function getBody(request) {
  if (request.body && typeof request.body === 'object') return request.body;
  if (typeof request.body === 'string') return JSON.parse(request.body || '{}');
  return {};
}

function safeRecord(raw, transcript) {
  const record = raw && typeof raw === 'object' ? raw : {};
  const amount = value => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 ? Math.round(Number(value)) : null;
  const date = typeof record.followUpDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(record.followUpDate) ? record.followUpDate : '';
  return {
    customerName: String(record.customerName || '').slice(0, 100),
    location: String(record.location || '').slice(0, 120),
    workPerformed: String(record.workPerformed || '').slice(0, 300),
    totalAmount: amount(record.totalAmount),
    amountReceived: amount(record.amountReceived),
    spareParts: Array.isArray(record.spareParts) ? record.spareParts.map(part => String(part).slice(0, 60)).slice(0, 8) : [],
    followUpDate: date,
    sourceTranscript: transcript
  };
}

async function extractWithGemini(transcript, language) {
  if (!geminiKey) throw Object.assign(new Error('Gemini is not configured.'), { status: 503 });
  const prompt = `Extract a home-service job record from this technician's speech. The transcript may be in Hindi, English, or mixed Hindi-English. Return only JSON with keys: customerName, location, workPerformed, totalAmount, amountReceived, spareParts (array of strings), followUpDate (YYYY-MM-DD or empty string), clarificationNeeded (array of field names). Use null when an amount is absent or unclear. Never invent facts. Convert spoken amounts to numbers. Resolve explicit dates relative to today's date ${new Date().toISOString().slice(0, 10)}. If the transcript says next week and gives an exact date, use that date. Language selected for recognition: ${language}. Transcript: ${JSON.stringify(transcript)}`;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent?key=${encodeURIComponent(geminiKey)}`;
  const result = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', temperature: 0 } }),
    signal: AbortSignal.timeout(20_000)
  });
  if (!result.ok) throw new Error(`Gemini request failed (${result.status}).`);
  const payload = await result.json();
  const text = payload.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('').trim();
  if (!text) throw new Error('Gemini returned an empty response.');
  let parsed;
  try { parsed = JSON.parse(text); } catch { throw new Error('Gemini returned invalid structured data.'); }
  return { ...safeRecord(parsed, transcript), clarificationNeeded: Array.isArray(parsed.clarificationNeeded) ? parsed.clarificationNeeded.map(String).slice(0, 8) : [], source: 'gemini' };
}

export function configHandler(_request, response) {
  return sendJson(response, 200, { geminiEnabled: Boolean(geminiKey), wisprEnabled: Boolean(wisprKey), model: geminiKey ? geminiModel : null });
}

export async function extractHandler(request, response) {
  if (request.method !== 'POST') return sendJson(response, 405, { error: 'Method not allowed.' });
  try {
    const body = getBody(request);
    const transcript = typeof body.transcript === 'string' ? body.transcript.trim() : '';
    const language = body.language === 'hi-IN' ? 'Hindi' : 'English';
    if (!transcript || transcript.length > 4_000) return sendJson(response, 400, { error: 'Please provide a job note under 4,000 characters.' });
    return sendJson(response, 200, await extractWithGemini(transcript, language));
  } catch (error) {
    console.error('Extraction request failed:', error.message);
    return sendJson(response, error.status || 502, { error: error.status ? error.message : 'Gemini extraction failed. Your note is still available for local extraction.' });
  }
}

export async function transcribeHandler(request, response) {
  if (request.method !== 'POST') return sendJson(response, 405, { error: 'Method not allowed.' });
  if (!wisprKey) return sendJson(response, 503, { error: 'Wispr Flow is not configured. Add WISPRFLOW_API_KEY in Vercel project settings.' });
  try {
    const body = getBody(request);
    if (typeof body.audio !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(body.audio) || body.audio.length > 17_000_000) {
      return sendJson(response, 400, { error: 'Audio must be a valid base64 WAV recording.' });
    }
    const language = body.language === 'hi-IN' ? 'hi' : 'en';
    const result = await fetch('https://api.wisprflow.ai/api', {
      method: 'POST',
      headers: { Authorization: `Bearer ${wisprKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ audio: body.audio, language: [language], context: { app: { name: 'KAAMYAAD', type: 'other' }, dictionary_context: ['KAAMYAAD', 'Indiranagar', 'Jayanagar', 'Bengaluru', 'plumber', 'electrician'] } }),
      signal: AbortSignal.timeout(55_000)
    });
    if (!result.ok) {
      console.error('Wispr transcription failed:', result.status);
      return sendJson(response, 502, { error: 'Wispr Flow could not transcribe this recording. Please try again or use browser voice input.' });
    }
    const payload = await result.json();
    const transcript = typeof payload.text === 'string' ? payload.text.trim() : '';
    if (!transcript) return sendJson(response, 502, { error: 'Wispr Flow returned an empty transcript. Please try again.' });
    return sendJson(response, 200, { transcript, detectedLanguage: payload.detected_language || language });
  } catch (error) {
    console.error('Wispr transcription request failed:', error.message);
    return sendJson(response, 502, { error: 'Wispr Flow could not be reached. Check your connection and try again.' });
  }
}
