# VERITAS — AI Evidence System

A four-stage hackathon MVP:
1. `/` — scroll-driven cinematic introduction; completing the scroll automatically enters the investigation.
2. `/verify` — paste an AI-generated answer.
3. `/predictor` — evidence-engine processing sequence.
4. `/result` — claim-by-claim evidence report.

## Run
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Demo
On the verification page choose **LOAD DEMO**, then **VERIFY**. The included deterministic MVP demonstrates two supported Python claims and one deliberately contradicted claim with an official Python documentation source.

## Important
The local verifier intentionally does **not** pretend unresolved claims are true or false. Unknown factual claims become `INSUFFICIENT_EVIDENCE`, and subjective/non-testable statements become `UNVERIFIABLE`.

For a production verifier, replace the deterministic logic in `app/api/verify/route.ts` with your LLM + live search/evidence pipeline while preserving the `VerificationResult` schema in `lib/types.ts`.
