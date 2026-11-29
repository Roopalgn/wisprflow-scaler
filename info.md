KAAMYAAD — Round 2 Agent Action Plan
Document type: Temporary implementation brief and execution plan for the coding agent
Hackathon: India Runs on Voice — Scaler × Wispr Flow, 2026
Participant: Solo submission
Current status: Round 1 complete; Round 2 build and submission in progress
Prepared: 29 November 2026
Submission deadline: 30 November 2026, 11:59 PM IST
Shortlist announcement: 2 December 2026
Finale: 13 December 2026, on campus
Primary instruction to the agent: Build a reliable, demonstrable, voice-first working prototype of KAAMYAAD. Prioritise a complete end-to-end workflow that starts successfully with Docker Compose and works without secret keys. Do not overbuild. The submission is judged as a working prototype, not a finished commercial product.

1. Executive summary
KAAMYAAD is a voice-powered business memory for independent home-service technicians in India—for example, electricians, plumbers, AC repair technicians and appliance repair workers.

These workers often manage several jobs a day through phone calls, WhatsApp messages, referrals and in-person conversations. Customer details, work performed, quoted prices, payments, spare parts and return visits can be scattered across conversations, informal notes or memory. Existing business software can be too cumbersome for workers who are moving between locations and performing hands-on tasks.

KAAMYAAD lets a technician speak naturally after a job, converts the spoken update into a structured job record, reads the interpretation back for confirmation, saves the confirmed record and later answers spoken questions about the technician's own business history.

The core product loop is:
1. Speak: Technician describes a completed or ongoing job.
2. Understand: App extracts customer, location, work, amount, payment, parts and follow-up information.
3. Clarify: App asks about uncertain or missing information instead of guessing.
4. Confirm: App reads back a concise summary; technician confirms or corrects it.
5. Remember: Confirmed job is saved persistently.
6. Retrieve: Technician asks questions such as “Who still owes me money?” or “Which customers should I revisit tomorrow?”
7. Respond: App retrieves matching saved records and answers in spoken and written form.
The differentiator is not voice dictation alone. KAAMYAAD is a conversational, searchable memory. Both adding information and retrieving past information are designed around voice.
2. Hackathon overview and official requirements supplied by the participant
2.1 Event details
- Event: India Runs on Voice.
- Organisers: Scaler × Wispr Flow.
- Theme: Build voice-first tools for India—applications where voice is the main way in, made for how India lives and works.
- Tracks: Civic Services, Healthcare, Education, Small Business, Everyday Access.
- Languages: Build in any Indian language. The event site describes support for 22 languages.
- Team size: Solo or team of up to three. This entry is marked as playing solo.
- Entry fee: Free.
- Overall hackathon period: 5 November–13 December 2026.
- Prize pool: ₹30 lakh across 15 teams.
2.2 Round structure
Round 1 — Warm-up (online)
- Idea activity opened: 5 November.
- Prompt activity opened: 13 November.
- Impact activity opened: 20 November.
- Round 1 closed: 29 November.
- All three activities are now marked complete/passed in the participant dashboard.
- The dashboard shows: Idea — Done; Prompt — Passed; Impact — Passed.
- Round 1 is required to unlock Round 2, but Round 1 is not scored and does not affect the Round 2 score.
Round 2 — The Build (online)
- Round 2 opened: 27 November.
- Build submission deadline: 30 November 2026, 11:59 PM IST.
- Shortlisted teams announced: 2 December 2026.
- There is no common problem statement. Participants may build any idea that fits one of the five tracks.
- The Round 2 idea does not have to be the same as the Round 1 idea. However, this plan continues with KAAMYAAD, the Round 1 idea.
- One member submits on behalf of the team; this is a solo entry.
- The Round 2 prototype must be voice-first: end users provide input by voice.
- A working prototype is required, not a full commercial product.
- The organisers have not stated a specific real-time voice, accuracy, language or accent benchmark in the supplied FAQ. Still, the demo should show an actual voice interaction, not just a static mock-up or a typed-only workflow.
Round 3 — Finale (on campus)
- Date: 13 December 2026.
- Shortlisted teams continue developing the same idea they submitted in Round 2.
- Teams build and demonstrate in person before Wispr leadership, AI founders and investors.
2.3 Mandatory Round 2 submission items
There are three required deliverables and one optional deliverable.
A. Public GitHub repository — mandatory
The organisers will start the app from the repository. It must:
- Be public so evaluators can access it.
- Include a docker-compose.yml file.
- Start with docker compose up (or docker compose up --build, with the exact command documented).
- Expose the app on a port declared in docker-compose.yml, for example 3000:3000.
- Show the actual application main screen at that port—not a default web-server page.
- Start and show the main screen without any secret/API keys.
- Not require the organisers to supply any keys.
- Include .env.example with placeholder values if environment variables are used.
- Start even when no .env file exists.
- Never include real credentials, tokens or API keys in Git.
- Contain approximately 300 lines or more of original code written during the hackathon. A lightly modified starter template is not sufficient. Preserve meaningful original implementation and avoid artificially adding meaningless lines.
If a function genuinely needs a key, it may display a clear “key not set” message. However, the core voice-first demo should be functional without a paid or private key wherever practical.
B. YouTube demo video — mandatory
- Upload to YouTube as Public or Unlisted.
- Maximum duration: 3 minutes.
- Must show the product working.
- The FAQ specifically asks whether the video must show live voice: the submitted video should show a live voice interaction.
- Vimeo and Google Drive links are not accepted.
C. Pitch deck — mandatory
- Submit as PDF.
- Maximum 30 pages and 10 MB.
- The organisers read the text in the deck, not the pictures. Important claims and explanations must therefore be actual selectable/readable text, not embedded only in images.
- Must cover:
  1. Problem and solution: who has the problem and how KAAMYAAD solves it.
  2. Intended users and approximate addressable user population.
  3. Dependencies: voice tools, AI models, APIs and other services; describe cost/availability risks and what happens if they become costly or unavailable.
  4. Launch plan: how the product would reach its first users and expand.
D. Public live link — optional, bonus only
- A public URL where anyone can try the prototype may earn a small bonus if it works.
- It is not required and absence of a live link must not count against the entry.
- Participant hosts it independently; organisers do not provide hosting.
- If supplied, it should show the same prototype as the repository, remain reachable during evaluation and not sit behind a login.
- Do not jeopardise the mandatory repo/video/deck by spending too much time deploying. A reliable local Docker run and video are higher priority.
2.4 Submission and verification rules
- The submission can be made only once through the portal, by the deadline.
- Drafts can be edited until Submit is clicked.
- After Submit, links and the deck are checked within about a minute.
- If a check fails—for example, the repository is private or the video is private/too long—the submission returns to draft and an email is sent, allowing correction and resubmission before the deadline.
- Once the submission is verified, it cannot be changed.
- A draft that has never been submitted is automatically submitted at the deadline.
- Therefore, do not click the final Submit button until all links, permissions, file formats and demo duration have been checked.
2.5 Rewards (event context)
The published reward information in the participant-provided event page says:
- 1st place: ₹7 lakh.
- 2nd place: ₹5 lakh.
- 3rd place: ₹3 lakh.
- 4th–15th place: ₹1.25 lakh per team.
- Additional benefits described include 12 months of Wispr Flow Pro per member for the top 15 teams, a sponsored trip to Singapore, and interview access for a role at Wispr.
Rewards are context only. The immediate objective is to submit a build that starts reliably and demonstrates the core product clearly.
3. What has been completed so far
3.1 Round 1 idea — submitted and passed
Chosen idea: KAAMYAAD — The conversational memory for India's informal workforce.

Track: Small Business.

Target users: Independent electricians, plumbers, AC repair technicians and other home-service workers in India.
Activity 1 submission — idea
The submitted idea explains that independent technicians manage multiple customer jobs using phone calls, WhatsApp messages and personal referrals. They need to remember customer details, previous repairs, prices, payments, spare parts and follow-up visits. Information can be scattered or forgotten.

KAAMYAAD is described as a voice-first business memory. A technician can say something like:
“Visited Sharma's house in Indiranagar. Replaced the switchboard for ₹850. Received ₹500. Need to return tomorrow with a new MCB.”

The app structures the spoken update, tracks the payment balance and creates a follow-up task. It asks clarifying questions when needed, then allows the technician to retrieve past information through natural questions such as:
- “Which customers do I need to revisit tomorrow?”
- “Who still owes me money?”
- “What repair did I perform at Sharma's house last month?”
The submission emphasises that KAAMYAAD is not a conventional accounting/CRM application with voice added as a cosmetic feature. Voice is the primary interface for both recording and retrieval.
Activity 2 submission — AI app-builder prompt
The submitted prompt instructed an app builder to:
- Build a mobile-first, voice-first application.
- Serve electricians, plumbers, AC technicians and home-service workers.
- Support Kannada, Hindi and English, including Kannada-English and Hindi-English code-switching.
- Use a prominent microphone button, conversation history and minimal UI.
- Capture a spoken job update.
- Extract customer name, location, work performed, total charge, amount received, balance, spare parts and follow-up date.
- Calculate outstanding balance.
- Read a summary back and require confirmation before saving.
- Ask targeted clarification questions rather than guess.
- Retrieve past job records conversationally.
- Support daily reminders and spoken summaries.
- Handle noise, accents, regional pronunciations, mixed languages and uncertain values.
- Provide manual correction as a fallback.
- Persist confirmed records across page refreshes.
- Start the app without secrets and show a clear fallback if a speech/AI service is unavailable.
- Demonstrate the complete record → confirm → save → retrieve loop.
Activity 3 submission — impact
The submitted impact statement identifies independent electricians, plumbers, AC repair technicians and other home-service workers as beneficiaries.

It proposes an initial pilot of 25–30 independent technicians in Bengaluru, with possible expansion to other cities and regional-language communities.

It describes the intended improvement from scattered WhatsApp conversations, phone notes, informal diaries and memory to a single conversational business memory.

Proposed, not yet achieved, pilot targets:
- At least 80% of completed jobs successfully recorded.
- At least 20 of 25–30 pilot users active weekly.
- Track the accuracy of payment/customer details and successful voice-based retrievals.
The main stated risk is speech-recognition error in regional accents, noisy settings and mixed-language speech, especially when financial information is misheard. The mitigation is confirmation before saving important details and manual correction.
3.2 Current dashboard status
- Round 1: Complete.
- Idea: Done.
- Prompt: Passed.
- Impact: Passed.
- Registration: Registered.
- Participation mode: Playing solo.
- Entry is locked after first Round 1 submission.
- Masterclass “From idea to prototype” dated 25 November was missed; recording is available from the dashboard. Watching it is optional and should only be done if time remains after core implementation and validation.
3.3 Decisions already made
- Continue with KAAMYAAD for Round 2.
- Do not pivot to ASHA LOOP or another idea at this late stage unless an implementation blocker makes KAAMYAAD impossible.
- Keep the initial product scope focused on independent home-service technicians.
- Build a demonstrable prototype, not a complete business platform.
- Make actual voice input the primary interaction.
- Persist records and demonstrate retrieval from previously saved records.
- Use confirmation for sensitive/high-impact fields such as price, amount paid, outstanding balance, customer name and follow-up date.
4. Product definition and problem statement
4.1 Problem statement
Independent home-service technicians in India often manage multiple customer jobs without dedicated administrative support. Work arrives through phone calls, WhatsApp messages and personal referrals. Details about customers, job history, quoted prices, payments, spare parts and follow-up visits are fragmented across conversations, informal notes and memory. As a result, technicians can forget return visits, struggle to identify unpaid balances, lose track of previous repairs and spend time reconstructing information.

Conventional business-management tools often require typing, navigating forms or maintaining structured records. That is poorly suited to workers who spend much of their day travelling, speaking with customers or performing hands-on work.

KAAMYAAD solves this with a conversational business memory. Technicians speak naturally to record jobs, confirm interpreted details and later ask questions about their own work history. Voice is the primary interface for both data entry and retrieval.
4.2 Main user persona
Primary persona: Independent home-service technician in an Indian city such as Bengaluru.
- Works alone or with a small helper/team.
- Handles multiple customer calls/visits per day.
- Receives work via phone, WhatsApp and referrals.
- Frequently has hands occupied while repairing, carrying equipment or travelling.
- May prefer Kannada, Hindi or English and may switch between languages in one sentence.
- Needs a low-friction way to record what happened and remember what to do next.
- Does not need complex accounting software for the first prototype.
4.3 Core jobs-to-be-done
1. Capture: Record a completed job without typing a form.
2. Remember: Preserve job details in a reliable searchable record.
3. Track: Know what was charged, what was received and what remains unpaid.
4. Follow up: Remember which customers need another visit and what parts to bring.
5. Retrieve: Ask questions about historical jobs and get useful answers.
4.4 Core demo scenario
Use one consistent fictional technician and customer dataset throughout the prototype and video.

Technician: Ravi, an independent electrician in Bengaluru.
Customer: Sharma, Indiranagar.
Spoken job update:
“Visited Sharma's house in Indiranagar. Replaced the switchboard for 850 rupees. Received 500. Need to return tomorrow with a new MCB.”

Expected structured record:
- Customer: Sharma.
- Location: Indiranagar.
- Work: Replaced switchboard.
- Total charge: ₹850.
- Amount received: ₹500.
- Balance: ₹350.
- Spare part to bring: MCB.
- Follow-up: Tomorrow.
- Status: Follow-up pending / payment partially received.
Expected confirmation response:
“I understood: Sharma, Indiranagar; switchboard replaced; total ₹850; received ₹500; ₹350 pending; bring an MCB tomorrow. Should I save this job?”

After saving, test at least these queries:
- “Who still owes me money?” → Sharma owes ₹350 (and any other seeded unpaid customers if included).
- “Who should I visit tomorrow?” → Sharma, Indiranagar; bring MCB.
- “What work did I do for Sharma?” → Switchboard replacement.
Avoid hardcoding a response that is disconnected from saved data. The retrieval must use the records actually stored in the app.
5. MVP scope and prioritisation
5.1 Must-have features (P0)
These are necessary for the prototype to fulfil the idea.
1. Main KAAMYAAD screen loads from Docker Compose.
2. User can initiate voice input from a prominent microphone control.
3. Actual spoken input is transcribed in a supported browser/environment.
4. User can select at least English (India), Hindi or Kannada recognition language where supported by the chosen browser API.
5. Spoken job update is converted into a structured job record.
6. User sees and hears a read-back summary.
7. User must confirm before the job is saved.
8. User can correct the interpreted text/details before saving.
9. Confirmed jobs persist after browser refresh and Docker container restart, where applicable.
10. User can retrieve saved jobs through a voice question and receive both spoken and written answers.
11. At least three useful retrieval intents work: unpaid balances, upcoming visits, previous work/customer history.
12. The app must communicate when microphone permission, speech recognition or any optional AI service is unavailable.
13. A clear seeded demo dataset or resettable demo data is available to make evaluation reliable.
14. No secret keys are required for the main screen or the core demo path.
5.2 Should-have features (P1)
Implement only after all P0 features pass.
- Daily spoken work summary.
- Follow-up status: pending/completed.
- Search/filter by customer.
- Manual text correction for each structured field.
- Clear language selector.
- Conversation transcript/history.
- Delete or edit an existing job.
- Better intent matching for natural variations of the sample questions.
5.3 Optional (P2; skip if time is limited)
- Cloud AI/LLM extraction behind an optional environment variable.
- External database/server deployment.
- Authentication and multiple technicians.
- WhatsApp integration.
- Maps, route optimisation or location APIs.
- Accounting reports, GST, invoicing or inventory management.
- Full offline speech recognition.
- Advanced analytics or charts.
Do not spend time on P2 features before the end-to-end voice loop, Docker startup, video and pitch deck are complete.
6. Voice experience requirements
6.1 Voice is the primary interaction
The home screen should make the microphone the most visually prominent control. Do not make the main experience a large form with a small voice button. Typed correction is a recovery mechanism, not the default workflow.
6.2 Recording flow
1. User selects their preferred recognition language (default can be English India; make the setting visible).
2. User taps or activates the microphone.
3. App requests microphone permission if needed.
4. App shows a clear listening state and recording indicator.
5. User speaks a natural job update.
6. App stops listening on speech end or when the user taps Stop.
7. App displays the recognised transcript.
8. App extracts fields from the transcript.
9. App identifies missing or uncertain values.
10. App asks one focused clarification question at a time.
11. App presents and speaks a summary.
12. User says “confirm/save” or uses a clear confirmation control.
13. App saves only after confirmation and reports success.
6.3 Clarification and correction
- If amount received is missing, do not infer it to be zero unless the user explicitly confirms that no payment was received. Ask: “How much did the customer pay today?”
- If total charge is ambiguous, ask the user to repeat the amount.
- If a follow-up date is vague (“next week”), convert it only when the system can resolve it reliably; otherwise ask for a date/day.
- If customer name or location is unclear, ask the user to confirm spelling/name or select from known records.
- When multiple customers share a name, ask which customer the user means.
- Never silently invent customer names, locations, job details, prices, payments or dates.
- Keep the correction path simple: repeat by voice or edit the displayed field.
6.4 Retrieval flow
1. User asks a question by voice.
2. App transcribes it and identifies the intent.
3. App queries stored records—not a fabricated sample answer.
4. App returns a concise result in text and speech.
5. If there are multiple matches, state the count and give the most useful summary; allow a follow-up question.
6. If no match exists, say so clearly and offer a useful next step such as checking a different date or customer.
Supported example intents:
- Outstanding payments: “Who still owes me money?”
- Follow-ups: “Which customers should I visit tomorrow?”
- Spare parts: “What should I bring for tomorrow's jobs?”
- Customer history: “What work did I do for Sharma?”
- Specific date: “What jobs did I complete yesterday?”
6.5 Speech, language and environmental failure handling
- Noise: If transcript confidence is low or speech is not recognised, explain that the audio was unclear and ask the user to repeat. Do not save partial data.
- Accent: Do not assume one standard accent. Allow language selection and provide visible transcript correction.
- Code-switching: Preserve mixed-language names/terms where possible. Do not force all input into English. The app should not claim perfect multilingual accuracy if the underlying speech API cannot guarantee it.
- Unrecognised language: Explain which recognition languages are currently supported and let the user select another supported language.
- Permission denied: Show instructions to enable microphone access and keep the rest of the main app accessible.
- No microphone: Display a clear unavailable state; optionally provide a text-entry fallback for correction/testing, but the recorded demo must still show actual voice input.
- Speech service/network failure: Report that recognition is unavailable; do not pretend the input was understood.
- Text-to-speech unavailable: Keep the answer visible and explain that spoken output is unavailable in the current browser/language.
- API key absent: App still launches. Optional AI features should show a visible, non-blocking “AI service key not configured” message and use a deterministic local fallback for the core demo if possible.
7. Technical implementation guidance
The organisers do not mandate a language, framework or stack. Any stack is acceptable if it runs with Docker Compose. Choose the simplest reliable stack the agent can implement and test.
7.1 Suggested architecture (not a mandatory stack)
A practical route is:
- Frontend: React + TypeScript + Vite, or another familiar lightweight frontend.
- Backend: Node.js/Express or a small equivalent service if needed.
- Persistence: SQLite on a mounted Docker volume, or another persistent local store.
- Voice input: Browser Web Speech API (SpeechRecognition / webkitSpeechRecognition) where supported, with explicit browser/language limitations. The app should work without an API key.
- Voice output: Browser speechSynthesis where supported.
- Extraction: Deterministic, rule-based local extraction for the demo's core fields; optionally support an LLM adapter if credentials are provided, but do not require it.
- Containers: docker-compose.yml with the web service and any backend/database service needed.
The agent may choose an alternative if it can deliver more reliably. Avoid unnecessary microservices.
7.2 Important browser voice constraints
- Browser speech recognition support and availability vary by browser and language. Test in the exact browser used for the demo (prefer a current desktop Chromium-based browser if the selected API requires it).
- The application must clearly state supported language options instead of claiming universal recognition.
- Browser recognition may depend on the browser's online speech service. Explain this honestly in the deck as a dependency/limitation.
- A text fallback is useful for correction and service-failure recovery, but it does not replace the requirement to demonstrate voice input.
- Use the browser's built-in speech synthesis when available; do not make TTS dependent on a paid API unless there is a robust fallback.
7.3 Data model
At minimum, each confirmed job record should store:
{
  "id": "unique-id",
  "customerName": "Sharma",
  "location": "Indiranagar",
  "workPerformed": "Replaced the switchboard",
  "totalAmount": 850,
  "amountReceived": 500,
  "balance": 350,
  "spareParts": ["MCB"],
  "followUpDate": "YYYY-MM-DD",
  "followUpStatus": "pending",
  "createdAt": "ISO-8601 timestamp",
  "sourceTranscript": "Original recognised sentence"
}
Use real date values calculated relative to the date of the demo, not a hardcoded past date. Keep currency values numeric internally and format as INR in the UI.

Do not save a record until the user confirms the extracted summary. Preserve the original transcript to help debug extraction errors.
7.4 Data correctness rules
- balance = totalAmount - amountReceived.
- Validate amounts are non-negative.
- If amount received exceeds total amount, flag it for confirmation rather than silently accepting or changing it.
- If total amount is missing, ask for it before calculating a balance.
- Do not confuse a quoted estimate with a final charge. If the transcript says “quoted”, “estimate” or “will charge”, store it as a quote/estimate, not a completed payment record.
- Keep payment state derived from the amounts, while preserving the individual amounts.
- Follow-up date and job creation date must be distinct fields.
- If the date cannot be resolved, preserve it as an unresolved note and ask for clarification rather than inventing a date.
7.5 Docker and environment requirements
- docker-compose.yml must be at the repository root.
- Expose the application port (for example 3000:3000).
- The configured port must serve the actual KAAMYAAD application.
- App must start without .env.
- Add .env.example containing placeholders for every environment variable the app reads.
- Do not commit .env, provider tokens, personal credentials or API keys.
- Use a persistent volume for SQLite or other local persistent data if a backend/database is used.
- Provide a health check if practical.
- Document the exact startup and shutdown commands in README.md.
- Do not depend on a developer-only local path or manually started process.
8. Agent execution plan — ordered work stages
The following order is deliberate. Finish and verify each stage before moving to optional features.
Stage 0 — Inspect environment and plan the implementation
1. Inspect the current working directory and existing repository before creating or replacing files.
2. Identify the installed runtime, package manager, Docker availability and existing project structure.
3. Do not overwrite existing work without understanding it.
4. Choose the smallest architecture that satisfies the voice, persistence and Docker requirements.
5. Write a short internal task breakdown and proceed to implementation. Do not spend excessive time debating frameworks.
Exit condition: The agent knows the starting state and has selected a feasible architecture.
Stage 1 — Build the usable application shell
1. Create the KAAMYAAD application layout.
2. Make it mobile-first and responsive, but ensure it also looks good in a desktop browser recording.
3. Use a clear visual hierarchy: brand/title, language selector, microphone/listening area, conversation/transcript, current extraction/confirmation card and saved-job/retrieval area.
4. Keep the microphone as the primary action.
5. Use realistic Indian names, locations, INR amounts and job examples.
6. Avoid excessive charts, decorative cards or generic SaaS dashboards.
Exit condition: The main screen renders and looks like the intended product, not a generic starter page.
Stage 2 — Implement real voice input and spoken output
1. Add microphone permission handling.
2. Implement browser speech recognition or another key-free voice-input approach suitable for the chosen demo browser.
3. Add language selection for the supported languages.
4. Show clear states: idle, listening, processing, needs clarification, awaiting confirmation, saved and error.
5. Display the actual recognised transcript.
6. Add text-to-speech for confirmations, follow-up questions and retrieval responses.
7. Handle unsupported browser/API and permission errors visibly.
8. Confirm the app does not require an API key just to use the main voice path.
Exit condition: The tester can speak into the microphone and see the recognised words; the app can speak a response back.
Stage 3 — Implement structured extraction and clarification
1. Parse the transcript into the core job fields.
2. Implement reliable extraction for the demonstration cases, including names, locations, task description, INR amounts, payment received, spare part and relative follow-up date.
3. Use deterministic parsing for core known formats if that is more reliable than introducing a mandatory external AI API.
4. Add explicit handling for missing and ambiguous fields.
5. Calculate balances and validate financial data.
6. Display the candidate record before saving.
7. Read the summary aloud.
8. Require explicit user confirmation.
9. Support a simple correction flow (repeat the detail or edit the field).
10. Never claim success or save on an unconfirmed record.
Exit condition: The core sample sentence becomes the correct structured record and cannot be saved without confirmation.
Stage 4 — Implement persistence and conversational retrieval
1. Save confirmed records to persistent storage.
2. Ensure records survive a page refresh and container restart if using a persistent volume.
3. Implement retrieval by actual stored records.
4. Support unpaid balance, tomorrow's follow-ups, required parts and customer work history.
5. Format all financial answers in INR.
6. Speak the answer and display it.
7. Handle no result and multiple results gracefully.
8. Add a small set of seeded demo records, clearly labelled as sample data, or provide a resettable “Load demo data” control.
9. Make sure the demo sentence and queries work without requiring the evaluator to enter a large amount of setup data.
Exit condition: Record a job, refresh/restart the app, and successfully ask a voice question about that saved job.
Stage 5 — Add user-facing resilience and polish
1. Improve empty, loading, listening, error and success states.
2. Test noisy or partial input where possible.
3. Ask for repetition when recognition is incomplete.
4. Make uncertain values visibly editable.
5. Prevent duplicate saving if the user double-clicks or repeats confirmation.
6. Make the UI accessible and readable on a phone.
7. Ensure there is no misleading claim that every accent/language is perfectly supported.
8. Add a clear reset/demo-data action for testing, but do not make it too prominent during the main demo.
Exit condition: A user can understand what the app is doing and recover when voice recognition fails.
Stage 6 — Dockerise and validate the public-repository handoff
1. Add Dockerfile and docker-compose.yml as required by the architecture.
2. Expose the app on a documented port.
3. Ensure no .env is required for startup.
4. Add .env.example with placeholders if any env variables are read.
5. Test from a clean state using the exact command in the README.
6. Verify the main screen opens on the mapped port.
7. Verify there are no missing dependencies or local-only paths.
8. Verify storage volume behaviour if applicable.
9. Ensure at least 300 lines of meaningful original hackathon code are present; do not pad line counts artificially.
10. Create or update README with product description, features, supported browser/language limitations, prerequisites, Docker startup, demo flow and known limitations.
11. Check git status for .env, secrets, generated junk and accidental private files.
12. Push to a public GitHub repository and verify it is accessible in a logged-out/private browser session.
Exit condition: A clean Docker Compose startup opens the actual app without keys, and repository permissions are public.
Stage 7 — Prepare and record the YouTube demo
Keep the video under 3 minutes. Aim for approximately 2 minutes 15 seconds to leave a buffer.

Suggested structure:
- 0:00–0:15 — Problem and user: Independent technicians manage customer jobs, payments and return visits through scattered calls/messages and memory.
- 0:15–0:30 — Introduce KAAMYAAD: Explain that it is a voice-first business memory.
- 0:30–1:05 — Live voice job capture: Speak the Sharma/Indiranagar example. Show transcript, extracted fields, amount calculation and read-back confirmation.
- 1:05–1:20 — Confirm and save: Confirm the record and show the saved job.
- 1:20–1:55 — Voice retrieval: Ask who owes money and which customer needs a revisit. Show the response being retrieved from saved data and spoken aloud.
- 1:55–2:15 — Why it matters / limitations: Explain voice-first use while hands are occupied, regional language intent and confirmation against misheard financial details.
Recording requirements:
1. Show a real microphone interaction, not an edited sequence of typed test inputs.
2. Make sure the browser has microphone permission before recording.
3. Test the exact sentence and questions before recording.
4. Avoid showing personal accounts, tokens or unrelated desktop information.
5. Record clear audio and keep the app text legible.
6. Upload to YouTube as Public or Unlisted.
7. Confirm the video plays without login and is no longer than 3 minutes.
8. Copy the final YouTube URL for the submission form.
Exit condition: A valid YouTube URL shows the complete end-to-end voice workflow and meets the duration/visibility rules.
Stage 8 — Create the pitch deck PDF
Create a concise, text-rich deck. A reasonable target is 7–10 pages; the maximum is 30 pages and 10 MB. The organisers read the text, so do not put key details only inside screenshots or diagrams.

Suggested slide structure:
1. Title: KAAMYAAD — A conversational business memory for India's independent technicians.
2. Problem: Fragmented job details, payment tracking and missed follow-ups; explain current informal workflow.
3. Target users: Independent electricians, plumbers, AC repair technicians and home-service workers; initial Bengaluru pilot of 25–30 technicians (a proposed pilot, not existing traction).
4. Solution: Voice-first job capture, confirmation, persistent memory and natural-language retrieval.
5. How it works: The complete speech → extraction → clarification → confirmation → save → retrieval flow.
6. Prototype and demo: What currently works; distinguish implemented features from planned features.
7. Dependencies and risk: Browser speech recognition/TTS, any optional model/provider, database/storage, internet/browser constraints, cost and fallback strategy.
8. Launch plan: Start with a small Bengaluru pilot, recruit through local technician networks/repair shops/parts suppliers, observe usage and improve language/recognition reliability; expand to other services/areas only after validation.
9. Impact and metrics: Proposed targets: 25–30 pilot technicians, ≥80% of completed jobs recorded, ≥20 weekly active users; track retrieval success and financial-field accuracy. Label all as targets, not achieved outcomes.
10. Roadmap / ask: What would be improved in Round 3 and what validation is needed.
Dependency disclosure guidance
Do not claim the app is fully offline or that speech recognition is perfect unless it has actually been implemented and tested. If using browser-native Web Speech APIs, disclose that browser/language support and internet availability can vary. If using optional cloud AI, state that it requires a user-provided key and show a key-not-configured fallback. The prototype must still launch without that key.

Exit condition: A readable PDF exists, is under 10 MB and 30 pages, and contains text for all four required content areas.
Stage 9 — Final submission checklist and portal submission
Before clicking final Submit:
- [ ] GitHub repository is public.
- [ ] Repository root contains docker-compose.yml.
- [ ] Docker Compose starts the app from a clean environment.
- [ ] The mapped port serves the KAAMYAAD screen.
- [ ] No secret/API key is needed for initial startup.
- [ ] .env.example exists if environment variables are used.
- [ ] No actual .env or secrets have been committed.
- [ ] Meaningful original code is approximately 300 lines or more.
- [ ] README explains how to run the app.
- [ ] Voice input works in the demo browser.
- [ ] Demo shows a real voice interaction.
- [ ] Video is YouTube Public or Unlisted.
- [ ] Video is at most 3 minutes.
- [ ] Video URL opens without an account/login requirement.
- [ ] Pitch deck is PDF.
- [ ] PDF is at most 30 pages and 10 MB.
- [ ] PDF contains readable text for problem/solution, users/market, dependencies/risks and launch plan.
- [ ] All links are correct and accessible.
- [ ] Optional live URL is included only if it works reliably and is public.
- [ ] One final local Docker test has been completed after the last code change.
- [ ] All submission details match the solo participant entry.
Only after all mandatory boxes are checked should the agent/user proceed with the portal's final Submit action. After submission, watch for the organiser's verification result/email. If returned to draft due to a failed link/check, correct it and resubmit before the deadline.
9. Time and priority management
The current date is 29 November 2026 and the submission deadline is 30 November 2026 at 11:59 PM IST. Treat the time window as short. Use this priority order:
1. Working voice capture and text transcript.
2. Structured extraction and spoken confirmation.
3. Persistent save.
4. Voice-based retrieval from saved data.
5. Docker Compose startup without keys.
6. Public GitHub repo and README.
7. Live demo recording and YouTube upload.
8. Text-readable pitch deck PDF.
9. Final validation and portal submission.
10. Optional hosted link only if all mandatory items are complete.
If time is running short, cut features in this order:
- First cut analytics, maps, authentication, multi-user functionality and integrations.
- Then cut advanced language handling beyond the languages actually tested.
- Keep the core voice capture → confirmation → persistent record → voice retrieval loop.
- Never cut Docker startup, public repository, demo video or pitch deck.
Do not spend a large part of the remaining time polishing colours, adding animations or building a complex dashboard. Reliability and a coherent demonstration matter more.
10. Test plan and acceptance criteria
The agent must test the following scenarios, ideally in the same browser used for the video.
Test	Action	Expected result
Main screen	Open app from Docker-mapped URL	KAAMYAAD main screen loads; no API key required
Microphone permission	Start voice capture	Browser permission request appears if not already granted; app shows listening state
Job capture	Speak the Sharma/Indiranagar example	Transcript appears; correct job fields are extracted
Calculation	Total ₹850, received ₹500	Balance displays as ₹350
Confirmation	Decline or edit the summary	Record is not saved until confirmed; correction is possible
Save	Confirm the job	Success message appears and saved record is visible
Persistence	Refresh app	Previously confirmed record remains available
Outstanding payment query	Ask “Who still owes me money?”	App retrieves Sharma and ₹350 from stored data
Follow-up query	Ask “Which customers should I visit tomorrow?”	App retrieves Sharma and the MCB requirement
Customer history	Ask “What work did I do for Sharma?”	App retrieves the switchboard repair record
No matching record	Ask about an unknown customer	App says no matching record exists; it does not invent one
Unclear audio	Provide incomplete/unclear input	App requests repetition/clarification and does not silently save
Permission denied	Deny microphone access	Clear explanation appears; app does not crash
Missing key	Run with no .env	Main screen starts and key-dependent features show a clear fallback if applicable
Docker restart	Restart container	App starts again; persisted data remains if designed with a volume


The agent should fix P0 failures before adding more features.
11. Pitch and positioning guidance
11.1 One-line pitch
KAAMYAAD is a voice-first business memory that helps India's independent home-service technicians record jobs, track payments and remember follow-ups simply by talking.
11.2 Thirty-second pitch
Independent electricians, plumbers and repair technicians manage several jobs every day, but customer details, payments and follow-ups are often scattered across calls, WhatsApp messages and memory. KAAMYAAD gives them a business memory they can talk to. They describe a job naturally, confirm the details, and later ask questions such as who owes money or which customer needs a revisit. It turns everyday speech into organised, searchable business records without forcing workers to navigate complicated software.
11.3 Key differentiator to repeat consistently
Not speech-to-text bookkeeping. Not a generic voice chatbot. A conversational memory grounded in the technician's own saved job history.

The prototype should prove this difference by showing that a job recorded earlier can be retrieved later through a natural spoken question.
11.4 Claims to avoid
- Do not claim thousands/millions of active users; the product has not launched.
- Do not present the 25–30 technician pilot as already completed; it is a proposed initial pilot.
- Do not claim measured 80% recording success or 20 weekly active users; these are proposed targets only.
- Do not claim perfect Kannada/Hindi/accent recognition.
- Do not claim offline capability unless implemented and tested.
- Do not claim integration with WhatsApp, payment gateways, government platforms or external systems unless actually implemented.
- Do not call it a complete accounting system or CRM.
- Do not claim that it prevents every missed payment or follow-up.
12. Important implementation principles
1. Build the core loop end to end. A polished microphone screen without persistence and retrieval is not enough.
2. Voice is the main interface. The video must visibly and audibly demonstrate speech input.
3. Use the user's data. Retrieval answers must be computed from records saved in the app.
4. Confirm sensitive facts. Prices, amounts received, balances, names and dates must be read back and confirmed.
5. Be honest about limitations. Browser speech support, accents, internet and optional provider availability should be disclosed.
6. Startup must be independent of secrets. Main screen must render without API keys or .env.
7. Use meaningful original code. Meet the organisers' approximately 300-line requirement naturally through real functionality.
8. Keep Docker simple and repeatable. The evaluator must be able to start it with the documented command.
9. Keep the demo deterministic. Use a stable sample sentence, known saved data and known retrieval questions.
10. Don't overbuild. This is a Round 2 prototype; the full version is for the finale.
11. Preserve the Round 2 idea for Round 3. The FAQ says the finale continues the same idea submitted in Round 2.
12. Protect the submission deadline. Mandatory deliverables come before optional hosting or nonessential polish.
13. Final handoff instruction to the coding agent
Work autonomously through the stages in order, inspecting the repository before modifying it. Make sensible implementation decisions without repeatedly asking the user to choose between minor technical alternatives. Keep the user informed with concise progress summaries and report blockers plainly.

At completion, provide:
1. The local run command and confirmed Docker-mapped URL/port.
2. The public GitHub repository URL.
3. A concise list of implemented and tested P0 features.
4. A list of known limitations, especially speech-recognition/browser/language dependencies.
5. The YouTube demo URL and duration.
6. The pitch deck PDF path and its page count/file size.
7. Confirmation that .env/secrets are not committed and that the app starts without keys.
8. A final checklist showing which submission requirements have passed and which remain incomplete.
Definition of done: A public GitHub repository contains a working KAAMYAAD prototype that starts with Docker Compose without secrets, accepts real voice input, turns it into a confirmed and persistent job record, retrieves information from that record through a voice question, and is accompanied by a compliant YouTube demo and a text-readable pitch deck PDF.