const menu = document.getElementById("menu");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startGame");
const endBtn = document.getElementById("endBtn");
const restartBtn = document.getElementById("restartBtn");
const toMenuBtn = document.getElementById("toMenu");

const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const gameArea = document.getElementById("gameArea");

const finalScoreEl = document.getElementById("finalScore");
const bestScoreEl = document.getElementById("bestScore");
const bestScoreEl2 = document.getElementById("bestScore2");

let score = 0;
let bestScore = localStorage.getItem("bestScore") || 0;
bestScoreEl.textContent = bestScore;
bestScoreEl2.textContent = bestScore;

let timeLeft = 30;
let timerInterval;
let spawnInterval;

// Запуск игры
function startGame() {
  menu.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  score = 0;
  scoreDisplay.textContent = `🎯 Очки: ${score}`;

  timeLeft = 30;
  timerDisplay.textContent = `⏳ Время: ${timeLeft}`;

  gameArea.innerHTML = "";

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⏳ Время: ${timeLeft}`;

    if (timeLeft <= 0) endGame();
  }, 1000);

  spawnInterval = setInterval(createSquare, 800);
}
// Создаём квадрат
function createSquare() {
  const square = document.createElement("div");
  square.classList.add("square");

  const area = gameArea.getBoundingClientRect();
  const size = Math.floor(Math.random() * 40) + 30;

  square.style.width = `${size}px`;
  square.style.height = `${size}px`;

  square.style.left = `${Math.random() * (area.width - size)}px`;
  square.style.top = `${Math.random() * (area.height - size)}px`;

  gameArea.appendChild(square);

  // Клик по квадрату
  square.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = `🎯 Очки: ${score}`;
    square.remove();
  });

  // Удаляем через 1.4 сек.
  setTimeout(() => square.remove(), 1400);
}

// Окончание игры
function endGame() {
  clearInterval(timerInterval);
  clearInterval(spawnInterval);
  gameArea.innerHTML = "";

  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");

  finalScoreEl.textContent = score;

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bestScore", bestScore);
  }

  bestScoreEl.textContent = bestScore;
  bestScoreEl2.textContent = bestScore;
}
// События
startBtn.addEventListener("click", startGame);
endBtn.addEventListener("click", endGame);
restartBtn.addEventListener("click", startGame);
toMenuBtn.addEventListener("click", () => {
  endScreen.classList.add("hidden");
  menu.classList.remove("hidden");
});
