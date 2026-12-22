# English Daily

A small web app for studying English a little every day, for Vietnamese speakers. The vocabulary covers office English (TOEIC), data and technology, job interviews and everyday topics (IELTS). Plain HTML, CSS and JavaScript: no build step, no account, no server.

**Live:** https://minhkoytech.github.io/English_Daily/

## Run it

Use the live site, or open `index.html` in Edge or Chrome. Both have good English voices, and both can score your speech.

Progress is stored in the browser (localStorage), per address. The file on disk and a hosted copy keep separate progress; move between them with the backup buttons in Settings.

## A day

1. **Review**: words that are due. New words are recognised; from a 3-day interval on, you type them from the meaning.
2. **New words**: 8 a day by default, each with audio, an example and two exercises.
3. **Grammar or reading**: one short lesson, taking turns.
4. **Dictation**: 5 sentences built from words you are studying.
5. **Speaking**: 3 sentences to repeat, then one interview question.

A day counts toward the streak once 1 and 2 are done.

## Content

300 words, 16 grammar lessons, 10 reading passages, 14 interview questions, 31 proverbs. Edit them in `data/`; the format is described at the top of each file. Words can also be added inside the app.

## Code

| File | What it does |
| --- | --- |
| `core.js` | Dates, spaced repetition (simplified SM-2), answer checking, daily plan. No DOM. |
| `app.js` | Screens, exercises, speech, saving |
| `data/` | Words and lessons |
| `test/` | `node --test` checks the logic and the content |
