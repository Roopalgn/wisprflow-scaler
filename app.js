const STORAGE_KEY = 'kaamyaad.jobs.v1';
const recognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
const $ = (selector) => document.querySelector(selector);
let jobs = readJobs();
let pendingJob = null;
let recognition = null;
let listeningMode = 'note';
let geminiEnabled = false;
let appLanguage = ['en', 'hi'].includes(localStorage.getItem('kaamyaad.language')) ? localStorage.getItem('kaamyaad.language') : 'en';
let readBackEnabled = localStorage.getItem('kaamyaad.readBack') !== 'false';
const translations = {
  en: { privateMemory: 'Your private work memory', appLanguage: 'App', resetDemo: 'Reset demo', eyebrow: 'YOUR BUSINESS, IN YOUR WORDS', heroTitle: 'Good work deserves<br /><span>to be remembered.</span>', heroSubtitle: 'A simple voice diary for every job, payment and return visit.', quickNote: 'QUICK NOTE', whatHappened: 'What happened today?', voiceFirst: 'Voice first', captureHint: 'Say it naturally, like you’re telling a friend. I’ll keep the important details safe.', tapToTell: 'Tap to tell me about a job', listeningIn: 'Listening in', readBack: 'Read answers aloud', savedOnDevice: 'Only saved on this device', yourMemory: 'YOUR MEMORY', recentWork: 'Recent work', askMemory: 'ASK YOUR MEMORY', needRemember: 'Need to remember something?', askCopy: 'Ask about a payment, a revisit or work you’ve done before.', whoOwes: 'Who owes me?', tomorrowVisits: "Tomorrow's visits", partsToBring: 'Parts to bring', askPlaceholder: 'Ask your memory…', workdayOverview: 'WORKDAY OVERVIEW', attention: 'What needs your attention', overviewSub: 'Updated from your confirmed job notes.', paymentCollect: 'payment to collect', returnVisits: 'return visits', partsCarry: 'parts to carry', reviewPayments: 'Review payments', planVisits: 'Plan visits', typeNote: 'OR TYPE A NOTE', notePlaceholder: 'Describe a job…', loadSample: 'Load a sample job', storyStarts: 'Your story starts here.', emptyText: 'Save a voice note and your work will appear here.', askByVoice: 'Ask by voice', askQuestion: 'Ask question', workDone: 'work done', total: 'total', received: 'received', balance: 'balance', part: 'Part to bring', returnDate: 'Return date (YYYY-MM-DD)', checkBefore: 'CHECK BEFORE SAVING', ready: 'Ready to confirm', needsDetails: 'Needs details', confirmSave: 'Confirm & save', startOver: 'Start over', customer: 'Customer', location: 'Location', workPerformed: 'Work performed', totalCharge: 'Total charge (₹)', amountReceived: 'Received (₹)', understood: 'I understood', pleaseFill: 'Please fill in', oweResponse: 'owes', noBalances: 'No outstanding payments in your saved jobs.', tomorrow: 'Tomorrow', noVisits: 'No follow-up visits saved for tomorrow.', saved: 'Saved for', remains: 'remains', collect: 'payment to collect', returns: 'return visits', carryParts: 'parts to carry', today: 'Today', paymentReminder: 'Copy payment reminder', markPaid: 'Mark paid', visitDone: 'Visit done', paidMessage: 'is marked as paid.', visitComplete: 'Return visit for', markedComplete: 'is marked complete.', copied: 'Payment reminder copied. Paste it into WhatsApp or SMS.' },
  hi: { privateMemory: 'आपका निजी काम रिकॉर्ड', appLanguage: 'भाषा', resetDemo: 'डेमो रीसेट करें', eyebrow: 'आपका काम, आपकी आवाज़ में', heroTitle: 'अच्छा काम<br /><span>याद रहना चाहिए।</span>', heroSubtitle: 'हर काम, भुगतान और अगली मुलाकात के लिए सरल वॉइस डायरी।', quickNote: 'जल्दी नोट', whatHappened: 'आज क्या हुआ?', voiceFirst: 'पहले आवाज़', captureHint: 'स्वाभाविक रूप से बोलें, जैसे किसी दोस्त को बता रहे हों। जरूरी बातें सुरक्षित रहेंगी।', tapToTell: 'काम के बारे में बोलने के लिए टैप करें', listeningIn: 'भाषा', readBack: 'जवाब सुनाएं', savedOnDevice: 'सिर्फ इस डिवाइस पर सेव', yourMemory: 'आपकी जानकारी', recentWork: 'हाल के काम', askMemory: 'अपनी जानकारी से पूछें', needRemember: 'कुछ याद करना है?', askCopy: 'भुगतान, अगली मुलाकात या पुराने काम के बारे में पूछें।', whoOwes: 'कौन देना बाकी है?', tomorrowVisits: 'कल के विज़िट', partsToBring: 'ले जाने वाले पार्ट्स', askPlaceholder: 'अपनी जानकारी से पूछें…', workdayOverview: 'काम का सारांश', attention: 'किस चीज़ पर ध्यान देना है', overviewSub: 'आपके पक्के किए गए जॉब नोट्स से अपडेट किया गया।', paymentCollect: 'वसूलने वाला भुगतान', returnVisits: 'वापस जाने के विज़िट', partsCarry: 'साथ ले जाने वाले पार्ट्स', reviewPayments: 'भुगतान देखें', planVisits: 'विज़िट योजना', typeNote: 'या नोट टाइप करें', notePlaceholder: 'काम का विवरण लिखें…', loadSample: 'नमूना काम जोड़ें', storyStarts: 'आपकी शुरुआत यहाँ से है।', emptyText: 'वॉइस नोट सेव करें, आपका काम यहाँ दिखेगा।', askByVoice: 'बोलकर पूछें', askQuestion: 'पूछें', workDone: 'काम पूरा', total: 'कुल', received: 'मिला', balance: 'बाकी', part: 'साथ ले जाने वाला पार्ट', returnDate: 'वापसी की तारीख (YYYY-MM-DD)', checkBefore: 'सेव करने से पहले जाँचें', ready: 'पुष्टि के लिए तैयार', needsDetails: 'जानकारी अधूरी है', confirmSave: 'पुष्टि करें और सेव करें', startOver: 'फिर से शुरू करें', customer: 'ग्राहक', location: 'जगह', workPerformed: 'किया गया काम', totalCharge: 'कुल शुल्क (₹)', amountReceived: 'मिली रकम (₹)', understood: 'मैंने यह समझा', pleaseFill: 'कृपया भरें', oweResponse: 'का बकाया', noBalances: 'किसी जॉब का भुगतान बाकी नहीं है।', tomorrow: 'कल', noVisits: 'कल के लिए कोई वापसी विज़िट सेव नहीं है।', saved: 'सेव किया', remains: 'बाकी है', collect: 'वसूलने वाला भुगतान', returns: 'वापसी विज़िट', carryParts: 'ले जाने वाले पार्ट्स', today: 'आज', paymentReminder: 'भुगतान संदेश कॉपी करें', markPaid: 'भुगतान मिला', visitDone: 'विज़िट पूरी', paidMessage: 'का भुगतान पूरा हुआ।', visitComplete: 'की वापसी विज़िट', markedComplete: 'पूरी हुई।', copied: 'भुगतान संदेश कॉपी हुआ। WhatsApp या SMS में पेस्ट करें।' },
};
const formatMoney = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);
const localDate = (date) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(date);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
function readJobs() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs)); }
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
  const text = transcript.trim();
  const customerMatch = text.match(/\bvisited\s+(?:mr\.?\s+|mrs\.?\s+|ms\.?\s+)?([A-Z][\w'-]+(?:\s+[A-Z][\w'-]+)?)(?:'s)?/i)
    || text.match(/\bcustomer\s+([A-Z][\w'-]+)/i);
  const locationMatch = text.match(/\b(?:in|at)\s+([A-Z][\w'-]+(?:\s+(?!and\b|then\b|with\b|for\b|to\b)[A-Z][\w'-]+){0,2})/i);
  const amounts = [...text.matchAll(/(?:₹|rs\.?\s*|rupees?\s*)([\d,]+)|\b([\d,]+)\s*(?:rupees?|rs\.?)/gi)].map(match => Number((match[1] || match[2]).replaceAll(',', ''))).filter(Number.isFinite);
  const receivedMatch = text.match(/(?:received|paid|got|collected)\s*(?:only\s*)?(?:₹|rs\.?\s*)?([\d,]+)/i);
  const received = receivedMatch ? Number(receivedMatch[1].replaceAll(',', '')) : null;
  const partMatch = text.match(/\b(?:bring|with|carry)\s+(?:(?:a|an|the)\s+)?(?:new\s+)?(?:(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s+)?([A-Z][\w-]+)\b/i);
  const workMatch = text.match(/\b(replaced|repaired|fixed|installed|serviced|cleaned|checked|changed)\s+(?:the\s+)?([^.,;]+?)(?=\s+(?:for|at|in|and|received|paid|got|collected|need|bring|tomorrow|next|yesterday|today)\b|[.,;]|$)/i);
  let total = amounts.find(amount => amount !== received) ?? amounts[0] ?? null;
  if (received !== null && amounts.length === 1 && amounts[0] === received) total = null;
  const followUp = explicitDate(text) || (/tomorrow|next day/i.test(text) ? tomorrowISO() : /today/i.test(text) ? toLocalISO(new Date()) : '');
  const workPerformed = workMatch ? `${workMatch[1]} ${workMatch[2]}`.trim() : '';
  const workLower = workPerformed.toLowerCase();
  const candidatePart = partMatch?.[1] || '';
  const spare = candidatePart && !workLower.includes(candidatePart.toLowerCase()) ? candidatePart : '';
  return { customerName: customerMatch?.[1] || '', location: locationMatch?.[1]?.replace(/\s+(?:and|then)$/i, '') || '', workPerformed, totalAmount: total, amountReceived: received, spareParts: spare, followUpDate: followUp, sourceTranscript: text };
}
async function presentDraft(transcript) {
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
    } catch {
      pendingJob = parseJob(transcript);
      showNotice('Gemini could not be reached. I used the local extractor instead. Please check every field.');
    }
  } else {
    pendingJob = parseJob(transcript);
  }
  return renderDraft(transcript);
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
  $('#draft-card').innerHTML = `<div class="draft-head"><p class="eyebrow">CHECK BEFORE SAVING</p><span class="count-pill">${blocked ? 'Needs attention' : 'Ready to confirm'}</span></div><div class="draft-fields">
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
  if (!blocked) say(summary + ' Should I save this job?');
  else say(`I heard ${transcript}. Please check the details and fill in ${missing.join(' and ')} before saving.`);
  $('#mic-caption').textContent = 'Tap to tell me about a job';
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
  if (/owe|unpaid|pending|balance|money|कौन.*देना|बकाया|पैसे.*बाकी|ಹಣ.*ಕೊಡ|ಬಾಕಿ/.test(q)) {
    matches = jobs.filter(job => job.balance > 0);
    response = matches.length ? ` ${matches.map(job => `${job.customerName} in ${job.location || 'location not saved'} owes ${formatMoney(job.balance)}`).join('. ')}.` : 'No outstanding payments in your saved jobs.';
  } else if (/tomorrow|visit|revisit|follow.?up|bring|part|कल|अगली.*मुलाकात|ले जाना|ನಾಳೆ|ಭೇಟಿ|ತರುವ/.test(q)) {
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
  $('#jobs-list').innerHTML = jobs.slice(0, 4).map(job => `<article class="job-card"><div class="job-top"><div><div class="job-name">${escapeHtml(job.customerName)}</div><div class="job-place">⌖ ${escapeHtml(job.location || 'Location not recorded')}</div></div><span class="job-status ${job.balance === 0 ? 'paid' : ''}">${job.balance === 0 ? 'Paid' : `${formatMoney(job.balance)} due`}</span></div><p class="job-work">${escapeHtml(job.workPerformed)}</p><div class="job-meta"><span class="job-money">${formatMoney(job.amountReceived)} <span>received of ${formatMoney(job.totalAmount)}</span></span><span class="job-follow">${job.followUpDate ? `↗ ${localDate(new Date(`${job.followUpDate}T12:00:00`))}${job.spareParts?.length ? ` · ${escapeHtml(job.spareParts.join(', '))}` : ''}` : localDate(new Date(job.createdAt))}</span></div>${job.balance > 0 || (job.followUpDate && job.followUpStatus === 'pending') ? `<div class="job-actions">${job.balance > 0 ? `<button class="job-action" data-copy-reminder="${job.id}" type="button">Copy payment reminder</button><button class="job-action" data-mark-paid="${job.id}" type="button">Mark paid</button>` : ''}${job.followUpDate && job.followUpStatus === 'pending' ? `<button class="job-action follow-done" data-followup-done="${job.id}" type="button">Visit done</button>` : ''}</div>` : ''}</article>`).join('');
  $('#jobs-list').querySelectorAll('[data-mark-paid]').forEach(button => button.addEventListener('click', () => markPaid(button.dataset.markPaid)));
  $('#jobs-list').querySelectorAll('[data-followup-done]').forEach(button => button.addEventListener('click', () => completeFollowUp(button.dataset.followupDone)));
  $('#jobs-list').querySelectorAll('[data-copy-reminder]').forEach(button => button.addEventListener('click', () => copyPaymentReminder(button.dataset.copyReminder)));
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
renderJobs();
applyLanguage();
fetch('/api/config').then(response => response.ok ? response.json() : null).then(config => {
  geminiEnabled = Boolean(config?.geminiEnabled);
  document.body.dataset.extractor = geminiEnabled ? 'gemini' : 'local';
}).catch(() => { geminiEnabled = false; });
if (!recognitionSupported) showNotice('Voice recognition is not supported in this browser. Open this app in Chrome to try voice notes.');

