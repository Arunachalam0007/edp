# Pesalaam

A spoken English web app for Tamil speakers, in Tamil and English. Everything is open: no payments, plans, ads or locked lessons. The name, tutor, design and lessons are original to this project.

## What is in it

- Four levels, from First words to Advanced. Take the level check or choose one; nothing is locked
- 20 lessons: notice a pattern, build sentences, answer questions, speak freely
- Review of missed lines after 1, 3, 7, 16 and 35 days
- 10 role-plays, 7 sound sets, 72 words and phrases, including advanced ones
- An AI tutor for free talk, doubts, live role-plays, speaking feedback and writing help
- Streaks, badges, a weekly report and a printable certificate for each level

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Chrome, Edge and Safari can listen to speech. In other browsers, type the answers.

## Switch on the AI tutor (optional)

Everything except the AI tutor and writing help works without this. Copy `.env.example` to `.env.local` and fill in one key, then restart:

- `GROQ_API_KEY`: tutor, writing help, and voice recognition that accepts Tamil mixed with English. Models: `openai/gpt-oss-120b` and `whisper-large-v3`.
- `ANTHROPIC_API_KEY`: tutor and writing help with Claude Opus 5.6, which needs 30-day data retention. On your own machine you can use `ant auth login` and `ANTHROPIC_PROFILE=default` instead (ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart).

`.env.local` is ignored by git. Never commit a key. What learners write, and with Groq what they say, is sent to that provider and counts against that account.

Learners don't sign in, so on your own computer start with `npm run start -- -H 127.0.0.1` to keep others on the network from using your key. Before you share a public link, set a spending limit on the key and a rate limit at your host. The built-in limits cover one server process only.

## Good to know

- Progress is stored in the learner's browser. Clearing browser data erases it, and it does not move between devices.
- Microphone audio goes to Groq when its key is set. Otherwise the browser may send it to its own speech service.
- Sound practice shows which words speech recognition understood. It does not measure pronunciation exactly.
- The Tamil text should be read by a native speaker before a public launch.

## Check it

```bash
npm test
npm run typecheck
npm run build
```
