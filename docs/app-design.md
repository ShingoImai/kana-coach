# Kana Learning Web App Design

## 1. Product Goal

This web app helps adult foreign workers in Japan learn hiragana and katakana through short, practical exercises.

The app focuses on:

- Listening and recognizing kana
- Matching romaji to kana
- Practicing kana shapes through tracing
- Listening to practical words, including youon, chouon, and sokuon
- Reviewing mistakes one day later
- Supporting multilingual UI from the first version

The first version should feel practical, calm, and easy to use on a smartphone. It should avoid a childlike tone and instead support busy adult learners who may study during breaks, commuting, or after work.

## 2. Target Users

Primary users:

- Adult Japanese learners
- Foreign workers who are coming to Japan or already living in Japan
- Learners who need practical reading and listening skills for daily life and work

Important design assumptions:

- Many users will study on a mobile phone.
- Sessions should be short, around 3 to 5 minutes.
- UI text should be simple and available in multiple languages.
- Feedback should be encouraging but not childish.
- The app should work without login in the MVP.

## 3. Recommended MVP Scope

The MVP includes:

- Hiragana gojuon
- Katakana gojuon
- Audio-to-kana quiz
- Romaji-to-kana quiz
- Light gray kana tracing practice with simple scoring
- Mistake review after one day
- Local browser storage
- Mobile-first responsive UI
- Multilingual UI foundation
- Initial UI languages:
  - Japanese
  - English
  - Vietnamese
  - Indonesian
  - Chinese
- Initial practical word set:
  - 20 to 30 words
  - Includes basic examples of youon, chouon, and sokuon

Not included in the MVP:

- Account login
- Cross-device sync
- Teacher/admin dashboard
- Full handwriting AI recognition
- Push notifications
- Advanced spaced repetition

These can be added after the MVP is stable.

## 4. Core Practice Modes

### 4.1 Audio to Kana

The learner hears a kana sound and chooses the matching kana.

Example:

- Audio: "ka"
- Options: "か", "さ", "た", "な"
- Correct answer: "か"

Supported in MVP:

- Hiragana gojuon
- Katakana gojuon

Later expansion:

- Dakuten
- Handakuten
- Youon

### 4.2 Romaji to Kana

The learner sees romaji and chooses the matching kana.

Example:

- Prompt: "shi"
- Options: "し", "ち", "ひ", "き"
- Correct answer: "し"

This mode helps learners connect kana to romaji input and dictionary lookup.

### 4.3 Tracing Practice

The learner traces over a large light gray kana on a canvas.

MVP scoring checks:

- Approximate path coverage
- Large deviations from the guide path

Feedback levels:

- Great
- Good
- Try again

The MVP should use forgiving scoring. The goal is to support practice, not reject imperfect handwriting too aggressively.

### 4.4 Word Listening

The learner hears a word and chooses the correct written form.

This mode introduces:

- Youon, such as きゃ, しゅ, ちょ
- Chouon, such as おばあさん, スーパー, タクシー
- Sokuon, such as きって, がっこう, ベッド

Example:

- Audio: "きって"
- Options: "きて", "きって", "きいて", "きっで"
- Correct answer: "きって"

The first word set should focus on daily life and work-related vocabulary.

## 5. Review System

When the learner answers incorrectly, that item is scheduled for review one day later.

Basic MVP rule:

```ts
if (answer === "incorrect") {
  progress.status = "review";
  progress.nextReviewAt = tomorrow();
}
```

When the learner opens the app, the home screen shows due reviews first.

Example:

```text
Today's Review: 8
```

If the learner answers a review item correctly:

```ts
progress.status = "active";
progress.nextReviewAt = null;
```

If the learner answers a review item incorrectly:

```ts
progress.status = "review";
progress.nextReviewAt = tomorrow();
```

Future expansion:

- 1 day after mistake
- 3 days after correct review
- 7 days after another correct review
- Reset to 1 day after another mistake

## 6. Screen Design

### 6.1 Home

Main elements:

- Today's review count
- Start review button
- Hiragana practice
- Katakana practice
- Writing practice
- Word listening
- Progress summary
- Language switcher

The home screen should prioritize today's review when due items exist.

### 6.2 Practice Selection

Filters:

- Hiragana
- Katakana
- Audio to kana
- Romaji to kana
- Writing
- Word listening
- Review only

The MVP can keep this simple with large mobile-friendly buttons.

### 6.3 Quiz Screen

Common elements:

- Progress indicator
- Prompt area
- Audio replay button when applicable
- Four answer choices
- Feedback after answer
- Next button

Feedback should show:

- Correct or incorrect
- Correct answer
- Optional short hint

### 6.4 Writing Screen

Elements:

- Target kana
- Tracing canvas
- Clear button
- Check button
- Feedback
- Next button

The layout should keep the writing area large enough for mobile use.

### 6.5 Progress Screen

Elements:

- Completed items
- Review items
- Accuracy by mode
- Weak kana
- Learning streak, optional in MVP

### 6.6 Settings

Elements:

- UI language
- Speech rate
- Practice length
- Script preference
- Reset local progress

## 7. Data Model

### 7.1 Kana Item

```ts
type KanaItem = {
  id: string;
  script: "hiragana" | "katakana";
  kana: string;
  romaji: string;
  speechText: string;
  group: string;
  type: "gojuon" | "dakuten" | "handakuten" | "youon";
  strokeData: StrokeData;
};
```

Example:

```ts
{
  id: "hiragana_ka",
  script: "hiragana",
  kana: "か",
  romaji: "ka",
  speechText: "か",
  group: "k",
  type: "gojuon",
  strokeData: []
}
```

### 7.2 Word Item

```ts
type WordItem = {
  id: string;
  text: string;
  romaji: string;
  speechText: string;
  tags: Array<"youon" | "chouon" | "sokuon" | "daily" | "work">;
  meaning: Record<Locale, string>;
  options: string[];
};
```

Example:

```ts
{
  id: "kitte",
  text: "きって",
  romaji: "kitte",
  speechText: "きって",
  tags: ["sokuon", "daily"],
  meaning: {
    ja: "切手",
    en: "stamp",
    vi: "tem",
    id: "perangko",
    zh: "邮票"
  },
  options: ["きて", "きって", "きいて", "きっで"]
}
```

### 7.3 User Progress

```ts
type UserProgress = {
  itemId: string;
  itemType: "kana" | "word";
  mode: "audio_to_kana" | "romaji_to_kana" | "writing" | "word_listening";
  correctCount: number;
  wrongCount: number;
  lastAnsweredAt: string;
  nextReviewAt: string | null;
  status: "new" | "active" | "review" | "mastered";
};
```

### 7.4 Locale

```ts
type Locale = "ja" | "en" | "vi" | "id" | "zh";
```

## 8. Multilingual UI

All UI strings should be stored as translation keys.

Example:

```ts
const messages = {
  "home.reviewToday": {
    ja: "今日の復習",
    en: "Today's Review",
    vi: "Ôn tập hôm nay",
    id: "Ulasan hari ini",
    zh: "今天的复习"
  }
};
```

MVP languages:

- Japanese: `ja`
- English: `en`
- Vietnamese: `vi`
- Indonesian: `id`
- Chinese: `zh`

Fallback rule:

```ts
message[currentLocale] ?? message.en ?? message.ja
```

## 9. Speech Synthesis

The MVP uses browser speech synthesis.

Implementation direction:

- Use `window.speechSynthesis`
- Use Japanese voice when available
- Set `lang` to `ja-JP`
- Allow speech rate adjustment

Example:

```ts
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = "ja-JP";
utterance.rate = 0.85;
speechSynthesis.speak(utterance);
```

Known limitation:

- Browser voices differ by OS and device.
- Some voices may pronounce isolated kana unnaturally.

Mitigation:

- Prefer Japanese voices when available.
- Use replay button.
- Add recorded audio later if quality becomes a problem.

## 10. Tracing Score Design

The writing mode should use guide stroke data. Each stroke stores normalized points from 0 to 1.

```ts
type Point = {
  x: number;
  y: number;
};

type StrokeData = {
  strokes: Point[][];
};
```

Scoring categories:

- Stroke count: 30%
- Start and end position: 20%
- Direction: 20%
- Path coverage: 20%
- Overall bounds: 10%

Suggested result thresholds:

```ts
if (score >= 80) return "great";
if (score >= 60) return "good";
return "try_again";
```

The MVP can gradually improve stroke data quality over time.

## 11. Initial Word Set Direction

The first 20 to 30 words should include everyday and work-adjacent vocabulary.

Suggested examples:

- きって
- がっこう
- びょういん
- りょうり
- じゅうしょ
- でんしゃ
- かいしゃ
- スーパー
- タクシー
- カード
- シャワー
- アパート
- ベッド
- チェック
- コピー
- メール
- トイレ
- きゅうりょう
- しゅっきん
- ざんぎょう

These should be reviewed by a native speaker or Japanese teacher before release.

## 12. Suggested Technical Stack

Recommended MVP stack:

- Next.js
- React
- TypeScript
- CSS Modules or Tailwind CSS
- Browser SpeechSynthesis API
- Canvas API for tracing
- IndexedDB for local progress

IndexedDB is preferred over localStorage because progress data can grow and structured records are easier to manage.

Possible helper libraries:

- `idb` for IndexedDB access
- `next-intl` or a small custom i18n layer
- `lucide-react` for icons

## 13. Development Phases

### Phase 1: Foundation

- Create Next.js app
- Add mobile-first layout
- Add i18n foundation
- Add kana data
- Add local progress storage

### Phase 2: Quiz Modes

- Audio-to-kana mode
- Romaji-to-kana mode
- Result feedback
- Review scheduling

### Phase 3: Writing Mode

- Light gray tracing guide
- Tracing canvas
- Simple scoring
- Writing result feedback

### Phase 4: Word Listening

- Initial word data
- TTS playback
- Multiple-choice word quiz
- Tags for youon, chouon, and sokuon

### Phase 5: Polish

- Progress screen
- Settings screen
- Speech rate control
- Accessibility checks
- Mobile browser verification

## 14. Success Criteria

The MVP is successful if:

- A learner can complete a 3 to 5 minute practice session on mobile.
- Hiragana and katakana gojuon can be practiced by sound and romaji.
- The learner can trace kana and receive simple feedback.
- Mistakes reappear as review items the next day.
- The UI can switch between Japanese, English, Vietnamese, Indonesian, and Chinese.
- Progress is preserved in the same browser.
