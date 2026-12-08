// ===== Configuración =====
const CONFIG = {
  duration: 60, // segundos por partida
  levels: {
    1: { min: 1, max: 10, name: "Fácil" },
    2: { min: 1, max: 50, name: "Medio" },
    3: { min: 1, max: 100, name: "Difícil" }
  }
};

// ===== Estado del juego =====
let state = {
  level: 1,
  score: 0,
  correct: 0,
  wrong: 0,
  streak: 0,
  bestStreak: 0,
  timeLeft: CONFIG.duration,
  currentAnswer: 0,
  timerInterval: null,
  isPlaying: false
};

// ===== Elementos del DOM =====
const screens = {
  start: document.getElementById("start-screen"),
  game: document.getElementById("game-screen"),
  result: document.getElementById("result-screen")
};

const els = {
  score: document.getElementById("score"),
  timer: document.getElementById("timer"),
  streak: document.getElementById("streak"),
  num1: document.getElementById("num1"),
  num2: document.getElementById("num2"),
  answerInput: document.getElementById("answer-input"),
  feedback: document.getElementById("feedback"),
  progress: document.getElementById("progress"),
  highScore: document.getElementById("high-score-value"),
  finalScore: document.getElementById("final-score"),
  correctCount: document.getElementById("correct-count"),
  wrongCount: document.getElementById("wrong-count"),
  bestStreak: document.getElementById("best-streak"),
  resultEmoji: document.getElementById("result-emoji"),
  resultTitle: document.getElementById("result-title")
};

// ===== Utilidades =====
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function loadHighScore() {
  const saved = localStorage.getItem("sumaRapida_highScore") || 0;
  els.highScore.textContent = saved;
  return parseInt(saved, 10);
}

function saveHighScore(score) {
  const current = loadHighScore();
  if (score > current) {
    localStorage.setItem("sumaRapida_highScore", score);
    els.highScore.textContent = score;
  }
}

// ===== Generar problema =====
function generateProblem() {
  const { min, max } = CONFIG.levels[state.level];
  const a = randomInt(min, max);
  const b = randomInt(min, max);
  state.currentAnswer = a + b;

  els.num1.textContent = a;
  els.num2.textContent = b;
  els.answerInput.value = "";
  els.feedback.textContent = "";
  els.feedback.className = "feedback";
  els.answerInput.focus();
}

// ===== Comprobar respuesta =====
function checkAnswer() {
  if (!state.isPlaying) return;

  const userAnswer = parseInt(els.answerInput.value, 10);

  if (isNaN(userAnswer)) {
    els.feedback.textContent = "Escribe un número 😊";
    els.feedback.className = "feedback";
    return;
  }

  if (userAnswer === state.currentAnswer) {
    // Correcto
    state.score += 10 + Math.min(state.streak * 2, 20); // bonus por racha
    state.correct++;
    state.streak++;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;

    els.feedback.textContent = getPositiveMessage();
    els.feedback.className = "feedback correct";
    document.querySelector(".problem").classList.add("correct-pulse");
    setTimeout(() => document.querySelector(".problem").classList.remove("correct-pulse"), 350);
  } else {
    // Incorrecto
    state.wrong++;
    state.streak = 0;
    els.feedback.textContent = `¡Casi! Era ${state.currentAnswer}`;
    els.feedback.className = "feedback wrong";
    els.answerInput.classList.add("shake");
    setTimeout(() => els.answerInput.classList.remove("shake"), 400);
  }

  updateUI();
  setTimeout(generateProblem, 700);
}

function getPositiveMessage() {
  const messages = [
    "¡Genial! 🌟",
    "¡Excelente! 🎉",
    "¡Muy bien! 💪",
    "¡Súper! 🚀",
    "¡Perfecto! ✨",
    "¡Increíble! 🔥"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function updateUI() {
  els.score.textContent = state.score;
  els.streak.textContent = state.streak;
  els.timer.textContent = state.timeLeft;
}

// ===== Temporizador =====
function startTimer() {
  state.timeLeft = CONFIG.duration;
  els.progress.style.width = "100%";
  els.progress.style.transition = "none";
  
  // Forzar reflow para reiniciar la animación
  void els.progress.offsetWidth;
  els.progress.style.transition = `width ${CONFIG.duration}s linear`;
  els.progress.style.width = "0%";

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    els.timer.textContent = state.timeLeft;

    if (state.timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
}

// ===== Iniciar / Terminar juego =====
function startGame() {
  state.score = 0;
  state.correct = 0;
  state.wrong = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.isPlaying = true;

  updateUI();
  showScreen("game");
  generateProblem();
  startTimer();
}

function endGame() {
  state.isPlaying = false;
  stopTimer();

  saveHighScore(state.score);

  // Resultados
  els.finalScore.textContent = state.score;
  els.correctCount.textContent = state.correct;
  els.wrongCount.textContent = state.wrong;
  els.bestStreak.textContent = state.bestStreak;

  // Mensaje según puntuación
  if (state.score >= 200) {
    els.resultEmoji.textContent = "🏆";
    els.resultTitle.textContent = "¡Increíble!";
  } else if (state.score >= 100) {
    els.resultEmoji.textContent = "🎉";
    els.resultTitle.textContent = "¡Muy bien!";
  } else if (state.score >= 50) {
    els.resultEmoji.textContent = "😊";
    els.resultTitle.textContent = "¡Buen intento!";
  } else {
    els.resultEmoji.textContent = "💪";
    els.resultTitle.textContent = "¡Sigue practicando!";
  }

  showScreen("result");
}

// ===== Event Listeners =====
document.querySelectorAll(".diff-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.level = parseInt(btn.dataset.level, 10);
  });
});

document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-check").addEventListener("click", checkAnswer);
document.getElementById("btn-play-again").addEventListener("click", startGame);
document.getElementById("btn-home").addEventListener("click", () => {
  stopTimer();
  showScreen("start");
  loadHighScore();
});

// Enter para enviar respuesta
els.answerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    checkAnswer();
  }
});

// Prevenir zoom en iOS al hacer focus en input
els.answerInput.addEventListener("focus", () => {
  // Pequeño truco para evitar zoom en algunos móviles
  document.querySelector('meta[name="viewport"]').setAttribute(
    "content",
    "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
  );
});

// ===== Inicialización =====
loadHighScore();
