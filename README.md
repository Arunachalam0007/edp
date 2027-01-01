# Pesalaam

A spoken English web app for Tamil speakers, in Tamil and English. Everything is open: no payments, plans, ads or locked lessons. The name, tutor, design and lessons are original to this project.

## What is in it

- A level check, then 12 lessons: notice a pattern, build sentences, answer questions, speak freely
- Review of missed lines after 1, 3, 7, 16 and 35 days
- 6 role-plays, 6 sound sets, 48 words
- An AI tutor for free talk, doubts, live role-plays, speaking feedback and writing help
- Streaks, badges, a weekly report and a printable certificate

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Chrome, Edge and Safari can listen to speech. In other browsers, type the answers.

## Switch on the AI tutor (optional)

Everything except the AI tutor and writing help works without this.

For your own machine: `ant auth login` and start with `ANTHROPIC_PROFILE=default npm run dev` (ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart), or copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`. On a host, set `ANTHROPIC_API_KEY` as a secret.

Tutor messages are sent to Anthropic and billed to that account. The default model, Claude Opus 5.6, needs 30-day data retention; set `TUTOR_MODEL` to use another. Learners don't sign in, so before you share a public link, set a spending limit on the key and a rate limit at your host. The built-in limit of 20 messages a minute per address covers one server process only.

## Good to know

- Progress is stored in the learner's browser. Clearing browser data erases it, and it does not move between devices.
- The browser may send microphone audio to its own speech service.
- Sound practice shows which words speech recognition understood. It does not measure pronunciation exactly.
- The Tamil text should be read by a native speaker before a public launch.

## Check it

```bash
npm test
npm run typecheck
npm run build
```
