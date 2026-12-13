# KAAMYAAD

**Speak the job. Review it. Keep the history.**

KAAMYAAD is a voice-first job notebook for independent home-service technicians. It turns a spoken or typed work note into an editable job record, asks the technician to confirm it before saving, and retrieves payment and return-visit details from the saved records.

It is a browser-based prototype built with vanilla JavaScript and Node.js. Job history stays in the browser profile on the device. There is no account, cloud sync, or server-side job database.

## Screenshots

### Job capture and recent work

![KAAMYAAD job capture and recent work](docs/screenshots/kaamyaad-home.png)

### Workday overview and saved-memory answers

![KAAMYAAD workday overview and memory answer](docs/screenshots/memory-and-workday.png)

## Run with Docker

Install and start Docker Desktop, then from the project folder run:

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Press `Ctrl+C` to stop the foreground run. To stop and remove the container later, run:

```sh
docker compose down
```

The app starts without an API key. If Docker is already running in the background, use `docker compose up --build -d`.

### Run with Node.js instead

Use Node.js 22 or newer:

```sh
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Deploy with Vercel

The repository includes Vercel Functions for `/api/config`, `/api/extract`, and `/api/transcribe`; the local `server.js` is used only when running the app with Node or Docker.

1. In Vercel, choose **Add New → Project** and import the existing `Roopalgn/wisprflow-scaler` GitHub repository. Keep the project root at `./`.
2. Use the **Other** framework preset. There is no build command; the app's static output is the repository root. `vercel.json` pins these settings so browser files are served as static assets and only `/api` routes run as functions.
3. Add `GEMINI_API_KEY` in Vercel's Environment Variables if you want Gemini extraction. `WISPRFLOW_API_KEY` is optional and enables the separate Wispr Flow transcription endpoint. Do not add either key to browser code or commit a `.env` file.
4. Deploy. Later pushes to the connected production branch (`main` by default) create production deployments.

The app can start without either key: typed notes, browser speech recognition, local extraction, saved-memory retrieval and PDF export remain available. Vercel Functions have a 4.5 MB request-body limit by default, so long Wispr Flow audio uploads may be rejected; browser speech recognition does not send audio to `/api/transcribe`.

## Try the main workflow

1. Open the app in a recent version of Chrome and allow microphone access if you want to speak.
2. Choose **English (India)** or **Hindi** for speech recognition. The app interface can also be switched between English and Hindi.
3. Record or type a note, for example: “Visited Sharma's house in Indiranagar. Replaced the switchboard for 850 rupees. Received 500. Need to return tomorrow with a new MCB.”
4. Review and edit the extracted customer, location, work, payment, parts, and return-date fields.
5. Choose **Confirm & save** only after the details look right.
6. Ask a saved-record question, such as “Who still owes me money?”, “Who should I visit tomorrow?”, or “What work did I do for Sharma?”

Use **Load a sample job** to explore the workflow without recording a note. **Reset demo** clears all jobs stored by this app in the current browser profile.

## What the prototype does

- Captures job notes with browser speech recognition or typed text.
- Provides English (India) and Hindi speech options where the browser supports them.
- Sends transcripts to Gemini for structured extraction when an API key is configured. Speech-to-text is provided by the browser; Gemini does not recognize microphone audio directly. When Gemini is unavailable, a limited local parser is used as a fallback.
- Asks spoken follow-up questions for missing required fields and accepts spoken save/cancel responses when browser speech recognition and speech synthesis are available. The editable review and buttons remain available as fallbacks.
- Shows extracted fields for review and editing before the user confirms saving.
- Checks payment amounts and calculates the balance from the total charge and amount received.
- Saves confirmed jobs and their original notes in the browser's local storage.
- Answers payment, follow-up/parts, and customer-history questions from those saved records; it does not use an LLM to invent retrieval results.
- Shows a workday overview and supports marking a payment as paid, marking a return visit complete, and copying a payment reminder for the user to send themselves.
- Provides an **Export PDF** action. It opens a print-ready report of saved jobs; choose **Save as PDF** in the browser print dialog. The report includes job, payment, follow-up, and original-note details where available.
- Provides a **Delete** action on each recent job. The app asks for confirmation before permanently removing that saved entry.
- Lets the user turn spoken read-back on or off.

## Optional Gemini setup

Gemini is optional for startup. When configured, it is the primary job-field extractor. Without a key, the app starts and uses a limited local parser; this fallback is not equivalent to Gemini and should not be described as reliable general Hindi extraction.

1. Copy `.env.example` to `.env`.
2. Add your own API key as `GEMINI_API_KEY` in `.env`.
3. Restart the app. With Docker, run `docker compose up --build`.

Never commit `.env` or share its key. Gemini extraction requires internet access, sends the transcript to Google's API, and may incur usage charges. Review every extracted value before saving. The local fallback recognizes only a limited set of common English and Hindi forms. The PDF is generated in the browser from saved records and does not require Gemini.

## Data and limitations

- Saved jobs live in local storage for the current browser profile. They are not synced between devices, and clearing browser data can remove them.
- The PDF export is a manual copy, not an automatic backup service. KAAMYAAD does not currently import or restore exported files.
- Browser speech recognition and speech synthesis vary by browser, language, network, and device. Voice recognition may need internet access; typed notes remain available.
- Extracted details can be wrong. Check names, amounts, locations, parts, and dates before confirming a job.
- The app prepares a payment reminder for copying; it does not send messages or schedule notifications.
- The prototype does not provide user accounts, cloud synchronization, or a server-side business database.

## Project files

- `index.html` — app structure
- `styles.css` — responsive visual design
- `app.js` — voice and text capture, extraction flow, local records, retrieval, and print-ready PDF report
- `server.js` — static app server and optional Gemini extraction endpoint
- `docker-compose.yml`, `Dockerfile`, `nginx.conf` — container and deployment configuration
- `docs/screenshots/` — screenshots shown above
