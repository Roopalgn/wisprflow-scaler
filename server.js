import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.cwd();
const port = Number(process.env.PORT || 3000);
const apiKey = process.env.GEMINI_API_KEY?.trim();
const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const mimeTypes = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(payload));
}

async function readBody(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 20_000) throw new Error('Request is too large.');
  }
  return JSON.parse(body || '{}');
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
  if (!apiKey) return sendJsonError('Gemini is not configured. Using local extraction.');
  const prompt = `Extract a home-service job record from this technician's speech. The transcript may be in Hindi, English, or mixed Hindi-English. Return only JSON with keys: customerName, location, workPerformed, totalAmount, amountReceived, spareParts (array of strings), followUpDate (YYYY-MM-DD or empty string), clarificationNeeded (array of field names). Use null when an amount is absent or unclear. Never invent facts. Convert spoken amounts to numbers. Resolve explicit dates relative to today's date ${new Date().toISOString().slice(0, 10)}. If the transcript says next week and gives an exact date, use that date. Language selected for recognition: ${language}. Transcript: ${JSON.stringify(transcript)}`;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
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

function sendJsonError(message) {
  const error = new Error(message);
  error.status = 503;
  throw error;
}

createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  if (request.method === 'GET' && url.pathname === '/api/config') {
    return sendJson(response, 200, { geminiEnabled: Boolean(apiKey), model: apiKey ? model : null });
  }
  if (request.method === 'POST' && url.pathname === '/api/extract') {
    try {
      const body = await readBody(request);
      const transcript = typeof body.transcript === 'string' ? body.transcript.trim() : '';
      const language = body.language === 'hi-IN' ? 'Hindi' : 'English';
      if (!transcript || transcript.length > 4_000) return sendJson(response, 400, { error: 'Please provide a job note under 4,000 characters.' });
      const record = await extractWithGemini(transcript, language);
      return sendJson(response, 200, record);
    } catch (error) {
      console.error('Extraction request failed:', error.message);
      return sendJson(response, error.status || 502, { error: error.status ? error.message : 'Gemini extraction failed. Your note is still available for local extraction.' });
    }
  }
  if (request.method !== 'GET') return sendJson(response, 405, { error: 'Method not allowed.' });
  const requestedPath = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
  const filePath = normalize(join(root, requestedPath));
  if (!filePath.startsWith(root)) return sendJson(response, 403, { error: 'Forbidden.' });
  try {
    const file = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream' });
    response.end(file);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
}).listen(port, '0.0.0.0', () => console.log(`KAAMYAAD listening on port ${port}`));
