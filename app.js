const state = {
  currentIndex: 0,
  selectedWordKey: "",
  isPlaying: false,
  currentWord: null,
  quiz: null,
  score: Number(localStorage.getItem("vk_score") || 0),
  savedWords: JSON.parse(localStorage.getItem("vk_words") || "[]")
};

const els = {
  sentenceAudio: document.getElementById("sentenceAudio"),
  wordAudio: document.getElementById("wordAudio"),
  sentenceLine: document.getElementById("sentenceLine"),
  translationLine: document.getElementById("translationLine"),
  sentencePronunciation: document.getElementById("sentencePronunciation"),
  progressLabel: document.getElementById("progressLabel"),
  audioStatus: document.getElementById("audioStatus"),
  karaokeProgress: document.getElementById("karaokeProgress"),
  sentenceList: document.getElementById("sentenceList"),
  prevButton: document.getElementById("prevButton"),
  nextButton: document.getElementById("nextButton"),
  repeatButton: document.getElementById("repeatButton"),
  playButton: document.getElementById("playButton"),
  translationToggle: document.getElementById("translationToggle"),
  autoPlayToggle: document.getElementById("autoPlayToggle"),
  wordSheet: document.getElementById("wordSheet"),
  wordBackdrop: document.getElementById("wordBackdrop"),
  closeWordSheet: document.getElementById("closeWordSheet"),
  wordTitle: document.getElementById("wordTitle"),
  wordMeaning: document.getElementById("wordMeaning"),
  wordPronunciation: document.getElementById("wordPronunciation"),
  wordAudioStatus: document.getElementById("wordAudioStatus"),
  replayWordButton: document.getElementById("replayWordButton"),
  saveWordButton: document.getElementById("saveWordButton"),
  scoreLabel: document.getElementById("scoreLabel"),
  quizType: document.getElementById("quizType"),
  quizQuestion: document.getElementById("quizQuestion"),
  quizHint: document.getElementById("quizHint"),
  answerGrid: document.getElementById("answerGrid"),
  quizFeedback: document.getElementById("quizFeedback"),
  playQuizAudio: document.getElementById("playQuizAudio"),
  newQuizButton: document.getElementById("newQuizButton"),
  vocabList: document.getElementById("vocabList"),
  vocabCount: document.getElementById("vocabCount"),
  clearVocabButton: document.getElementById("clearVocabButton"),
  themeButton: document.getElementById("themeButton")
};

function currentSentence() {
  return SENTENCES[state.currentIndex];
}

function safeKey(sentenceId, word) {
  return `${sentenceId}:${word.text.toLowerCase()}`;
}

function renderSentence() {
  const sentence = currentSentence();
  state.selectedWordKey = "";
  els.progressLabel.textContent = `${state.currentIndex + 1} / ${SENTENCES.length}`;
  els.sentencePronunciation.textContent = sentence.pronunciation;
  els.translationLine.textContent = sentence.korean;
  els.translationLine.hidden = !els.translationToggle.checked;
  els.sentenceAudio.src = sentence.audio;
  els.audioStatus.textContent = "음원 대기";
  els.karaokeProgress.style.width = "0%";

  els.sentenceLine.innerHTML = "";
  sentence.words.forEach((word) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "word";
    button.textContent = word.text;
    button.dataset.key = safeKey(sentence.id, word);
    button.addEventListener("click", () => openWord(word, sentence));
    els.sentenceLine.appendChild(button);
  });

  renderSentenceList();
}

function renderSentenceList() {
  els.sentenceList.innerHTML = "";
  SENTENCES.forEach((sentence, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `lesson-item${index === state.currentIndex ? " is-current" : ""}`;
    item.innerHTML = `
      <span>${String(sentence.id).padStart(2, "0")}</span>
      <strong>${sentence.vietnamese}</strong>
      <small>${sentence.korean}</small>
    `;
    item.addEventListener("click", () => {
      stopAudio();
      state.currentIndex = index;
      renderSentence();
    });
    els.sentenceList.appendChild(item);
  });
}

async function playAudio(audioEl, src, statusEl) {
  audioEl.src = src;
  audioEl.currentTime = 0;
  try {
    await audioEl.play();
    if (statusEl) statusEl.textContent = "재생 중";
    return true;
  } catch {
    if (statusEl) statusEl.textContent = "원어민 음원 필요";
    return false;
  }
}

function stopAudio() {
  els.sentenceAudio.pause();
  els.sentenceAudio.currentTime = 0;
  state.isPlaying = false;
  els.playButton.textContent = "재생";
  els.karaokeProgress.style.width = "0%";
}

async function playCurrentSentence() {
  const ok = await playAudio(els.sentenceAudio, currentSentence().audio, els.audioStatus);
  state.isPlaying = ok;
  els.playButton.textContent = ok ? "일시정지" : "재생";
}

function goToSentence(offset) {
  stopAudio();
  state.currentIndex = (state.currentIndex + offset + SENTENCES.length) % SENTENCES.length;
  renderSentence();
}

function openWord(word, sentence) {
  state.currentWord = { ...word, sentenceId: sentence.id, sentence: sentence.vietnamese };
  state.selectedWordKey = safeKey(sentence.id, word);
  document.querySelectorAll(".word").forEach((el) => {
    el.classList.toggle("is-selected", el.dataset.key === state.selectedWordKey);
  });
  els.wordTitle.textContent = word.text;
  els.wordMeaning.textContent = word.korean;
  els.wordPronunciation.textContent = word.pronunciation;
  els.wordAudioStatus.textContent = "원어민 음원 필요";
  els.wordSheet.classList.add("is-open");
  els.wordSheet.setAttribute("aria-hidden", "false");
}

function closeWordSheet() {
  els.wordSheet.classList.remove("is-open");
  els.wordSheet.setAttribute("aria-hidden", "true");
}

function saveCurrentWord() {
  if (!state.currentWord) return;
  const key = safeKey(state.currentWord.sentenceId, state.currentWord);
  if (!state.savedWords.some((item) => item.key === key)) {
    state.savedWords.unshift({ ...state.currentWord, key });
    localStorage.setItem("vk_words", JSON.stringify(state.savedWords));
    renderVocab();
  }
  els.saveWordButton.textContent = "저장됨";
  setTimeout(() => {
    els.saveWordButton.textContent = "단어장 저장";
  }, 900);
}

function renderVocab() {
  els.vocabCount.textContent = `${state.savedWords.length}개 저장됨`;
  els.vocabList.innerHTML = "";
  if (!state.savedWords.length) {
    els.vocabList.innerHTML = `<p class="empty">아직 저장한 단어가 없습니다.</p>`;
    return;
  }
  state.savedWords.forEach((word) => {
    const item = document.createElement("article");
    item.className = "vocab-item";
    item.innerHTML = `
      <div>
        <strong>${word.text}</strong>
        <span>${word.pronunciation}</span>
      </div>
      <p>${word.korean}</p>
      <small>${word.sentence}</small>
    `;
    els.vocabList.appendChild(item);
  });
}

function shuffled(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createQuiz() {
  const mode = Math.random() > 0.5 ? "meaning" : "listening";
  const answer = SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
  const options = shuffled([
    answer,
    ...shuffled(SENTENCES.filter((item) => item.id !== answer.id)).slice(0, 3)
  ]);

  state.quiz = { mode, answer, options, answered: false };
  els.quizType.textContent = mode === "meaning" ? "의미 퀴즈" : "듣기 퀴즈";
  els.quizQuestion.textContent = mode === "meaning" ? answer.vietnamese : "음원을 듣고 뜻을 고르세요";
  els.quizHint.textContent = mode === "meaning" ? "알맞은 한국어 뜻을 고르세요." : "재생 버튼으로 문장을 듣고 고르세요.";
  els.quizFeedback.textContent = "";
  els.answerGrid.innerHTML = "";

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = option.korean;
    button.addEventListener("click", () => answerQuiz(button, option));
    els.answerGrid.appendChild(button);
  });

  if (mode === "listening") {
    playAudio(els.sentenceAudio, answer.audio, els.audioStatus);
  }
}

function answerQuiz(button, selected) {
  if (!state.quiz || state.quiz.answered) return;
  state.quiz.answered = true;
  const isCorrect = selected.id === state.quiz.answer.id;
  button.classList.add(isCorrect ? "is-correct" : "is-wrong");
  if (isCorrect) {
    state.score += 10;
    els.quizFeedback.textContent = "정답입니다. 자연스럽게 입에 붙고 있어요.";
  } else {
    els.quizFeedback.textContent = `정답: ${state.quiz.answer.korean}`;
    [...els.answerGrid.children].forEach((child) => {
      if (child.textContent === state.quiz.answer.korean) child.classList.add("is-correct");
    });
  }
  localStorage.setItem("vk_score", String(state.score));
  updateScore();
}

function updateScore() {
  els.scoreLabel.textContent = state.score;
}

function bindEvents() {
  els.playButton.addEventListener("click", () => {
    if (state.isPlaying) {
      els.sentenceAudio.pause();
      state.isPlaying = false;
      els.playButton.textContent = "재생";
    } else {
      playCurrentSentence();
    }
  });
  els.repeatButton.addEventListener("click", playCurrentSentence);
  els.prevButton.addEventListener("click", () => goToSentence(-1));
  els.nextButton.addEventListener("click", () => goToSentence(1));
  els.translationToggle.addEventListener("change", () => {
    els.translationLine.hidden = !els.translationToggle.checked;
  });
  els.sentenceAudio.addEventListener("timeupdate", () => {
    const { currentTime, duration } = els.sentenceAudio;
    const progress = duration ? Math.min((currentTime / duration) * 100, 100) : 0;
    els.karaokeProgress.style.width = `${progress}%`;
  });
  els.sentenceAudio.addEventListener("ended", () => {
    state.isPlaying = false;
    els.playButton.textContent = "재생";
    els.audioStatus.textContent = "재생 완료";
    if (els.autoPlayToggle.checked) {
      setTimeout(() => {
        goToSentence(1);
        playCurrentSentence();
      }, 700);
    }
  });
  els.sentenceAudio.addEventListener("error", () => {
    state.isPlaying = false;
    els.playButton.textContent = "재생";
    els.audioStatus.textContent = "원어민 음원 필요";
  });
  els.wordAudio.addEventListener("error", () => {
    els.wordAudioStatus.textContent = "원어민 음원 필요";
  });
  els.replayWordButton.addEventListener("click", () => {
    if (state.currentWord) playAudio(els.wordAudio, state.currentWord.audio, els.wordAudioStatus);
  });
  els.saveWordButton.addEventListener("click", saveCurrentWord);
  els.closeWordSheet.addEventListener("click", closeWordSheet);
  els.wordBackdrop.addEventListener("click", closeWordSheet);
  els.newQuizButton.addEventListener("click", createQuiz);
  els.playQuizAudio.addEventListener("click", () => {
    if (state.quiz) playAudio(els.sentenceAudio, state.quiz.answer.audio, els.audioStatus);
  });
  els.clearVocabButton.addEventListener("click", () => {
    state.savedWords = [];
    localStorage.removeItem("vk_words");
    renderVocab();
  });
  els.themeButton.addEventListener("click", () => {
    document.body.classList.toggle("soft-mode");
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => item.classList.remove("is-active"));
      document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("is-active"));
      tab.classList.add("is-active");
      document.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add("is-active");
    });
  });
}

function init() {
  bindEvents();
  renderSentence();
  renderVocab();
  updateScore();
  createQuiz();
}

init();
