const STORAGE_KEY = 'kaamyaad.jobs.v1';
const recognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
const $ = (selector) => document.querySelector(selector);
let jobs = readJobs();
let pendingJob = null;
let clarifyFields = [];
let clarifyIndex = 0;
let recognition = null;
let listeningMode = 'note';
let geminiEnabled = false;
let audioContext = null;
let audioAnalyser = null;
let audioFrame = 0;
let audioStream = null;
let appLanguage = ['en', 'hi'].includes(localStorage.getItem('kaamyaad.language')) ? localStorage.getItem('kaamyaad.language') : 'en';
let readBackEnabled = localStorage.getItem('kaamyaad.readBack') !== 'false';
const translations = {
  en: { privateMemory: 'Your private work memory', appLanguage: 'App', resetDemo: 'Reset demo', eyebrow: 'YOUR BUSINESS, IN YOUR WORDS', heroTitle: 'Good work deserves<br /><span>to be remembered.</span>', heroSubtitle: 'A simple voice diary for every job, payment and return visit.', quickNote: 'QUICK NOTE', whatHappened: 'What happened today?', voiceFirst: 'Voice first', captureHint: 'Say it naturally, like you’re telling a friend. I’ll keep the important details safe.', tapToTell: 'Tap to tell me about a job', listeningIn: 'Listening in', readBack: 'Read answers aloud', savedOnDevice: 'Only saved on this device', exportData: 'Export PDF', exportSuccess: 'Your print dialog is open. Choose Save as PDF to download your job history.', yourMemory: 'YOUR MEMORY', recentWork: 'Recent work', askMemory: 'ASK YOUR MEMORY', needRemember: 'Need to remember something?', askCopy: 'Ask about a payment, a revisit or work you’ve done before.', whoOwes: 'Who owes me?', tomorrowVisits: "Tomorrow's visits", partsToBring: 'Parts to bring', askPlaceholder: 'Ask your memory…', workdayOverview: 'WORKDAY OVERVIEW', attention: 'What needs your attention', overviewSub: 'Updated from your confirmed job notes.', paymentCollect: 'payment to collect', returnVisits: 'return visits', partsCarry: 'parts to carry', reviewPayments: 'Review payments', planVisits: 'Plan visits', typeNote: 'OR TYPE A NOTE', notePlaceholder: 'Describe a job…', loadSample: 'Load a sample job', storyStarts: 'Your story starts here.', emptyText: 'Save a voice note and your work will appear here.', askByVoice: 'Ask by voice', askQuestion: 'Ask question', workDone: 'work done', total: 'total', received: 'received', balance: 'balance', part: 'Part to bring', returnDate: 'Return date (YYYY-MM-DD)', checkBefore: 'CHECK BEFORE SAVING', ready: 'Ready to confirm', needsDetails: 'Needs details', confirmSave: 'Confirm & save', startOver: 'Start over', customer: 'Customer', location: 'Location', workPerformed: 'Work performed', totalCharge: 'Total charge (₹)', amountReceived: 'Received (₹)', understood: 'I understood', pleaseFill: 'Please fill in', oweResponse: 'owes', noBalances: 'No outstanding payments in your saved jobs.', tomorrow: 'Tomorrow', noVisits: 'No follow-up visits saved for tomorrow.', saved: 'Saved for', remains: 'remains', collect: 'payment to collect', returns: 'return visits', carryParts: 'parts to carry', today: 'Today', paymentReminder: 'Copy payment reminder', markPaid: 'Mark paid', visitDone: 'Visit done', paidMessage: 'is marked as paid.', visitComplete: 'Return visit for', markedComplete: 'is marked complete.', copied: 'Payment reminder copied. Paste it into WhatsApp or SMS.' },
  hi: { privateMemory: 'आपका निजी काम रिकॉर्ड', appLanguage: 'भाषा', resetDemo: 'डेमो रीसेट करें', eyebrow: 'आपका काम, आपकी आवाज़ में', heroTitle: 'अच्छा काम<br /><span>याद रहना चाहिए।</span>', heroSubtitle: 'हर काम, भुगतान और अगली मुलाकात के लिए सरल वॉइस डायरी।', quickNote: 'जल्दी नोट', whatHappened: 'आज क्या हुआ?', voiceFirst: 'पहले आवाज़', captureHint: 'स्वाभाविक रूप से बोलें, जैसे किसी दोस्त को बता रहे हों। जरूरी बातें सुरक्षित रहेंगी।', tapToTell: 'काम के बारे में बोलने के लिए टैप करें', listeningIn: 'भाषा', readBack: 'जवाब सुनाएं', savedOnDevice: 'सिर्फ इस डिवाइस पर सेव', exportData: 'PDF निकालें', exportSuccess: 'प्रिंट विंडो खुल गई है। काम का PDF डाउनलोड करने के लिए Save as PDF चुनें।', yourMemory: 'आपकी जानकारी', recentWork: 'हाल के काम', askMemory: 'अपनी जानकारी से पूछें', needRemember: 'कुछ याद करना है?', askCopy: 'भुगतान, अगली मुलाकात या पुराने काम के बारे में पूछें।', whoOwes: 'कौन देना बाकी है?', tomorrowVisits: 'कल के विज़िट', partsToBring: 'ले जाने वाले पार्ट्स', askPlaceholder: 'अपनी जानकारी से पूछें…', workdayOverview: 'काम का सारांश', attention: 'किस चीज़ पर ध्यान देना है', overviewSub: 'आपके पक्के किए गए जॉब नोट्स से अपडेट किया गया।', paymentCollect: 'वसूलने वाला भुगतान', returnVisits: 'वापस जाने के विज़िट', partsCarry: 'साथ ले जाने वाले पार्ट्स', reviewPayments: 'भुगतान देखें', planVisits: 'विज़िट योजना', typeNote: 'या नोट टाइप करें', notePlaceholder: 'काम का विवरण लिखें…', loadSample: 'नमूना काम जोड़ें', storyStarts: 'आपकी शुरुआत यहाँ से है।', emptyText: 'वॉइस नोट सेव करें, आपका काम यहाँ दिखेगा।', askByVoice: 'बोलकर पूछें', askQuestion: 'पूछें', workDone: 'काम पूरा', total: 'कुल', received: 'मिला', balance: 'बाकी', part: 'साथ ले जाने वाला पार्ट', returnDate: 'वापसी की तारीख (YYYY-MM-DD)', checkBefore: 'सेव करने से पहले जाँचें', ready: 'पुष्टि के लिए तैयार', needsDetails: 'जानकारी अधूरी है', confirmSave: 'पुष्टि करें और सेव करें', startOver: 'फिर से शुरू करें', customer: 'ग्राहक', location: 'जगह', workPerformed: 'किया गया काम', totalCharge: 'कुल शुल्क (₹)', amountReceived: 'मिली रकम (₹)', understood: 'मैंने यह समझा', pleaseFill: 'कृपया भरें', oweResponse: 'का बकाया', noBalances: 'किसी जॉब का भुगतान बाकी नहीं है।', tomorrow: 'कल', noVisits: 'कल के लिए कोई वापसी विज़िट सेव नहीं है।', saved: 'सेव किया', remains: 'बाकी है', collect: 'वसूलने वाला भुगतान', returns: 'वापसी विज़िट', carryParts: 'ले जाने वाले पार्ट्स', today: 'आज', paymentReminder: 'भुगतान संदेश कॉपी करें', markPaid: 'भुगतान मिला', visitDone: 'विज़िट पूरी', paidMessage: 'का भुगतान पूरा हुआ।', visitComplete: 'की वापसी विज़िट', markedComplete: 'पूरी हुई।', copied: 'भुगतान संदेश कॉपी हुआ। WhatsApp या SMS में पेस्ट करें।' },
};
const formatMoney = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);
const localDate = (date) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(date);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
function readJobs() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs)); }
function exportJobs() {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    $('#export-status').textContent = 'Allow pop-ups for this page, then choose Export PDF again.';
    return;
  }
  const generated = new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(new Date());
  const totalCharged = jobs.reduce((sum, job) => sum + Number(job.totalAmount || 0), 0);
  const totalReceived = jobs.reduce((sum, job) => sum + Number(job.amountReceived || 0), 0);
  const totalDue = jobs.reduce((sum, job) => sum + Number(job.balance || 0), 0);
  const cards = jobs.length ? jobs.map((job, index) => {
    const parts = Array.isArray(job.spareParts) ? job.spareParts.join(', ') : job.spareParts;
    const followUp = job.followUpDate ? `${escapeHtml(job.followUpDate)}${job.followUpStatus === 'completed' ? ' · Completed' : ' · Pending'}` : 'None recorded';
    return `<article class="job"><div class="job-heading"><div><span class="number">JOB ${jobs.length - index}</span><h2>${escapeHtml(job.customerName || 'Customer not recorded')}</h2></div><span class="status">${Number(job.balance) > 0 ? `${formatMoney(job.balance)} outstanding` : 'Paid'}</span></div>
      <p class="work">${escapeHtml(job.workPerformed || 'Work not recorded')}</p>
      <p class="place">${escapeHtml(job.location || 'Location not recorded')} · Recorded ${escapeHtml(job.createdAt ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(new Date(job.createdAt)) : 'date not saved')}</p>
      <div class="amounts"><div><small>Total charge</small><strong>${formatMoney(job.totalAmount)}</strong></div><div><small>Received</small><strong>${formatMoney(job.amountReceived)}</strong></div><div><small>Balance</small><strong>${formatMoney(job.balance)}</strong></div></div>
      <div class="details"><p><b>Part to bring:</b> ${escapeHtml(parts || 'None recorded')}</p><p><b>Return visit:</b> ${followUp}</p></div>
      ${job.sourceTranscript ? `<div class="transcript"><b>Original note:</b><p>${escapeHtml(job.sourceTranscript)}</p></div>` : ''}</article>`;
  }).join('') : '<p class="empty">No saved job records yet.</p>';
  const report = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>KAAMYAAD · Job history</title><style>
    *{box-sizing:border-box}body{margin:0;padding:38px;color:#242921;font:14px Arial,sans-serif;line-height:1.5}header{display:flex;justify-content:space-between;align-items:end;border-bottom:2px solid #24583f;padding-bottom:16px}h1{margin:0;color:#183d2d;font-size:28px}header p,.subtitle{margin:4px 0 0;color:#777b70}.generated{color:#777b70;font-size:12px}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:22px 0}.metric{padding:12px 14px;background:#f0f3ea;border-radius:7px}.metric small,.amounts small{display:block;color:#777b70}.metric strong{display:block;margin-top:3px;color:#24583f;font-size:19px}.job{border:1px solid #e7e6dc;border-radius:8px;padding:16px;margin:0 0 14px;break-inside:avoid}.job-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.job h2{font-size:18px;margin:2px 0}.number{font-size:9px;font-weight:bold;letter-spacing:1.3px;color:#777b70}.status{padding:5px 9px;border-radius:15px;background:#edf3e9;color:#24583f;font-size:11px}.work{font-weight:bold;margin:10px 0 2px}.place{color:#777b70;font-size:12px;margin:0 0 12px}.amounts{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #e7e6dc;border-bottom:1px solid #e7e6dc;padding:10px 0}.amounts strong{font-size:14px}.details{display:flex;gap:24px;flex-wrap:wrap}.details p{margin:8px 0 0}.transcript{margin-top:10px;padding:9px;background:#f6f5ef;font-size:12px}.transcript p{margin:3px 0 0;white-space:pre-wrap}.empty{padding:25px;background:#f6f5ef;color:#777b70}@page{size:auto;margin:14mm}@media print{body{padding:0}.job{break-inside:avoid}}
  </style></head><body><header><div><h1>KAAMYAAD</h1><p>Saved job history</p></div><span class="generated">Generated ${escapeHtml(generated)} · ${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}</span></header>
  <section class="summary"><div class="metric"><small>Total charged</small><strong>${formatMoney(totalCharged)}</strong></div><div class="metric"><small>Total received</small><strong>${formatMoney(totalReceived)}</strong></div><div class="metric"><small>Outstanding</small><strong>${formatMoney(totalDue)}</strong></div></section>${cards}<p class="subtitle">Generated from records saved in this browser. This PDF is a local export.</p></body></html>`;
  printWindow.document.open();
  printWindow.document.write(report);
  printWindow.document.close();
  printWindow.requestAnimationFrame(() => printWindow.print());
  $('#export-status').textContent = t('exportSuccess');
}
function say(text) {
  if (!readBackEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const lang = $('#language-select').value;
  utterance.lang = lang;
  utterance.rate = 0.96;
  window.speechSynthesis.speak(utterance);
}
function t(key) { return translations[appLanguage]?.[key] || translations.en[key] || key; }
function applyLanguage() {
  document.documentElement.lang = appLanguage === 'hi' ? 'hi' : appLanguage === 'kn' ? 'kn' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(element => { element.innerHTML = t(element.dataset.i18nHtml); });
  $('#query-input').placeholder = t('askPlaceholder');
  $('#app-language-select').value = appLanguage;
  $('#readback-toggle').checked = readBackEnabled;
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
function explicitDate(text) {
  const match = text.match(/\b(?:on\s+)?(\d{1,2})(?:st|nd|rd|th)?\s+of\s+(January|February|March|April|May|June|July|August|September|October|November|December)(?:\s*,?\s*(20\d{2}))?/i);
  if (!match) return '';
  const year = Number(match[3] || new Date().getFullYear());
  const month = new Date(`${match[2]} 1, ${year}`).getMonth();
  const day = Number(match[1]);
  const date = new Date(year, month, day);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? toLocalISO(date) : '';
}
function parseJob(transcript) {
  const text = String(transcript).trim().replace(/[०-९]/g, digit => String('०१२३४५६७८९'.indexOf(digit)));
  const customerMatch = text.match(/\bvisited\s+(?:mr\.?\s+|mrs\.?\s+|ms\.?\s+)?([A-Z][\w'-]+(?:\s+[A-Z][\w'-]+)?)(?:'s)?(?=\s+(?:house|home|in|at|with|and|for)\b|[,.]|$)/i)
    || text.match(/\bcustomer\s+([A-Z][\w'-]+)/i);
  const locationMatch = text.match(/\b(?:in|at)\s+([A-Z][\w'-]+(?:\s+(?!and\b|then\b|with\b|for\b|to\b)[A-Z][\w'-]+){0,2})/i);
  const amounts = [...text.matchAll(/(?:₹|rs\.?\s*|rupees?|rupaye|रुपये?\s*)([\d,]+)|\b([\d,]+)\s*(?:rupees?|rs\.?|rupaye|रुपये?)/gi)].map(match => Number((match[1] || match[2]).replaceAll(',', ''))).filter(Number.isFinite);
  const receivedMatch = text.match(/(?:received|paid|got|collected)\s*(?:only\s*)?(?:₹|rs\.?\s*)?([\d,]+)/i);
  const received = receivedMatch ? Number(receivedMatch[1].replaceAll(',', '')) : null;
  const partMatch = text.match(/\b(?:bring|carry)\s+(?:(?:a|an|the)\s+)?(?:new\s+)?(?:(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s+)?([A-Z][\w-]+)\b/i) || text.match(/\bwith\s+(?:a|an|the|new\s+)?(MCB|wire|switch|fuse|capacitor|tap|valve)\b/i);
  const workMatch = text.match(/\b(replaced|repaired|fixed|installed|serviced|cleaned|checked|changed|बदला|लगाया|ठीक किया)\s+(?:the\s+)?([^.,;]+?)(?=\s+(?:for|at|in|and|received|paid|got|collected|need|bring|tomorrow|next|yesterday|today|कुल|मिले|कल|रुपये)\b|[.,;]|$)/i);
  const quoteOnly = /\b(?:quoted|quote|estimate|estimated)\b/i.test(text);
  const contextualTotal = text.match(/\b(?:total|charge|bill)(?:\s+(?:is|was))?\s*(?:₹|rs\.?\s*)?([\d,]+)/i) || text.match(/\bfor\s+(?:₹|rs\.?\s*)?([\d,]+)(?=\s*(?:[.,;]|$|rupees?|rs\.?))/i);
  let total = quoteOnly ? null : amounts.find(amount => amount !== received) ?? (contextualTotal ? Number(contextualTotal[1].replaceAll(',', '')) : null) ?? amounts[0] ?? null;
  if (received !== null && amounts.length === 1 && amounts[0] === received) total = null;
  const followUp = explicitDate(text) || (/tomorrow|next day|\bkal\b|कल/i.test(text) ? tomorrowISO() : /day after tomorrow|parso|परसों/i.test(text) ? (() => { const d = new Date(); d.setDate(d.getDate() + 2); return toLocalISO(d); })() : /today|आज/i.test(text) ? toLocalISO(new Date()) : '');
  const workPerformed = workMatch ? `${workMatch[1]} ${workMatch[2]}`.trim() : '';
  const workLower = workPerformed.toLowerCase();
  const candidatePart = partMatch?.[1] || '';
  const spare = candidatePart && !workLower.includes(candidatePart.toLowerCase()) ? candidatePart : '';
  return { customerName: customerMatch?.[1]?.replace(/'s$/i, '').trim() || '', location: locationMatch?.[1]?.replace(/\s+(?:and|then)$/i, '') || '', workPerformed, totalAmount: total, amountReceived: received, spareParts: spare ? [spare] : [], followUpDate: followUp, sourceTranscript: text };
}
async function presentDraft(transcript) {
  $('#voice-stage').dataset.state = 'processing';
  $('#mic-caption').textContent = 'Understanding your note…';
  if (geminiEnabled) {
    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript, language: $('#language-select').value })
      });
      if (!response.ok) throw new Error('Gemini is unavailable right now.');
      pendingJob = await response.json();
      pendingJob.spareParts = Array.isArray(pendingJob.spareParts) ? pendingJob.spareParts.flat(Infinity).filter(Boolean).map(String) : pendingJob.spareParts ? [String(pendingJob.spareParts)] : [];
    } catch {
      pendingJob = parseJob(transcript);
      showNotice('Gemini could not be reached. I used the local extractor instead. Please check every field.');
    }
  } else {
    pendingJob = parseJob(transcript);
  }
  $('#voice-stage').dataset.state = 'review';
  const card = renderDraft(transcript);
  if (readBackEnabled && recognitionSupported) startVoiceClarification();
  return card;
}
function renderDraft(transcript) {
  const missing = [];
  if (!pendingJob.customerName) missing.push('customer name');
  if (!pendingJob.workPerformed) missing.push('work performed');
  if (pendingJob.totalAmount === null) missing.push('total charge');
  if (pendingJob.amountReceived === null) missing.push('amount received (enter 0 if unpaid)');
  const balance = (Number(pendingJob.totalAmount) || 0) - (Number(pendingJob.amountReceived) || 0);
  const overpayment = pendingJob.totalAmount !== null && pendingJob.amountReceived !== null && Number(pendingJob.amountReceived) > Number(pendingJob.totalAmount);
  const summary = `I understood: ${pendingJob.customerName || 'customer not clear'}${pendingJob.location ? `, ${pendingJob.location}` : ''}; ${pendingJob.workPerformed || 'work not clear'}; total ${pendingJob.totalAmount === null ? 'not clear' : formatMoney(pendingJob.totalAmount)}; received ${pendingJob.amountReceived === null ? 'not clear' : formatMoney(pendingJob.amountReceived)}; ${pendingJob.totalAmount === null || pendingJob.amountReceived === null ? 'balance to confirm' : overpayment ? `overpayment of ${formatMoney(-balance)}. Please correct the amounts.` : `${formatMoney(balance)} pending`}${pendingJob.spareParts ? `; bring ${pendingJob.spareParts}` : ''}${pendingJob.followUpDate ? `; return ${localDate(new Date(`${pendingJob.followUpDate}T12:00:00`))}` : ''}.`;
  const blocked = missing.length || overpayment;
  $('#draft-card').innerHTML = `<div class="draft-head"><div><p class="eyebrow">CHECK BEFORE SAVING</p><h2 class="review-title">Review this job</h2></div><span class="count-pill">${blocked ? 'Needs attention' : 'Ready to confirm'}</span></div><div class="draft-balance ${overpayment ? 'invalid' : balance > 0 ? 'due' : 'settled'}"><span>${overpayment ? 'Payment needs correction' : 'Outstanding balance'}</span><strong>${pendingJob.totalAmount === null || pendingJob.amountReceived === null ? '—' : overpayment ? `Overpaid by ${formatMoney(-balance)}` : formatMoney(Math.max(0, balance))}</strong></div><div class="draft-fields">
    ${field('Customer', 'customerName', pendingJob.customerName)}${field('Location', 'location', pendingJob.location)}
    ${field('Work performed', 'workPerformed', pendingJob.workPerformed, true)}${field('Total charge (₹)', 'totalAmount', pendingJob.totalAmount ?? '')}${field('Received (₹)', 'amountReceived', pendingJob.amountReceived ?? '')}
    ${field('Part to bring', 'spareParts', pendingJob.spareParts)}${field('Return date (YYYY-MM-DD)', 'followUpDate', pendingJob.followUpDate)}
    </div><p class="draft-summary">${escapeHtml(summary)} ${missing.length ? `<br><strong>Please fill in: ${escapeHtml(missing.join(', '))}.</strong>` : overpayment ? '<br><strong>Amount received cannot exceed the total charge. Correct one of the amounts before saving.</strong>' : 'Should I save this job?'}</p><div class="draft-actions"><button class="cancel-draft" id="cancel-draft" type="button">Start over</button><button class="confirm-draft" id="confirm-draft" type="button" ${blocked ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>Confirm &amp; save</button></div>`;
  $('#draft-card').classList.remove('hidden');
  $('#cancel-draft').addEventListener('click', clearDraft);
  $('#confirm-draft').addEventListener('click', saveDraft);
  $('#draft-card').querySelectorAll('input').forEach(input => input.addEventListener('change', () => {
    const key = input.dataset.field;
    pendingJob[key] = key === 'totalAmount' || key === 'amountReceived' ? (input.value === '' ? null : Number(input.value)) : input.value;
    renderDraft(pendingJob.sourceTranscript);
  }));
  $('#draft-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  $('#mic-caption').textContent = 'Tap to tell me about a job';
}
function startVoiceClarification() {
  if (!pendingJob || !recognitionSupported) return;
  const hindi = $('#language-select').value === 'hi-IN';
  clarifyFields = [
    ['customerName', !pendingJob.customerName, hindi ? 'ग्राहक का नाम क्या है?' : 'Who was the customer?'],
    ['workPerformed', !pendingJob.workPerformed, hindi ? 'आपने क्या काम किया?' : 'What work did you do?'],
    ['totalAmount', pendingJob.totalAmount == null, hindi ? 'कुल शुल्क कितना था?' : 'What was the total charge?'],
    ['amountReceived', pendingJob.amountReceived == null, hindi ? 'ग्राहक ने कितने रुपये दिए?' : 'How much did the customer pay?']
  ].filter(item => item[1]).map(([key, , prompt]) => ({ key, prompt }));
  clarifyIndex = 0;
  if (clarifyFields.length) askNextClarification();
  else askVoiceConfirmation();
}
function askNextClarification() {
  if (clarifyIndex >= clarifyFields.length) return askVoiceConfirmation();
  const item = clarifyFields[clarifyIndex];
  $('#mic-caption').textContent = item.prompt;
  if ('speechSynthesis' in window && readBackEnabled) {
    const utterance = new SpeechSynthesisUtterance(item.prompt);
    utterance.lang = $('#language-select').value;
    utterance.onend = () => startRecognition('clarification');
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
  } else startRecognition('clarification');
}
function askVoiceConfirmation() {
  const summary = $('#language-select').value === 'hi-IN'
    ? `मैंने समझा: ${pendingJob.customerName}, ${pendingJob.workPerformed}; कुल ${formatMoney(pendingJob.totalAmount)}, मिले ${formatMoney(pendingJob.amountReceived)}। सेव कहें या रद्द कहें।`
    : `I understood ${pendingJob.customerName}, ${pendingJob.workPerformed}; total ${formatMoney(pendingJob.totalAmount)}, received ${formatMoney(pendingJob.amountReceived)}. Say save to confirm, or cancel to discard.`;
  if ('speechSynthesis' in window && readBackEnabled) {
    const utterance = new SpeechSynthesisUtterance(summary);
    utterance.lang = $('#language-select').value;
    utterance.onend = () => startRecognition('confirmation');
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
  }
}
function field(label, key, value, wide = false) { return `<div class="field ${wide ? 'wide' : ''}"><label>${escapeHtml(label.toUpperCase())}</label><input data-field="${key}" value="${escapeHtml(value)}" /></div>`; }
function clearDraft() { pendingJob = null; $('#draft-card').classList.add('hidden'); $('#draft-card').innerHTML = ''; }
function saveDraft() {
  if (!pendingJob || pendingJob.totalAmount === null || pendingJob.amountReceived === null || !pendingJob.customerName || !pendingJob.workPerformed) return;
  const total = Number(pendingJob.totalAmount); const received = Number(pendingJob.amountReceived);
  if (total < 0 || received < 0 || received > total) { say('Please check the payment amounts before saving.'); return; }
  const parts = (Array.isArray(pendingJob.spareParts) ? pendingJob.spareParts.flat(Infinity) : [pendingJob.spareParts]).filter(Boolean).map(String);
  const job = { ...pendingJob, totalAmount: total, amountReceived: received, balance: total - received, spareParts: [...new Set(parts)], followUpStatus: 'pending', id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  jobs.unshift(job); persist(); renderJobs(); clearDraft();
  document.body.classList.add('job-saved');
  window.setTimeout(() => document.body.classList.remove('job-saved'), 1200);
  const saved = `Saved for ${job.customerName}. ${formatMoney(job.balance)} remains${job.followUpDate ? `, and you need to return ${localDate(new Date(`${job.followUpDate}T12:00:00`))}` : ''}.`;
  showAnswer(saved); say(saved);
}
function startRecognition(mode) {
  if (!recognitionSupported) { showNotice('Voice recognition is not available in this browser. Try a current Chrome browser, or type a note below.'); return; }
  listeningMode = mode;
  const Engine = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new Engine(); recognition.lang = $('#language-select').value; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onstart = () => { $('#mic-halo').classList.add('listening'); $('#voice-stage').dataset.state = 'listening'; $('#mic-caption').textContent = mode === 'query' ? 'Listening to your question…' : 'Listening… tap to finish'; $('#mic-button').setAttribute('aria-label', 'Stop listening'); startAudioVisualization(); };
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    if (mode === 'query') { $('#query-input').value = transcript; answerQuery(transcript); }
    else if (mode === 'clarification') {
      const item = clarifyFields[clarifyIndex];
      if (item && pendingJob) {
        if (item.key === 'totalAmount' || item.key === 'amountReceived') {
          const numeric = normalizeHindiNumbers(transcript).match(/[\d,]+/);
          if (numeric) pendingJob[item.key] = Number(numeric[0].replaceAll(',', ''));
        } else pendingJob[item.key] = transcript;
        clarifyIndex++;
        renderDraft(pendingJob.sourceTranscript);
      }
    } else if (mode === 'confirmation') {
      const reply = transcript.toLowerCase();
      if (/\b(save|yes|confirm|haan|han|हाँ|ठीक|सेव|बचत)\b/.test(reply)) saveDraft();
      else if (/\b(cancel|no|nahi|नहीं|रद्द)\b/.test(reply)) clearDraft();
      else showNotice('Say save to confirm, or cancel to discard.');
    } else { $('#note-input').value = transcript; presentDraft(transcript); }
  };
  recognition.onerror = (event) => { const reason = event.error === 'not-allowed' ? 'Microphone permission was blocked. Allow access in your browser settings, then try again.' : 'I couldn’t hear that clearly. Check your connection and try again, or type a note below.'; showNotice(reason); $('#mic-caption').textContent = 'Tap to try again'; };
  recognition.onend = () => { $('#mic-halo').classList.remove('listening'); $('#voice-stage').dataset.state = 'idle'; stopAudioVisualization(); if ($('#mic-caption').textContent.startsWith('Listening')) $('#mic-caption').textContent = 'Tap to tell me about a job'; $('#mic-button').setAttribute('aria-label', 'Start voice note'); recognition = null; if (mode === 'clarification') askNextClarification(); };
  try { recognition.start(); } catch { showNotice('Voice recognition could not start. Please try again.'); }
}
function showNotice(text) { const notice = $('#voice-notice'); notice.textContent = text; notice.classList.add('show'); }
async function startAudioVisualization() {
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) return;
  try {
    audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!recognition) { audioStream.getTracks().forEach(track => track.stop()); audioStream = null; return; }
    audioContext = new AudioContext();
    const source = audioContext.createMediaStreamSource(audioStream);
    audioAnalyser = audioContext.createAnalyser(); audioAnalyser.fftSize = 64; source.connect(audioAnalyser);
    const data = new Uint8Array(audioAnalyser.frequencyBinCount);
    const bars = [...document.querySelectorAll('.wave-bar')];
    const draw = () => {
      audioAnalyser.getByteFrequencyData(data);
      bars.forEach((bar, index) => { bar.style.setProperty('--level', `${Math.max(8, Math.round(data[index % data.length] / 2.55))}%`); });
      audioFrame = requestAnimationFrame(draw);
    };
    draw();
  } catch { /* Speech recognition continues even if audio visualization is unavailable. */ }
}
function stopAudioVisualization() {
  cancelAnimationFrame(audioFrame);
  audioStream?.getTracks().forEach(track => track.stop()); audioStream = null;
  if (audioContext) audioContext.close().catch(() => {});
  audioContext = null; audioAnalyser = null;
  document.querySelectorAll('.wave-bar').forEach(bar => bar.style.removeProperty('--level'));
}
function answerQuery(query) {
  const q = query.toLowerCase();
  let answer;
  if (/owe|unpaid|pending|balance|money|कौन.*देना|बकाया|पैसे.*बाकी/.test(q)) {
    const records = jobs.filter(job => Number(job.balance) > 0);
    answer = { kind: 'payments', records, summary: records.length ? `${records.length} payment${records.length === 1 ? '' : 's'} outstanding, totalling ${formatMoney(records.reduce((sum, job) => sum + Number(job.balance), 0))}.` : 'No outstanding payments in your saved jobs.' };
  } else if (/tomorrow|visit|revisit|follow.?up|bring|part|कल|अगली.*मुलाकात|ले जाना/.test(q)) {
    const allParts = /part|bring|ले जाना/.test(q) && !/tomorrow|कल/.test(q);
    const records = jobs.filter(job => job.followUpStatus === 'pending' && job.followUpDate && (allParts || job.followUpDate === tomorrowISO()));
    answer = { kind: 'visits', records, summary: records.length ? `${records.length} return visit${records.length === 1 ? '' : 's'} ${allParts ? 'with saved follow-up details' : 'saved for tomorrow'}.` : `No ${allParts ? 'pending follow-up visits' : 'follow-up visits saved for tomorrow'} in your saved jobs.` };
  } else if (/what work|work.*(?:do|did)|history|repair|customer|शर्मा|किस काम|क्या काम/.test(q)) {
    const normalizeName = value => String(value).toLowerCase().replace(/'s\b/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\b(?:mr|mrs|ms|ji|house|home)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const customer = jobs.map(job => job.customerName).find(name => {
      const canonical = normalizeName(name);
      const asked = normalizeName(q);
      return canonical && (asked.includes(canonical) || asked.split(' ').includes(canonical));
    });
    const asksAll = /all jobs|all work|every customer|sabhi kaam|सभी काम/.test(q);
    const records = (customer ? jobs.filter(job => job.customerName.toLowerCase() === customer.toLowerCase()) : asksAll ? jobs : []).slice().sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    answer = { kind: 'history', customer, records, summary: records.length ? `${records.length} saved job${records.length === 1 ? '' : 's'}${customer ? ` for ${customer}` : ''}.` : customer ? `I don’t have any saved work for ${customer} yet.` : 'I could not match that customer. Please check the name and ask again.' };
  } else {
    answer = { kind: 'help', records: [], summary: 'Try asking who owes you money, which customers to visit tomorrow, what parts to bring, or what work you did for a customer.' };
  }
  showAnswer(answer); say(answer.summary);
}
function showAnswer(answer) {
  const box = $('#answer-box');
  if (typeof answer === 'string') { box.textContent = answer; box.classList.remove('hidden'); return; }
  const { kind, records = [], summary = '' } = answer;
  const heading = kind === 'payments' ? 'Outstanding payments' : kind === 'visits' ? 'Upcoming visits' : kind === 'history' ? `Work history${answer.customer ? ` · ${escapeHtml(answer.customer)}` : ''}` : 'Try a saved-memory question';
  const amount = kind === 'payments' ? `<strong class="memory-total">${formatMoney(records.reduce((sum, job) => sum + Number(job.balance), 0))}<small> total outstanding</small></strong>` : '';
  const rows = records.map(job => `<article class="memory-result"><div class="memory-result-top"><strong>${escapeHtml(job.customerName)}</strong><span>${kind === 'payments' ? `${formatMoney(job.balance)} due` : kind === 'visits' ? escapeHtml(localDate(new Date(`${job.followUpDate}T12:00:00`))) : escapeHtml(job.createdAt ? localDate(new Date(job.createdAt)) : 'Date not saved')}</span></div><p>${escapeHtml(job.location || 'Location not recorded')}${job.workPerformed ? ` · ${escapeHtml(job.workPerformed)}` : ''}</p>${kind === 'visits' ? `<p class="memory-detail">Bring: ${escapeHtml(job.spareParts?.length ? job.spareParts.join(', ') : 'No parts recorded')} · Follow-up ${escapeHtml(job.followUpStatus || 'pending')}</p>` : kind === 'history' ? `<p class="memory-detail">${formatMoney(job.amountReceived)} received of ${formatMoney(job.totalAmount)} · ${formatMoney(job.balance)} outstanding${job.followUpDate ? ` · Return ${escapeHtml(localDate(new Date(`${job.followUpDate}T12:00:00`)))}` : ''}</p>` : ''}</article>`).join('');
  box.innerHTML = `<div class="answer-heading"><span class="eyebrow">FROM YOUR SAVED NOTES</span><strong>${heading}</strong></div>${amount}<p class="answer-summary">${escapeHtml(summary)}</p>${rows ? `<div class="memory-results">${rows}</div>` : ''}`;
  box.classList.remove('hidden');
}
function renderJobs() {
  $('#job-count').textContent = `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'}`;
  $('#empty-state').classList.toggle('hidden', jobs.length > 0);
  $('#jobs-list').innerHTML = jobs.map(job => `<article class="job-card"><div class="job-top"><div><div class="job-name">${escapeHtml(job.customerName)}</div><div class="job-place">⌖ ${escapeHtml(job.location || 'Location not recorded')}</div></div><span class="job-status ${job.balance === 0 ? 'paid' : ''}">${job.balance === 0 ? 'Paid' : `${formatMoney(job.balance)} due`}</span></div><p class="job-work">${escapeHtml(job.workPerformed)}</p><div class="job-meta"><span class="job-money">${formatMoney(job.amountReceived)} <span>received of ${formatMoney(job.totalAmount)}</span></span><span class="job-follow">${job.followUpDate ? `↗ ${localDate(new Date(`${job.followUpDate}T12:00:00`))}${job.spareParts?.length ? ` · ${escapeHtml(job.spareParts.join(', '))}` : ''}` : localDate(new Date(job.createdAt))}</span></div><div class="job-actions">${job.balance > 0 ? `<button class="job-action" data-copy-reminder="${job.id}" type="button">Copy payment reminder</button><button class="job-action" data-mark-paid="${job.id}" type="button">Mark paid</button>` : ''}${job.followUpDate && job.followUpStatus === 'pending' ? `<button class="job-action follow-done" data-followup-done="${job.id}" type="button">Visit done</button>` : ''}<button class="job-action delete-job" data-delete-job="${job.id}" type="button" aria-label="Delete ${escapeHtml(job.customerName)} entry">Delete</button></div></article>`).join('');
  $('#jobs-list').querySelectorAll('[data-mark-paid]').forEach(button => button.addEventListener('click', () => markPaid(button.dataset.markPaid)));
  $('#jobs-list').querySelectorAll('[data-followup-done]').forEach(button => button.addEventListener('click', () => completeFollowUp(button.dataset.followupDone)));
  $('#jobs-list').querySelectorAll('[data-copy-reminder]').forEach(button => button.addEventListener('click', () => copyPaymentReminder(button.dataset.copyReminder)));
  $('#jobs-list').querySelectorAll('[data-delete-job]').forEach(button => button.addEventListener('click', () => deleteJob(button.dataset.deleteJob)));
  renderDayPlan();
}
function renderDayPlan() {
  const plan = $('#day-plan');
  const unpaid = jobs.filter(job => job.balance > 0);
  const followUps = jobs.filter(job => job.followUpStatus === 'pending' && job.followUpDate);
  const parts = followUps.flatMap(job => job.spareParts || []);
  if (!jobs.length) { plan.classList.add('hidden'); plan.innerHTML = ''; return; }
  const due = unpaid.reduce((sum, job) => sum + job.balance, 0);
  plan.innerHTML = `<div class="plan-top"><div><p class="eyebrow">WORKDAY OVERVIEW</p><h3 class="plan-title">What needs your attention</h3><p class="plan-sub">Updated from your confirmed job notes.</p></div><span class="voice-badge">Today</span></div><div class="plan-grid"><div class="plan-stat"><strong>${formatMoney(due)}</strong><span>payment to collect</span></div><div class="plan-stat"><strong>${followUps.length}</strong><span>return visit${followUps.length === 1 ? '' : 's'}</span></div><div class="plan-stat"><strong>${parts.length}</strong><span>part${parts.length === 1 ? '' : 's'} to carry</span></div></div>${unpaid.length || followUps.length ? `<div class="plan-actions">${unpaid.length ? '<button class="plan-action" type="button" data-plan-query="Who still owes me money?">Review payments</button>' : ''}${followUps.length ? '<button class="plan-action" type="button" data-plan-query="Who should I visit tomorrow?">Plan visits</button>' : ''}</div>` : ''}`;
  plan.classList.remove('hidden');
  plan.querySelectorAll('[data-plan-query]').forEach(button => button.addEventListener('click', () => { $('#query-input').value = button.dataset.planQuery; answerQuery(button.dataset.planQuery); }));
}
function markPaid(id) {
  const job = jobs.find(item => item.id === id);
  if (!job) return;
  job.amountReceived = job.totalAmount;
  job.balance = 0;
  persist(); renderJobs(); showAnswer(`${job.customerName} is marked as paid.`); say(`${job.customerName} is marked as paid.`);
}
function deleteJob(id) {
  const job = jobs.find(item => item.id === id);
  if (!job || !window.confirm(`Delete the saved job for ${job.customerName || 'this customer'}? This cannot be undone.`)) return;
  jobs = jobs.filter(item => item.id !== id);
  persist();
  renderJobs();
  showAnswer(`The saved job for ${job.customerName || 'this customer'} was deleted.`);
}
function completeFollowUp(id) {
  const job = jobs.find(item => item.id === id);
  if (!job) return;
  job.followUpStatus = 'completed';
  persist(); renderJobs(); showAnswer(`Return visit for ${job.customerName} is marked complete.`); say(`Return visit for ${job.customerName} is marked complete.`);
}
async function copyPaymentReminder(id) {
  const job = jobs.find(item => item.id === id);
  if (!job) return;
  const message = `Hello ${job.customerName}, a balance of ${formatMoney(job.balance)} is pending for ${job.workPerformed}. Please let me know a convenient time to settle it. Thank you.`;
  try {
    await navigator.clipboard.writeText(message);
    showAnswer('Payment reminder copied. You can paste it into WhatsApp or SMS.');
  } catch {
    showAnswer(message);
  }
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
$('#export-data').addEventListener('click', exportJobs);
$('#demo-reset').addEventListener('click', () => { jobs = []; persist(); renderJobs(); clearDraft(); $('#answer-box').classList.add('hidden'); });
$('#language-select').addEventListener('change', () => { if (recognition) recognition.lang = $('#language-select').value; });
$('#readback-toggle').addEventListener('change', event => {
  readBackEnabled = event.target.checked;
  localStorage.setItem('kaamyaad.readBack', String(readBackEnabled));
  if (!readBackEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
});
$('#app-language-select').addEventListener('change', event => {
  appLanguage = event.target.value;
  localStorage.setItem('kaamyaad.language', appLanguage);
  applyLanguage();
});
document.querySelectorAll('.bottom-nav [data-target]').forEach(button => button.addEventListener('click', () => {
  const target = button.dataset.target;
  document.querySelectorAll('.bottom-nav .nav-item').forEach(item => item.classList.toggle('active', item === button));
  const destination = target === 'settings' ? $('#settings') : document.getElementById(target);
  destination?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (target === 'settings') $('#readback-toggle').focus({ preventScroll: true });
}));
renderJobs();
applyLanguage();
fetch('/api/config').then(response => response.ok ? response.json() : null).then(config => {
  geminiEnabled = Boolean(config?.geminiEnabled);
  document.body.dataset.extractor = geminiEnabled ? 'gemini' : 'local';
}).catch(() => { geminiEnabled = false; });
if (!recognitionSupported) showNotice('Voice recognition is not supported in this browser. Open this app in Chrome to try voice notes.');

