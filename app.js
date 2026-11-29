const STORAGE_KEY = 'kaamyaad.jobs.v1';
const recognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
const $ = (selector) => document.querySelector(selector);
let jobs = readJobs();
let pendingJob = null;
let recognition = null;
let listeningMode = 'note';
const formatMoney = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);
const localDate = (date) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(date);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
function readJobs() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs)); }
function say(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const lang = $('#language-select').value;
  utterance.lang = lang;
  utterance.rate = 0.96;
  window.speechSynthesis.speak(utterance);
}
function toLocalISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
function tomorrowISO() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toLocalISO(date);
}
function parseJob(transcript) {
  const text = transcript.trim();
  const customerMatch = text.match(/(?:visited|at|for|customer\s+)(?:the\s+)?([A-Z][\w'-]+(?:\s+[A-Z][\w'-]+)?)(?:'s|\s+(?:house|home|place))?/i);
  const locationMatch = text.match(/\b(?:in|at)\s+([A-Z][\w'-]+(?:\s+[A-Z][\w'-]+){0,2})/i);
  const amounts = [...text.matchAll(/(?:₹|rs\.?\s*|rupees?\s*)([\d,]+)|\b([\d,]+)\s*(?:rupees?|rs\.?)/gi)].map(match => Number((match[1] || match[2]).replaceAll(',', ''))).filter(Number.isFinite);
  const receivedMatch = text.match(/(?:received|paid|got|collected)\s*(?:₹|rs\.?\s*)?([\d,]+)/i);
  const received = receivedMatch ? Number(receivedMatch[1].replaceAll(',', '')) : null;
  const partMatch = text.match(/\b(?:bring|with)\s+(?:(?:a|an|the)\s+)?(?:new\s+)?([A-Z][\w-]+)\b/i);
  const workMatch = text.match(/(?:replaced|repaired|fixed|installed|serviced|cleaned|checked|changed)\s+(?:the\s+)?([^.,;]+?)(?=\s+(?:for|at|in|and|received|paid|got|collected|need|bring|tomorrow|yesterday|today)\b|[.,;]|$)/i);
  let total = amounts.find(amount => amount !== received) ?? amounts[0] ?? null;
  if (received !== null && amounts.length === 1 && amounts[0] === received) total = null;
  const followUp = /tomorrow|next day/i.test(text) ? tomorrowISO() : /today/i.test(text) ? toLocalISO(new Date()) : '';
  const excluded = new Set(['a','an','new','mcb','wire','switch','part']);
  const spare = partMatch && !excluded.has(partMatch[1].toLowerCase()) ? partMatch[1] : '';
  return { customerName: customerMatch?.[1] || '', location: locationMatch?.[1] || '', workPerformed: workMatch ? `${workMatch[0].split(/\s+/).slice(0, workMatch[0].split(/\s+/).length - workMatch[1].split(/\s+/).length).join(' ')} ${workMatch[1]}`.trim() : '', totalAmount: total, amountReceived: received, spareParts: spare, followUpDate: followUp, sourceTranscript: text };
}
function presentDraft(transcript) {
  pendingJob = parseJob(transcript);
  const missing = [];
  if (!pendingJob.customerName) missing.push('customer name');
  if (!pendingJob.workPerformed) missing.push('work performed');
  if (pendingJob.totalAmount === null) missing.push('total charge');
  if (pendingJob.amountReceived === null) missing.push('amount received (enter 0 if unpaid)');
  const balance = (Number(pendingJob.totalAmount) || 0) - (Number(pendingJob.amountReceived) || 0);
  const summary = `I understood: ${pendingJob.customerName || 'customer not clear'}${pendingJob.location ? `, ${pendingJob.location}` : ''}; ${pendingJob.workPerformed || 'work not clear'}; total ${pendingJob.totalAmount === null ? 'not clear' : formatMoney(pendingJob.totalAmount)}; received ${pendingJob.amountReceived === null ? 'not clear' : formatMoney(pendingJob.amountReceived)}; ${pendingJob.totalAmount === null || pendingJob.amountReceived === null ? 'balance to confirm' : `${formatMoney(balance)} pending`}${pendingJob.spareParts ? `; bring ${pendingJob.spareParts}` : ''}${pendingJob.followUpDate ? `; return ${localDate(new Date(`${pendingJob.followUpDate}T12:00:00`))}` : ''}.`;
  $('#draft-card').innerHTML = `<div class="draft-head"><p class="eyebrow">CHECK BEFORE SAVING</p><span class="count-pill">${missing.length ? 'Needs details' : 'Ready to confirm'}</span></div><div class="draft-fields">
    ${field('Customer', 'customerName', pendingJob.customerName)}${field('Location', 'location', pendingJob.location)}
    ${field('Work performed', 'workPerformed', pendingJob.workPerformed, true)}${field('Total charge (₹)', 'totalAmount', pendingJob.totalAmount ?? '')}${field('Received (₹)', 'amountReceived', pendingJob.amountReceived ?? '')}
    ${field('Part to bring', 'spareParts', pendingJob.spareParts)}${field('Return date (YYYY-MM-DD)', 'followUpDate', pendingJob.followUpDate)}
    </div><p class="draft-summary">${escapeHtml(summary)} ${missing.length ? `<br><strong>Please fill in: ${escapeHtml(missing.join(', '))}.</strong>` : 'Should I save this job?'}</p><div class="draft-actions"><button class="cancel-draft" id="cancel-draft" type="button">Start over</button><button class="confirm-draft" id="confirm-draft" type="button" ${missing.length ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>Confirm &amp; save</button></div>`;
  $('#draft-card').classList.remove('hidden');
  $('#cancel-draft').addEventListener('click', clearDraft);
  $('#confirm-draft').addEventListener('click', saveDraft);
  $('#draft-card').querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
    const key = input.dataset.field;
    pendingJob[key] = key === 'totalAmount' || key === 'amountReceived' ? (input.value === '' ? null : Number(input.value)) : input.value;
    const transcriptValue = pendingJob.sourceTranscript;
    presentDraft(transcriptValue);
  }));
  $('#draft-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  if (!missing.length) say(summary + ' Should I save this job?');
  else say(`I heard ${transcript}. Please check the details and fill in ${missing.join(' and ')} before saving.`);
}
function field(label, key, value, wide = false) { return `<div class="field ${wide ? 'wide' : ''}"><label>${escapeHtml(label.toUpperCase())}</label><input data-field="${key}" value="${escapeHtml(value)}" /></div>`; }
function clearDraft() { pendingJob = null; $('#draft-card').classList.add('hidden'); $('#draft-card').innerHTML = ''; }
function saveDraft() {
  if (!pendingJob || pendingJob.totalAmount === null || pendingJob.amountReceived === null || !pendingJob.customerName || !pendingJob.workPerformed) return;
  const total = Number(pendingJob.totalAmount); const received = Number(pendingJob.amountReceived);
  if (total < 0 || received < 0 || received > total) { say('Please check the payment amounts before saving.'); return; }
  const job = { ...pendingJob, totalAmount: total, amountReceived: received, balance: total - received, spareParts: pendingJob.spareParts ? [pendingJob.spareParts] : [], followUpStatus: 'pending', id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  jobs.unshift(job); persist(); renderJobs(); clearDraft();
  const saved = `Saved for ${job.customerName}. ${formatMoney(job.balance)} remains${job.followUpDate ? `, and you need to return ${localDate(new Date(`${job.followUpDate}T12:00:00`))}` : ''}.`;
  showAnswer(saved); say(saved);
}
function startRecognition(mode) {
  if (!recognitionSupported) { showNotice('Voice recognition is not available in this browser. Try a current Chrome browser, or type a note below.'); return; }
  listeningMode = mode;
  const Engine = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new Engine(); recognition.lang = $('#language-select').value; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onstart = () => { $('#mic-halo').classList.add('listening'); $('#mic-caption').textContent = mode === 'query' ? 'Listening to your question…' : 'Listening… tap to finish'; $('#mic-button').setAttribute('aria-label', 'Stop listening'); };
  recognition.onresult = (event) => { const transcript = event.results[0][0].transcript.trim(); if (mode === 'query') { $('#query-input').value = transcript; answerQuery(transcript); } else { $('#note-input').value = transcript; presentDraft(transcript); } };
  recognition.onerror = (event) => { const reason = event.error === 'not-allowed' ? 'Microphone permission was blocked. Allow access in your browser settings, then try again.' : 'I couldn’t hear that clearly. Check your connection and try again, or type a note below.'; showNotice(reason); $('#mic-caption').textContent = 'Tap to try again'; };
  recognition.onend = () => { $('#mic-halo').classList.remove('listening'); if ($('#mic-caption').textContent.startsWith('Listening')) $('#mic-caption').textContent = 'Tap to tell me about a job'; $('#mic-button').setAttribute('aria-label', 'Start voice note'); recognition = null; };
  try { recognition.start(); } catch { showNotice('Voice recognition could not start. Please try again.'); }
}
function showNotice(text) { const notice = $('#voice-notice'); notice.textContent = text; notice.classList.add('show'); }
function answerQuery(query) {
  const q = query.toLowerCase(); let matches = []; let response = '';
  if (/owe|unpaid|pending|balance|money/.test(q)) {
    matches = jobs.filter(job => job.balance > 0);
    response = matches.length ? ` ${matches.map(job => `${job.customerName} in ${job.location || 'location not saved'} owes ${formatMoney(job.balance)}`).join('. ')}.` : 'No outstanding payments in your saved jobs.';
  } else if (/tomorrow|visit|revisit|follow.?up|bring|part/.test(q)) {
    const tomorrow = tomorrowISO(); matches = jobs.filter(job => job.followUpDate === tomorrow && job.followUpStatus === 'pending');
    response = matches.length ? `Tomorrow: ${matches.map(job => `${job.customerName} in ${job.location || 'location not saved'}${job.spareParts.length ? `, bring ${job.spareParts.join(' and ')}` : ''}`).join('. ')}.` : 'No follow-up visits saved for tomorrow.';
  } else if (/what work|work.*(?:do|did)|history|repair|customer/.test(q)) {
    const name = jobs.map(job => job.customerName).find(customer => q.includes(customer.toLowerCase()));
    matches = name ? jobs.filter(job => job.customerName.toLowerCase() === name.toLowerCase()) : jobs;
    response = matches.length ? matches.map(job => `${job.customerName}: ${job.workPerformed}${job.createdAt ? `, saved ${localDate(new Date(job.createdAt))}` : ''}`).join('. ') + '.' : `I don’t have any saved work${name ? ` for ${name}` : ''} yet.`;
  } else {
    response = 'Try asking who owes you money, which customers to visit tomorrow, or what work you did for a customer.';
  }
  showAnswer(response); say(response);
}
function showAnswer(text) { const box = $('#answer-box'); box.textContent = text; box.classList.remove('hidden'); }
function renderJobs() {
  $('#job-count').textContent = `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}`;
  $('#empty-state').classList.toggle('hidden', jobs.length > 0);
  $('#jobs-list').innerHTML = jobs.slice(0, 4).map(job => `<article class="job-card"><div class="job-top"><div><div class="job-name">${escapeHtml(job.customerName)}</div><div class="job-place">⌖ ${escapeHtml(job.location || 'Location not recorded')}</div></div><span class="job-status ${job.balance === 0 ? 'paid' : ''}">${job.balance === 0 ? 'Paid' : `${formatMoney(job.balance)} due`}</span></div><p class="job-work">${escapeHtml(job.workPerformed)}</p><div class="job-meta"><span class="job-money">${formatMoney(job.amountReceived)} <span>received of ${formatMoney(job.totalAmount)}</span></span><span class="job-follow">${job.followUpDate ? `↗ ${localDate(new Date(`${job.followUpDate}T12:00:00`))}${job.spareParts?.length ? ` · ${escapeHtml(job.spareParts.join(', '))}` : ''}` : localDate(new Date(job.createdAt))}</span></div></article>`).join('');
}
function seedDemo() {
  const job = { id: crypto.randomUUID(), customerName: 'Sharma', location: 'Indiranagar', workPerformed: 'Replaced the switchboard', totalAmount: 850, amountReceived: 500, balance: 350, spareParts: ['MCB'], followUpDate: tomorrowISO(), followUpStatus: 'pending', createdAt: new Date().toISOString(), sourceTranscript: 'Visited Sharma house in Indiranagar. Replaced the switchboard for 850 rupees. Received 500. Need to return tomorrow with a new MCB.' };
  jobs.unshift(job); persist(); renderJobs(); showAnswer('Sample job added. Sharma owes ₹350 and needs a visit tomorrow with an MCB.');
}
$('#today-label').textContent = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
$('#mic-button').addEventListener('click', () => recognition ? recognition.stop() : startRecognition('note'));
$('#query-mic').addEventListener('click', () => recognition ? recognition.stop() : startRecognition('query'));
$('#note-form').addEventListener('submit', event => { event.preventDefault(); const text = $('#note-input').value.trim(); if (text) presentDraft(text); });
$('#query-form').addEventListener('submit', event => { event.preventDefault(); const query = $('#query-input').value.trim(); if (query) answerQuery(query); });
document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => { $('#query-input').value = button.dataset.query; answerQuery(button.dataset.query); }));
$('#load-demo').addEventListener('click', seedDemo);
$('#demo-reset').addEventListener('click', () => { jobs = []; persist(); renderJobs(); clearDraft(); $('#answer-box').classList.add('hidden'); });
$('#language-select').addEventListener('change', () => { if (recognition) recognition.lang = $('#language-select').value; });
renderJobs();
if (!recognitionSupported) showNotice('Voice recognition is not supported in this browser. Open this app in Chrome to try voice notes.');

