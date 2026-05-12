const locales = ["ja", "en", "vi", "id", "zh"];

const messages = {
  appTagline: {
    ja: "ひらがな・カタカナの練習",
    en: "Kana practice for working adults",
    vi: "Luyện kana cho người đi làm",
    id: "Latihan kana untuk pekerja dewasa",
    zh: "面向成年工作者的假名练习",
  },
  heroEyebrow: {
    ja: "10分から始める日本語",
    en: "Japanese practice in 3 minutes",
    vi: "Học tiếng Nhật từ 3 phút",
    id: "Belajar Jepang mulai 3 menit",
    zh: "从3分钟开始学日语",
  },
  heroTitle: {
    ja: "",
    en: "",
    vi: "",
    id: "",
    zh: "",
  },
  heroCopy: {
    ja: "ひらがな・カタカナを音声、ローマ字、なぞり書き、単語で練習します。間違えた問題は翌日に復習できます。",
    en: "Practice hiragana and katakana with audio, romaji, tracing, and practical words. Mistakes return the next day.",
    vi: "Luyện hiragana và katakana bằng âm thanh, romaji, viết theo mẫu và từ thực tế. Câu sai sẽ quay lại ngày hôm sau.",
    id: "Latih hiragana dan katakana dengan audio, romaji, menebalkan, dan kosakata praktis. Jawaban salah muncul lagi besok.",
    zh: "通过音频、罗马字、描写和实用单词练习平假名与片假名。答错的题目会在第二天复习。",
  },
  reviewToday: {
    ja: "今日の復習",
    en: "Today's review",
    vi: "Ôn tập hôm nay",
    id: "Ulasan hari ini",
    zh: "今天复习",
  },
  learned: {
    ja: "練習済み",
    en: "Practiced",
    vi: "Đã luyện",
    id: "Sudah dilatih",
    zh: "已练习",
  },
  accuracy: {
    ja: "正答率",
    en: "Accuracy",
    vi: "Tỷ lệ đúng",
    id: "Akurasi",
    zh: "正确率",
  },
  startReview: {
    ja: "復習を始める",
    en: "Start review",
    vi: "Bắt đầu ôn",
    id: "Mulai ulasan",
    zh: "开始复习",
  },
  practiceModes: {
    ja: "練習モード",
    en: "Practice modes",
    vi: "Chế độ luyện tập",
    id: "Mode latihan",
    zh: "练习模式",
  },
  audioMode: {
    ja: "音を聞いて選ぶ",
    en: "Listen and choose",
    vi: "Nghe và chọn",
    id: "Dengar dan pilih",
    zh: "听音选择",
  },
  audioDesc: {
    ja: "音声に合う仮名を選びます。",
    en: "Choose the kana that matches the audio.",
    vi: "Chọn kana khớp với âm thanh.",
    id: "Pilih kana yang cocok dengan audio.",
    zh: "选择与音频匹配的假名。",
  },
  romajiMode: {
    ja: "ローマ字から選ぶ",
    en: "Romaji to kana",
    vi: "Romaji sang kana",
    id: "Romaji ke kana",
    zh: "罗马字到假名",
  },
  romajiDesc: {
    ja: "ローマ字に合う仮名を選びます。",
    en: "Choose the kana that matches the romaji.",
    vi: "Chọn kana khớp với romaji.",
    id: "Pilih kana yang cocok dengan romaji.",
    zh: "选择与罗马字匹配的假名。",
  },
  writingMode: {
    ja: "なぞり書き",
    en: "Tracing practice",
    vi: "Luyện viết theo",
    id: "Latihan tracing",
    zh: "描写练习",
  },
  writingDesc: {
    ja: "薄い文字の上をなぞって書きます。",
    en: "Trace over the light gray kana.",
    vi: "Viết theo chữ kana màu xám nhạt.",
    id: "Tracing di atas kana abu-abu tipis.",
    zh: "沿着浅灰色假名描写。",
  },
  wordMode: {
    ja: "単語を聞いて選ぶ",
    en: "Word listening",
    vi: "Nghe từ và chọn",
    id: "Dengar kata dan pilih",
    zh: "听单词选择",
  },
  wordDesc: {
    ja: "促音・長音・拗音を含む実用単語を練習します。",
    en: "Practice practical words with small tsu, long vowels, and youon.",
    vi: "Luyện từ thực tế có âm ngắt, âm dài và âm ghép.",
    id: "Latih kosakata dengan sokuon, vokal panjang, dan youon.",
    zh: "练习包含促音、长音和拗音的实用单词。",
  },
  settings: {
    ja: "設定",
    en: "Settings",
    vi: "Cài đặt",
    id: "Pengaturan",
    zh: "设置",
  },
  script: {
    ja: "文字",
    en: "Script",
    vi: "Chữ",
    id: "Aksara",
    zh: "文字",
  },
  speechRate: {
    ja: "音声速度",
    en: "Speech rate",
    vi: "Tốc độ đọc",
    id: "Kecepatan suara",
    zh: "语音速度",
  },
  sessionLength: {
    ja: "問題数",
    en: "Questions",
    vi: "Số câu",
    id: "Jumlah soal",
    zh: "题数",
  },
  play: {
    ja: "再生",
    en: "Play",
    vi: "Phát",
    id: "Putar",
    zh: "播放",
  },
  next: {
    ja: "次へ",
    en: "Next",
    vi: "Tiếp",
    id: "Lanjut",
    zh: "下一题",
  },
  clear: {
    ja: "消す",
    en: "Clear",
    vi: "Xóa",
    id: "Hapus",
    zh: "清除",
  },
  check: {
    ja: "判定",
    en: "Check",
    vi: "Kiểm tra",
    id: "Periksa",
    zh: "检查",
  },
  correct: {
    ja: "正解です",
    en: "Correct",
    vi: "Đúng",
    id: "Benar",
    zh: "正确",
  },
  incorrect: {
    ja: "もう一度確認しましょう",
    en: "Let's review this again",
    vi: "Hãy ôn lại câu này",
    id: "Mari ulas lagi",
    zh: "再复习一下",
  },
  answerWas: {
    ja: "正解",
    en: "Answer",
    vi: "Đáp án",
    id: "Jawaban",
    zh: "答案",
  },
  traceHint: {
    ja: "薄いグレーの文字に重ねて、大きくゆっくり書いてください。",
    en: "Write slowly over the light gray kana.",
    vi: "Viết chậm lên chữ kana màu xám nhạt.",
    id: "Tulis pelan di atas kana abu-abu tipis.",
    zh: "请沿着浅灰色假名慢慢描写。",
  },
  great: {
    ja: "よくできました",
    en: "Great",
    vi: "Rất tốt",
    id: "Bagus sekali",
    zh: "很好",
  },
  good: {
    ja: "もう少しで完璧です",
    en: "Good. Almost there",
    vi: "Tốt. Gần hoàn hảo",
    id: "Bagus. Hampir benar",
    zh: "不错，快完成了",
  },
  tryAgain: {
    ja: "もう一度書いてみましょう",
    en: "Try again",
    vi: "Thử lại",
    id: "Coba lagi",
    zh: "再试一次",
  },
  dueReviewList: {
    ja: "復習予定",
    en: "Due reviews",
    vi: "Cần ôn",
    id: "Ulasan jatuh tempo",
    zh: "待复习",
  },
  noReview: {
    ja: "今日の復習はありません。",
    en: "No reviews due today.",
    vi: "Hôm nay không có bài ôn.",
    id: "Tidak ada ulasan hari ini.",
    zh: "今天没有复习。",
  },
};

const kana = [
  ["a", "あ", "ア"], ["i", "い", "イ"], ["u", "う", "ウ"], ["e", "え", "エ"], ["o", "お", "オ"],
  ["ka", "か", "カ"], ["ki", "き", "キ"], ["ku", "く", "ク"], ["ke", "け", "ケ"], ["ko", "こ", "コ"],
  ["sa", "さ", "サ"], ["shi", "し", "シ"], ["su", "す", "ス"], ["se", "せ", "セ"], ["so", "そ", "ソ"],
  ["ta", "た", "タ"], ["chi", "ち", "チ"], ["tsu", "つ", "ツ"], ["te", "て", "テ"], ["to", "と", "ト"],
  ["na", "な", "ナ"], ["ni", "に", "ニ"], ["nu", "ぬ", "ヌ"], ["ne", "ね", "ネ"], ["no", "の", "ノ"],
  ["ha", "は", "ハ"], ["hi", "ひ", "ヒ"], ["fu", "ふ", "フ"], ["he", "へ", "ヘ"], ["ho", "ほ", "ホ"],
  ["ma", "ま", "マ"], ["mi", "み", "ミ"], ["mu", "む", "ム"], ["me", "め", "メ"], ["mo", "も", "モ"],
  ["ya", "や", "ヤ"], ["yu", "ゆ", "ユ"], ["yo", "よ", "ヨ"],
  ["ra", "ら", "ラ"], ["ri", "り", "リ"], ["ru", "る", "ル"], ["re", "れ", "レ"], ["ro", "ろ", "ロ"],
  ["wa", "わ", "ワ"], ["wo", "を", "ヲ"], ["n", "ん", "ン"],
].flatMap(([romaji, hira, kata]) => ([
  { id: `hiragana_${romaji}`, script: "hiragana", kana: hira, romaji, speechText: hira, type: "gojuon" },
  { id: `katakana_${romaji}`, script: "katakana", kana: kata, romaji, speechText: kata, type: "gojuon" },
]));

const words = [
  word("kitte", "きって", "kitte", ["sokuon", "daily"], ["きて", "きって", "きいて", "きっで"], ["切手", "stamp", "tem", "perangko", "邮票"]),
  word("gakkou", "がっこう", "gakkou", ["sokuon", "daily"], ["がこう", "がっこう", "かっこう", "がっこ"], ["学校", "school", "trường học", "sekolah", "学校"]),
  word("byouin", "びょういん", "byouin", ["youon", "chouon", "daily"], ["びよういん", "びょういん", "びょいん", "びょうい"], ["病院", "hospital", "bệnh viện", "rumah sakit", "医院"]),
  word("ryouri", "りょうり", "ryouri", ["youon", "chouon", "daily"], ["りようり", "りょうり", "りょり", "りょうい"], ["料理", "cooking", "nấu ăn", "masakan", "料理"]),
  word("juusho", "じゅうしょ", "juusho", ["youon", "chouon", "daily"], ["じゆうしょ", "じゅうしょ", "じゅしょ", "じゅうしょう"], ["住所", "address", "địa chỉ", "alamat", "地址"]),
  word("densha", "でんしゃ", "densha", ["youon", "daily"], ["でんしや", "でんしゃ", "てんしゃ", "でしゃ"], ["電車", "train", "tàu điện", "kereta", "电车"]),
  word("kaisha", "かいしゃ", "kaisha", ["youon", "work"], ["かいしや", "かいしゃ", "がいしゃ", "かしゃ"], ["会社", "company", "công ty", "perusahaan", "公司"]),
  word("suupaa", "スーパー", "suupaa", ["chouon", "daily"], ["スパー", "スーパー", "スーパ", "スッパー"], ["スーパー", "supermarket", "siêu thị", "supermarket", "超市"]),
  word("takushii", "タクシー", "takushii", ["chouon", "daily"], ["タクシ", "タクシー", "タックシー", "タクシイ"], ["タクシー", "taxi", "taxi", "taksi", "出租车"]),
  word("kaado", "カード", "kaado", ["chouon", "daily"], ["カド", "カード", "カート", "カアド"], ["カード", "card", "thẻ", "kartu", "卡"]),
  word("shawaa", "シャワー", "shawaa", ["youon", "chouon", "daily"], ["シヤワー", "シャワー", "シャワ", "シャーワ"], ["シャワー", "shower", "vòi sen", "pancuran", "淋浴"]),
  word("apaato", "アパート", "apaato", ["chouon", "daily"], ["アパト", "アパート", "アッパート", "アパアト"], ["アパート", "apartment", "căn hộ", "apartemen", "公寓"]),
  word("beddo", "ベッド", "beddo", ["sokuon", "daily"], ["ベド", "ベッド", "ペッド", "ベットー"], ["ベッド", "bed", "giường", "tempat tidur", "床"]),
  word("chekku", "チェック", "chekku", ["youon", "sokuon", "work"], ["チエック", "チェック", "チェク", "チェッグ"], ["チェック", "check", "kiểm tra", "cek", "检查"]),
  word("kopii", "コピー", "kopii", ["chouon", "work"], ["コピ", "コピー", "コッピー", "コーピ"], ["コピー", "copy", "bản sao", "salinan", "复印"]),
  word("meeru", "メール", "meeru", ["chouon", "work"], ["メル", "メール", "メエル", "メッル"], ["メール", "email", "email", "email", "邮件"]),
  word("toire", "トイレ", "toire", ["daily"], ["トイレ", "トレイ", "ドイレ", "トイレー"], ["トイレ", "toilet", "nhà vệ sinh", "toilet", "厕所"]),
  word("kyuuryou", "きゅうりょう", "kyuuryou", ["youon", "chouon", "work"], ["きゆうりょう", "きゅうりょう", "きゅりょう", "きゅうりよう"], ["給料", "salary", "lương", "gaji", "工资"]),
  word("shukkin", "しゅっきん", "shukkin", ["youon", "sokuon", "work"], ["しゆっきん", "しゅっきん", "しゅきん", "しゅっぎん"], ["出勤", "going to work", "đi làm", "masuk kerja", "上班"]),
  word("zangyou", "ざんぎょう", "zangyou", ["youon", "chouon", "work"], ["ざんぎよう", "ざんぎょう", "さんぎょう", "ざんぎょ"], ["残業", "overtime", "tăng ca", "lembur", "加班"]),
];

function word(id, text, romaji, tags, options, meaningValues) {
  return {
    id,
    text,
    romaji,
    speechText: text,
    tags,
    options,
    meaning: {
      ja: meaningValues[0],
      en: meaningValues[1],
      vi: meaningValues[2],
      id: meaningValues[3],
      zh: meaningValues[4],
    },
  };
}

const state = {
  locale: localStorage.getItem("kana.locale") || "ja",
  script: localStorage.getItem("kana.script") || "hiragana",
  rate: Number(localStorage.getItem("kana.rate") || 0.85),
  length: Number(localStorage.getItem("kana.length") || 8),
  mode: "home",
  session: null,
  answer: null,
  tracePoints: [],
  progress: loadProgress(),
};

function t(key) {
  const entry = messages[key];
  return entry?.[state.locale] ?? entry?.en ?? entry?.ja ?? key;
}

function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function tomorrowKey() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return todayKey(date);
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("kana.progress") || "{}");
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem("kana.progress", JSON.stringify(state.progress));
}

function getProgress(itemId, mode, itemType) {
  const key = `${mode}:${itemId}`;
  if (!state.progress[key]) {
    state.progress[key] = {
      itemId,
      itemType,
      mode,
      correctCount: 0,
      wrongCount: 0,
      lastAnsweredAt: null,
      nextReviewAt: null,
      status: "new",
    };
  }
  return state.progress[key];
}

function recordAnswer(item, mode, itemType, correct) {
  const progress = getProgress(item.id, mode, itemType);
  progress.lastAnsweredAt = todayKey();
  if (correct) {
    progress.correctCount += 1;
    progress.status = "active";
    progress.nextReviewAt = null;
  } else {
    progress.wrongCount += 1;
    progress.status = "review";
    progress.nextReviewAt = tomorrowKey();
  }
  saveProgress();
}

function dueReviews() {
  const today = todayKey();
  return Object.values(state.progress).filter((item) => item.status === "review" && item.nextReviewAt <= today);
}

function sample(array, count) {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function kanaItems() {
  return kana.filter((item) => item.script === state.script);
}

function makeKanaQuestion(mode, sourceItem = null) {
  const items = kanaItems();
  const answer = sourceItem || items[Math.floor(Math.random() * items.length)];
  const options = sample(items.filter((item) => item.id !== answer.id), 3).concat(answer).sort(() => Math.random() - 0.5);
  return { type: "kana", mode, answer, options };
}

function makeWordQuestion(sourceItem = null) {
  const answer = sourceItem || words[Math.floor(Math.random() * words.length)];
  return { type: "word", mode: "word_listening", answer, options: answer.options };
}

function startSession(mode, reviewOnly = false) {
  const reviewItems = dueReviews();
  const questions = [];

  if (reviewOnly && reviewItems.length) {
    reviewItems.slice(0, state.length).forEach((review) => {
      const item = review.itemType === "word"
        ? words.find((w) => w.id === review.itemId)
        : kana.find((k) => k.id === review.itemId);
      if (!item) return;
      if (review.mode === "word_listening") questions.push(makeWordQuestion(item));
      else questions.push(makeKanaQuestion(review.mode, item));
    });
  }

  while (questions.length < state.length) {
    if (mode === "word_listening") questions.push(makeWordQuestion());
    else questions.push(makeKanaQuestion(mode));
  }

  state.mode = reviewOnly ? "review" : mode;
  state.session = { mode, questions, index: 0, correct: 0 };
  state.answer = null;
  state.tracePoints = [];
  render();
  setTimeout(() => {
    const activeMode = currentQuestion().mode;
    if (activeMode === "audio_to_kana" || activeMode === "word_listening") speak(currentQuestion().answer.speechText);
    if (activeMode === "writing") drawWriting();
  }, 80);
}

function currentQuestion() {
  return state.session.questions[state.session.index];
}

function chooseAnswer(value) {
  if (state.answer) return;
  const question = currentQuestion();
  const correctValue = question.type === "word" ? question.answer.text : question.answer.kana;
  const correct = value === correctValue;
  state.answer = { value, correct };
  if (correct) state.session.correct += 1;
  recordAnswer(question.answer, question.mode, question.type, correct);
  render();
}

function nextQuestion() {
  if (state.session.index + 1 >= state.session.questions.length) {
    state.mode = "home";
    state.session = null;
    state.answer = null;
    render();
    return;
  }
  state.session.index += 1;
  state.answer = null;
  state.tracePoints = [];
  render();
  setTimeout(() => {
    const activeMode = currentQuestion().mode;
    if (activeMode === "audio_to_kana" || activeMode === "word_listening") speak(currentQuestion().answer.speechText);
    if (activeMode === "writing") drawWriting();
  }, 80);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  utterance.voice = voices.find((voice) => voice.lang === "ja-JP") || voices.find((voice) => voice.lang.startsWith("ja")) || null;
  utterance.lang = "ja-JP";
  utterance.rate = state.rate;
  window.speechSynthesis.speak(utterance);
}

function stats() {
  const all = Object.values(state.progress);
  const correct = all.reduce((sum, item) => sum + item.correctCount, 0);
  const wrong = all.reduce((sum, item) => sum + item.wrongCount, 0);
  const practiced = new Set(all.filter((item) => item.correctCount || item.wrongCount).map((item) => item.itemId)).size;
  const accuracy = correct + wrong ? Math.round((correct / (correct + wrong)) * 100) : 0;
  return { practiced, accuracy, reviews: dueReviews().length };
}

function render() {
  document.documentElement.lang = state.locale;
  document.getElementById("app").innerHTML = `
    <main class="shell">
      ${renderTopbar()}
      ${state.session ? renderSession() : renderHome()}
    </main>
  `;
  bindEvents();
  if (state.session && currentQuestion().mode === "writing") setTimeout(drawWriting, 50);
}

function renderTopbar() {
  return `
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">あ</div>
        <div>
          <h1>Kana Coach</h1>
          <p>${t("appTagline")}</p>
        </div>
      </div>
      <select class="language-select" id="localeSelect" aria-label="Language">
        ${locales.map((locale) => `<option value="${locale}" ${locale === state.locale ? "selected" : ""}>${locale.toUpperCase()}</option>`).join("")}
      </select>
    </header>
  `;
}

function renderHome() {
  const s = stats();
  return `
    <section class="hero">
      <div class="overview">
        <p class="eyebrow">${t("heroEyebrow")}</p>
        ${t("heroTitle") ? `<h2>${t("heroTitle")}</h2>` : ""}
        <p class="overview-copy">${t("heroCopy")}</p>
        <div class="quick-stats">
          <div class="stat"><strong>${s.reviews}</strong><span>${t("reviewToday")}</span></div>
          <div class="stat"><strong>${s.practiced}</strong><span>${t("learned")}</span></div>
          <div class="stat"><strong>${s.accuracy}%</strong><span>${t("accuracy")}</span></div>
        </div>
        <div class="controls">
          <button class="primary" id="startReview" ${s.reviews ? "" : "disabled"}>${t("startReview")}</button>
        </div>
      </div>
      <div class="practice-panel">
        <h3>${t("practiceModes")}</h3>
        <div class="mode-grid">
          ${modeButton("audio_to_kana", "assets/onpu.png", t("audioMode"), t("audioDesc"))}
          ${modeButton("romaji_to_kana", "assets/r.png", t("romajiMode"), t("romajiDesc"))}
          ${modeButton("writing", "assets/pencil.png", t("writingMode"), t("writingDesc"))}
          ${modeButton("word_listening", "assets/word.png", t("wordMode"), t("wordDesc"))}
        </div>
      </div>
    </section>
    <section class="main-grid">
      ${renderSettings()}
      ${renderReviewList()}
    </section>
  `;
}

function modeButton(mode, iconSrc, title, desc) {
  return `
    <button class="mode-button" data-mode="${mode}">
      <span class="mode-icon"><img src="${iconSrc}" alt="" aria-hidden="true" /></span>
      <span><strong>${title}</strong><span>${desc}</span></span>
    </button>
  `;
}

function renderSettings() {
  return `
    <aside class="settings-panel">
      <h3>${t("settings")}</h3>
      <div class="settings-list">
        <div class="field">
          <label for="scriptSelect">${t("script")}</label>
          <select id="scriptSelect">
            <option value="hiragana" ${state.script === "hiragana" ? "selected" : ""}>ひらがな</option>
            <option value="katakana" ${state.script === "katakana" ? "selected" : ""}>カタカナ</option>
          </select>
        </div>
        <div class="field">
          <label for="rateInput">${t("speechRate")}: ${state.rate.toFixed(2)}</label>
          <input id="rateInput" type="range" min="0.6" max="1.1" step="0.05" value="${state.rate}" />
        </div>
        <div class="field">
          <label for="lengthSelect">${t("sessionLength")}</label>
          <select id="lengthSelect">
            ${[5, 8, 10, 15].map((n) => `<option value="${n}" ${n === state.length ? "selected" : ""}>${n}</option>`).join("")}
          </select>
        </div>
      </div>
    </aside>
  `;
}

function renderReviewList() {
  const due = dueReviews();
  return `
    <aside class="settings-panel">
      <h3>${t("dueReviewList")}</h3>
      ${due.length ? `<div class="review-list">${due.slice(0, 8).map(renderReviewChip).join("")}</div>` : `<p class="small-note">${t("noReview")}</p>`}
    </aside>
  `;
}

function renderReviewChip(item) {
  const source = item.itemType === "word" ? words.find((w) => w.id === item.itemId) : kana.find((k) => k.id === item.itemId);
  const label = source?.text || source?.kana || item.itemId;
  return `<div class="review-chip"><span>${label}</span><span>${item.mode.replaceAll("_", " ")}</span></div>`;
}

function renderSession() {
  const activeMode = currentQuestion().mode;
  if (activeMode === "writing") return renderWritingSession();
  const question = currentQuestion();
  const total = state.session.questions.length;
  const index = state.session.index + 1;
  const title = activeMode === "audio_to_kana" ? t("audioMode") : activeMode === "romaji_to_kana" ? t("romajiMode") : t("wordMode");
  const promptMain = activeMode === "romaji_to_kana" ? question.answer.romaji : activeMode === "word_listening" ? "♪" : "♪";
  const promptSub = activeMode === "word_listening" ? question.answer.meaning[state.locale] || question.answer.meaning.en : "";
  return `
    <section class="session">
      <div class="session-head">
        <div>
          <h2 class="session-title">${title}</h2>
          <div class="session-meta">${index} / ${total}</div>
        </div>
        <button class="secondary" id="homeButton">Home</button>
      </div>
      <div class="prompt">
        <div>
          <div class="prompt-main">${promptMain}</div>
          <div class="prompt-sub">${promptSub}</div>
        </div>
      </div>
      <div class="controls">
        ${activeMode === "romaji_to_kana" ? "" : `<button class="primary" id="playButton">${t("play")}</button>`}
      </div>
      <div class="choice-grid">
        ${question.options.map((option) => renderChoice(question, option)).join("")}
      </div>
      <div class="feedback">${renderFeedback(question)}</div>
      <div class="controls">
        <button class="primary" id="nextButton" ${state.answer ? "" : "disabled"}>${t("next")}</button>
      </div>
    </section>
  `;
}

function renderChoice(question, option) {
  const value = typeof option === "string" ? option : option.kana;
  const correctValue = question.type === "word" ? question.answer.text : question.answer.kana;
  let className = "choice";
  if (state.answer && value === correctValue) className += " correct";
  if (state.answer && value === state.answer.value && value !== correctValue) className += " wrong";
  return `<button class="${className}" data-choice="${value}">${value}</button>`;
}

function renderFeedback(question) {
  if (!state.answer) return "";
  const correctValue = question.type === "word" ? question.answer.text : question.answer.kana;
  const status = state.answer.correct ? t("correct") : t("incorrect");
  return `<strong>${status}</strong> · ${t("answerWas")}: ${correctValue}`;
}

function renderWritingSession() {
  const question = currentQuestion();
  const total = state.session.questions.length;
  const index = state.session.index + 1;
  return `
    <section class="session">
      <div class="session-head">
        <div>
          <h2 class="session-title">${t("writingMode")}</h2>
          <div class="session-meta">${index} / ${total}</div>
        </div>
        <button class="secondary" id="homeButton">Home</button>
      </div>
      <div class="trace-panel trace-panel-wide">
        <canvas class="trace-canvas" id="traceCanvas" width="720" height="560"></canvas>
        <p class="small-note">${t("traceHint")}</p>
        <div class="controls">
          <button class="secondary" id="clearTrace">${t("clear")}</button>
          <button class="primary" id="checkTrace">${t("check")}</button>
          <button class="secondary" id="playButton">${t("play")}</button>
        </div>
        <div class="feedback">${state.answer ? `<strong>${state.answer.label}</strong> · ${state.answer.score}%` : ""}</div>
        <div class="controls">
          <button class="primary" id="nextButton" ${state.answer ? "" : "disabled"}>${t("next")}</button>
        </div>
      </div>
    </section>
  `;
}

function bindEvents() {
  const localeSelect = document.getElementById("localeSelect");
  if (localeSelect) {
    localeSelect.addEventListener("change", (event) => {
      state.locale = event.target.value;
      localStorage.setItem("kana.locale", state.locale);
      render();
    });
  }

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => startSession(button.dataset.mode));
  });

  document.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => chooseAnswer(button.dataset.choice));
  });

  const scriptSelect = document.getElementById("scriptSelect");
  if (scriptSelect) scriptSelect.addEventListener("change", (event) => {
    state.script = event.target.value;
    localStorage.setItem("kana.script", state.script);
  });

  const rateInput = document.getElementById("rateInput");
  if (rateInput) rateInput.addEventListener("input", (event) => {
    state.rate = Number(event.target.value);
    localStorage.setItem("kana.rate", String(state.rate));
    render();
  });

  const lengthSelect = document.getElementById("lengthSelect");
  if (lengthSelect) lengthSelect.addEventListener("change", (event) => {
    state.length = Number(event.target.value);
    localStorage.setItem("kana.length", String(state.length));
  });

  const startReview = document.getElementById("startReview");
  if (startReview) startReview.addEventListener("click", () => startSession("audio_to_kana", true));

  const playButton = document.getElementById("playButton");
  if (playButton && state.session) playButton.addEventListener("click", () => speak(currentQuestion().answer.speechText));

  const nextButton = document.getElementById("nextButton");
  if (nextButton) nextButton.addEventListener("click", nextQuestion);

  const homeButton = document.getElementById("homeButton");
  if (homeButton) homeButton.addEventListener("click", () => {
    state.mode = "home";
    state.session = null;
    state.answer = null;
    render();
  });

  const clearTrace = document.getElementById("clearTrace");
  if (clearTrace) clearTrace.addEventListener("click", () => {
    state.tracePoints = [];
    state.answer = null;
    drawWriting();
  });

  const checkTrace = document.getElementById("checkTrace");
  if (checkTrace) checkTrace.addEventListener("click", checkTraceScore);
}

function drawWriting() {
  const question = currentQuestion();
  const traceCanvas = document.getElementById("traceCanvas");
  if (!traceCanvas) return;

  const tctx = traceCanvas.getContext("2d");
  tctx.clearRect(0, 0, traceCanvas.width, traceCanvas.height);
  tctx.fillStyle = "#f7f8fa";
  tctx.fillRect(0, 0, traceCanvas.width, traceCanvas.height);
  drawGrid(tctx, traceCanvas.width, traceCanvas.height);
  drawGuideKana(tctx, question.answer.kana, "rgba(22,32,42,0.14)");
  drawUserTrace(tctx);
  bindTraceCanvas(traceCanvas);
}

function drawGuideKana(ctx, kanaText, color) {
  const size = Math.min(ctx.canvas.width * 0.58, ctx.canvas.height * 0.78);
  ctx.fillStyle = color;
  ctx.font = `${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(kanaText, ctx.canvas.width / 2, ctx.canvas.height / 2);
}

function drawGrid(ctx, width, height) {
  ctx.strokeStyle = "rgba(102,112,133,0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2, 20);
  ctx.lineTo(width / 2, height - 20);
  ctx.moveTo(20, height / 2);
  ctx.lineTo(width - 20, height / 2);
  ctx.stroke();
}

function bindTraceCanvas(canvas) {
  if (canvas.dataset.bound) return;
  canvas.dataset.bound = "true";
  let drawing = false;
  const addPoint = (event) => {
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches?.[0];
    const x = ((touch?.clientX ?? event.clientX) - rect.left) / rect.width;
    const y = ((touch?.clientY ?? event.clientY) - rect.top) / rect.height;
    state.tracePoints.push([x, y]);
    drawWriting();
  };
  canvas.addEventListener("pointerdown", (event) => {
    drawing = true;
    state.tracePoints.push(null);
    addPoint(event);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!drawing) return;
    addPoint(event);
  });
  window.addEventListener("pointerup", () => {
    drawing = false;
  });
}

function drawUserTrace(ctx) {
  ctx.strokeStyle = "#16805d";
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  let open = false;
  state.tracePoints.forEach((point) => {
    if (!point) {
      open = false;
      return;
    }
    const x = point[0] * ctx.canvas.width;
    const y = point[1] * ctx.canvas.height;
    if (!open) {
      ctx.moveTo(x, y);
      open = true;
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();
}

function checkTraceScore() {
  if (state.answer) return;
  const question = currentQuestion();
  const traceCanvas = document.getElementById("traceCanvas");
  const userPoints = state.tracePoints.filter(Boolean);
  const score = scoreTraceOverlap(traceCanvas, question.answer.kana, state.tracePoints, userPoints.length);
  const correct = score >= 55;
  const label = score >= 80 ? t("great") : score >= 55 ? t("good") : t("tryAgain");
  state.answer = { score, label, correct };
  if (correct) state.session.correct += 1;
  recordAnswer(question.answer, question.mode, question.type, correct);
  render();
}

function scoreTraceOverlap(canvas, kanaText, tracePoints, drawnPointCount) {
  if (!canvas || drawnPointCount < 8) return 0;

  const width = canvas.width;
  const height = canvas.height;
  const guideMask = makeGuideMask(width, height, kanaText, 0);
  const guideToleranceMask = makeGuideMask(width, height, kanaText, 16);
  const userThinMask = makeUserMask(width, height, tracePoints, 18);
  const userWideMask = makeUserMask(width, height, tracePoints, 46);
  const guide = guideMask.getContext("2d").getImageData(0, 0, width, height).data;
  const guideTolerance = guideToleranceMask.getContext("2d").getImageData(0, 0, width, height).data;
  const userThin = userThinMask.getContext("2d").getImageData(0, 0, width, height).data;
  const userWide = userWideMask.getContext("2d").getImageData(0, 0, width, height).data;
  let guideCount = 0;
  let coveredGuide = 0;
  let userCount = 0;
  let userOnGuide = 0;
  const step = 4;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = ((y * width + x) * 4) + 3;
      const isGuide = guide[alpha] > 10;
      const isUser = userThin[alpha] > 10;
      if (isGuide) {
        guideCount += 1;
        if (userWide[alpha] > 10) coveredGuide += 1;
      }
      if (isUser) {
        userCount += 1;
        if (guideTolerance[alpha] > 10) userOnGuide += 1;
      }
    }
  }

  const coverage = guideCount ? coveredGuide / guideCount : 0;
  const precision = userCount ? userOnGuide / userCount : 0;
  const effort = Math.min(1, userCount / Math.max(1, guideCount * 0.16));
  return Math.round((coverage * 0.45 + precision * 0.45 + effort * 0.1) * 100);
}

function makeGuideMask(width, height, kanaText, tolerance) {
  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext("2d");
  ctx.fillStyle = "black";
  if (tolerance > 0) {
    for (let y = -tolerance; y <= tolerance; y += 8) {
      for (let x = -tolerance; x <= tolerance; x += 8) {
        if (Math.hypot(x, y) <= tolerance) drawGuideKanaAt(ctx, kanaText, x, y);
      }
    }
  }
  drawGuideKanaAt(ctx, kanaText, 0, 0);
  return mask;
}

function drawGuideKanaAt(ctx, kanaText, offsetX, offsetY) {
  const size = Math.min(ctx.canvas.width * 0.58, ctx.canvas.height * 0.78);
  ctx.font = `${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(kanaText, ctx.canvas.width / 2 + offsetX, ctx.canvas.height / 2 + offsetY);
}

function makeUserMask(width, height, points, lineWidth) {
  const mask = document.createElement("canvas");
  mask.width = width;
  mask.height = height;
  const ctx = mask.getContext("2d");
  ctx.strokeStyle = "black";
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  let open = false;
  points.forEach((point) => {
    if (!point) {
      open = false;
      return;
    }
    const x = point[0] * width;
    const y = point[1] * height;
    if (!open) {
      ctx.moveTo(x, y);
      open = true;
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();
  return mask;
}

render();
