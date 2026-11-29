# KAAMYAAD

KAAMYAAD is a voice-first business memory for independent home-service technicians. Record a job by speaking, check the interpreted details, confirm before saving, then ask your saved work history about outstanding balances, follow-ups, or customer history.

## Run with Docker

Prerequisite: Docker Desktop with Compose.

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Stop with `Ctrl+C`; use `docker compose down` to stop and remove the container. The app starts without an `.env` file or API key, using local extraction when Gemini is not configured.

To run without Docker, use Node 22 or newer:

```sh
npm start
```

## Try the demo

1. Open the app in a recent Chrome browser and allow microphone access.
2. Choose English (India) or Hindi for speech recognition. The app interface can be shown in English or Hindi.
3. Tap the microphone and say: “Visited Sharma's house in Indiranagar. Replaced the switchboard for 850 rupees. Received 500. Need to return tomorrow with a new MCB.”
4. Review or correct the extracted fields, then confirm and save.
5. Ask by voice or use a sample question: “Who still owes me money?”, “Who should I visit tomorrow?”, or “What work did I do for Sharma?”

Use **Load a sample job** to see the retrieval flow without entering a note. **Reset demo** clears records stored in this browser.

## What works

- Browser speech recognition with language choices for English (India) and Hindi where the browser supports them.
- Optional server-side Gemini extraction for English, Hindi, and mixed-language notes. Set `GEMINI_API_KEY` in an untracked `.env` file to enable it. When Gemini is off or unavailable, the local parser remains available.
- Editable confirmation, payment validation, and read-back using browser speech synthesis.
- Confirmed jobs and original transcripts saved in browser local storage, retained across page refreshes and container restarts in the same browser profile.
- Retrieval from saved records for balances, tomorrow's visits/parts, and customer work history.
- A workday overview that combines money to collect, planned return visits, and parts to carry from saved records. A technician can mark a payment received or a return visit complete.
- A copyable payment-reminder message for an unpaid job, ready to paste into WhatsApp or SMS.
- Persistent interface language choices for English and Hindi, plus a switch that turns spoken read-back on or off.
- No server-side database or account is required. Gemini is optional and needs an API key only when enabled.

## Limitations

Speech recognition is provided by the browser and may require internet access. Availability and accuracy vary by browser, language, accent, and network. Gemini sends transcripts to Google's API and requires internet access; usage may incur charges and availability may change. Review every extracted field before saving. Without a key, the local rule-based fallback is limited to common phrasing. Local storage is per browser profile/device and is not a synced or backed-up business database. Text entry is available as a recovery path when voice is unavailable.

## Configuration

Copy `.env.example` to `.env` and add your own `GEMINI_API_KEY` to enable Gemini. Never commit `.env`. Set `GEMINI_MODEL` to override the default model if needed. No environment variables are required for local startup.
