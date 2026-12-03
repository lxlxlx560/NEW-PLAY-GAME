(function () {
  "use strict";

  const MIN_NUM = 1;
  const MAX_NUM = 100;

  const MESSAGES = {
    ready: "숫자를 입력하고 확인을 누르세요 / 请输入数字并点击确认",
    tooHigh: "높음! 다시 시도하세요 / 太高！请再试一次",
    tooLow: "낮음! 다시 시도하세요 / 太低！请再试一次",
    invalid: "유효하지 않은 숫자입니다 / 无效数字",
    emptyHistory: "아직 기록이 없습니다 / 暂无尝试记录",
    formatWin: function (count) {
      return `정답입니다! 시도 횟수: ${count} / 回答正确！尝试次数：${count}`;
    },
  };

  const formEl = document.getElementById("guess-form");
  const inputEl = document.getElementById("guess-input");
  const submitBtn = document.getElementById("submit-btn");
  const resetBtn = document.getElementById("reset-btn");
  const attemptsEl = document.getElementById("attempts-count");
  const feedbackEl = document.getElementById("feedback-msg");
  const historyListEl = document.getElementById("history-list");

  let targetNumber = 0;
  let attempts = 0;
  let isGameWon = false;

  function generateRandomNumber() {
    return Math.floor(Math.random() * (MAX_NUM - MIN_NUM + 1)) + MIN_NUM;
  }

  function setFeedback(text, tone) {
    feedbackEl.textContent = text;
    feedbackEl.className = `feedback is-${tone}`;
  }

  function renderEmptyHistory() {
    historyListEl.innerHTML = "";
    const emptyEl = document.createElement("span");
    emptyEl.className = "history-empty";
    emptyEl.textContent = MESSAGES.emptyHistory;
    historyListEl.appendChild(emptyEl);
  }

  function appendHistoryItem(guess, tone) {
    const emptyEl = historyListEl.querySelector(".history-empty");
    if (emptyEl) {
      emptyEl.remove();
    }

    const badge = document.createElement("span");
    badge.className = `history-pill is-${tone}`;
    badge.textContent = String(guess);
    historyListEl.appendChild(badge);
  }

  function parseValidGuess(rawValue) {
    const trimmed = rawValue.trim();
    if (!/^\d+$/.test(trimmed)) {
      return null;
    }

    const parsed = Number(trimmed);
    if (parsed < MIN_NUM || parsed > MAX_NUM) {
      return null;
    }

    return parsed;
  }

  function resetGame() {
    targetNumber = generateRandomNumber();
    attempts = 0;
    isGameWon = false;

    attemptsEl.textContent = "0";
    inputEl.value = "";
    inputEl.disabled = false;
    submitBtn.disabled = false;

    setFeedback(MESSAGES.ready, "neutral");
    renderEmptyHistory();
    inputEl.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isGameWon) {
      return;
    }

    const guess = parseValidGuess(inputEl.value);
    if (guess === null) {
      setFeedback(MESSAGES.invalid, "error");
      inputEl.focus();
      inputEl.select();
      return;
    }

    attempts += 1;
    attemptsEl.textContent = String(attempts);

    if (guess > targetNumber) {
      setFeedback(MESSAGES.tooHigh, "high");
      appendHistoryItem(guess, "high");
      inputEl.select();
    } else if (guess < targetNumber) {
      setFeedback(MESSAGES.tooLow, "low");
      appendHistoryItem(guess, "low");
      inputEl.select();
    } else {
      isGameWon = true;
      setFeedback(MESSAGES.formatWin(attempts), "success");
      appendHistoryItem(guess, "success");
      inputEl.disabled = true;
      submitBtn.disabled = true;
      resetBtn.focus();
    }
  }

  if (
    !formEl ||
    !inputEl ||
    !submitBtn ||
    !resetBtn ||
    !attemptsEl ||
    !feedbackEl ||
    !historyListEl
  ) {
    return;
  }

  formEl.addEventListener("submit", handleSubmit);
  resetBtn.addEventListener("click", resetGame);
  resetGame();
})();
