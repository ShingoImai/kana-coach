# Kana Coach

A mobile-first web app for adult Japanese learners who want to practice hiragana and katakana for daily life and work.

## Features

- Audio-to-kana quiz
- Romaji-to-kana quiz
- Light gray kana tracing practice
- Practical word listening quiz
- Mistakes return as review items the next day
- Multilingual UI:
  - Japanese
  - English
  - Vietnamese
  - Indonesian
  - Chinese
- Browser speech synthesis
- Local browser progress storage

## How to Open

Open `index.html` in a browser.

No build step or dependency installation is required.

## Files

- `index.html`: app entry point
- `styles.css`: responsive UI styles
- `app.js`: app data, state, quiz logic, speech synthesis, review scheduling, and tracing
- `docs/app-design.md`: product and technical design

## MVP Notes

The first version uses forgiving tracing feedback instead of strict handwriting recognition. Learners trace directly over a large light gray kana guide.

Browser speech quality depends on the user's device and installed Japanese voices. Recorded audio can be added later if higher quality is needed.
