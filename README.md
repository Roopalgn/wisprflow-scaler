# KAAMYAAD

KAAMYAAD is a voice-first business memory for independent home-service technicians. Record a job by speaking, check the interpreted details, confirm before saving, then ask your saved work history about outstanding balances, follow-ups, or customer history.

## Run with Docker

Prerequisite: Docker Desktop with Compose.

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Stop with `Ctrl+C`; use `docker compose down` to stop and remove the container. The app starts without an `.env` file or API key.

## Try the demo

1. Open the app in a recent Chrome browser and allow microphone access.
2. Choose English (India), Hindi, or Kannada.
3. Tap the microphone and say: “Visited Sharma's house in Indiranagar. Replaced the switchboard for 850 rupees. Received 500. Need to return tomorrow with a new MCB.”
4. Review or correct the extracted fields, then confirm and save.
5. Ask by voice or use a sample question: “Who still owes me money?”, “Who should I visit tomorrow?”, or “What work did I do for Sharma?”

Use **Load a sample job** to see the retrieval flow without entering a note. **Reset demo** clears records stored in this browser.

## What works

- Browser speech recognition with language choices for English (India), Hindi, and Kannada where the browser supports them.
- Local deterministic extraction for the example job details, editable confirmation, payment validation, and read-back using browser speech synthesis.
- Confirmed jobs and original transcripts saved in browser local storage, retained across page refreshes and container restarts in the same browser profile.
- Retrieval from saved records for balances, tomorrow's visits/parts, and customer work history.
- No server-side database, external AI provider, API key, account, or cloud dependency.

## Limitations

Speech recognition is provided by the browser and may require internet access. Availability and accuracy vary by browser, language, accent, and network. The prototype's rule-based extraction is tuned for clear job notes and should be reviewed before saving; it is not a general language model. Local storage is per browser profile/device and is not a synced or backed-up business database. Text entry is available as a recovery path when voice is unavailable.

## Configuration

No environment variables are required. `.env.example` is included for the submission checklist; copy is not needed for local startup.
