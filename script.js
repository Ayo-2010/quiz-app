const QUESTIONS = [
  { q: 'What is the chemical symbol for gold?', a: ['Au', 'Ag', 'Gd', 'Go'], c: 0 },
  { q: 'Which planet is known as the Red Planet?', a: ['Venus', 'Mars', 'Jupiter', 'Mercury'], c: 1 },
  { q: 'Who painted the Mona Lisa?', a: ['Michelangelo', 'Raphael', 'Leonardo da Vinci', 'Donatello'], c: 2 },
  { q: 'What is the largest ocean on Earth?', a: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], c: 3 },
  { q: 'How many bones are in the adult human body?', a: ['186', '206', '226', '246'], c: 1 },
  { q: 'Which language has the most native speakers?', a: ['English', 'Spanish', 'Mandarin Chinese', 'Hindi'], c: 2 },
  { q: 'What year did the first human land on the Moon?', a: ['1965', '1969', '1972', '1961'], c: 1 },
  { q: 'What is the capital of Australia?', a: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], c: 2 },
  { q: 'Which gas do plants absorb from the atmosphere?', a: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], c: 2 },
  { q: 'Who wrote "Romeo and Juliet"?', a: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Homer'], c: 1 },
  { q: 'What is the hardest natural substance?', a: ['Gold', 'Iron', 'Diamond', 'Quartz'], c: 2 },
  { q: 'How many continents are there?', a: ['5', '6', '7', '8'], c: 2 },
  { q: 'Which instrument has 88 keys?', a: ['Organ', 'Guitar', 'Piano', 'Accordion'], c: 2 },
  { q: 'What is the speed of light (approx.)?', a: ['300,000 km/s', '150,000 km/s', '30,000 km/s', '3,000 km/s'], c: 0 },
  { q: 'In which country is the Great Barrier Reef?', a: ['Brazil', 'Australia', 'Thailand', 'Mexico'], c: 1 },
];

const KEYS = ['A', 'B', 'C', 'D'];
const TIME_PER_QUESTION = 15;
const BEST_KEY = 'quizmaster.best';

const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const bestScoreEl = document.getElementById('bestScore');
const qCounter = document.getElementById('qCounter');
const qScore = document.getElementById('qScore');
const progressBar = document.getElementById('progressBar');
const timerRing = document.getElementById('timerRing');
const timerValue = document.getElementById('timerValue');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const resultArt = document.getElementById('resultArt');
const resultTitle = document.getElementById('resultTitle');
const resultSub = document.getElementById('resultSub');
const resultScore = document.getElementById('resultScore');
const resultTotal = document.getElementById('resultTotal');
const reviewEl = document.getElementById('review');

let deck = [];
let index = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let locked = false;
let answersLog = [];

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function show(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove('active'));
  screen.classList.add('active');
}

function showBest() {
  const best = JSON.parse(localStorage.getItem(BEST_KEY) || 'null');
  bestScoreEl.innerHTML = best
    ? `Personal best: <strong>${best.score}/${best.total}</strong>`
    : 'No best score yet — give it a try!';
}

function startQuiz(count) {
  const pool = shuffle(QUESTIONS).slice(0, Math.min(count, QUESTIONS.length));
  deck = pool.map((item) => {
    const options = item.a.map((text, i) => ({ text, correct: i === item.c }));
    return { q: item.q, options: shuffle(options) };
  });

  index = 0;
  score = 0;
  answersLog = [];
  show(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  clearInterval(timerId);
  locked = false;
  const item = deck[index];

  qCounter.textContent = `Question ${index + 1} of ${deck.length}`;
  qScore.textContent = `Score ${score}`;
  progressBar.style.width = `${(index / deck.length) * 100}%`;

  questionEl.textContent = item.q;
  answersEl.innerHTML = '';

  item.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.innerHTML = `<span class="key">${KEYS[i]}</span><span>${opt.text}</span>`;
    btn.addEventListener('click', () => choose(i, btn));
    answersEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  timeLeft = TIME_PER_QUESTION;
  updateTimer();

  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      choose(-1, null);
    }
  }, 1000);
}

function updateTimer() {
  timerValue.textContent = timeLeft;
  timerRing.style.setProperty('--p', (timeLeft / TIME_PER_QUESTION) * 100);
  timerRing.classList.toggle('low', timeLeft <= 5);
}

function choose(selected, btn) {
  if (locked) return;
  locked = true;
  clearInterval(timerId);

  const item = deck[index];
  const buttons = [...answersEl.children];
  const correctIndex = item.options.findIndex((o) => o.correct);

  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === correctIndex) b.classList.add('correct');
    else if (i === selected) b.classList.add('wrong');
    else b.classList.add('dim');
  });

  const isCorrect = selected === correctIndex;
  if (isCorrect) score++;

  answersLog.push({
    question: item.q,
    correct: item.options[correctIndex].text,
    chosen: selected === -1 ? 'No answer' : item.options[selected].text,
    isCorrect,
  });

  qScore.textContent = `Score ${score}`;
  progressBar.style.width = `${((index + 1) / deck.length) * 100}%`;

  setTimeout(() => {
    index++;
    if (index < deck.length) {
      renderQuestion();
    } else {
      finish();
    }
  }, 1100);
}

function finish() {
  clearInterval(timerId);
  show(resultScreen);

  const total = deck.length;
  const pct = score / total;

  resultScore.textContent = score;
  resultTotal.textContent = total;

  if (pct === 1) {
    resultArt.textContent = '🏆';
    resultTitle.textContent = 'Flawless!';
    resultSub.textContent = 'A perfect run — every answer correct.';
  } else if (pct >= 0.7) {
    resultArt.textContent = '🎉';
    resultTitle.textContent = 'Great job!';
    resultSub.textContent = 'You clearly know your stuff.';
  } else if (pct >= 0.4) {
    resultArt.textContent = '👍';
    resultTitle.textContent = 'Not bad!';
    resultSub.textContent = 'A solid effort — try again to beat it.';
  } else {
    resultArt.textContent = '📚';
    resultTitle.textContent = 'Keep learning!';
    resultSub.textContent = 'Review the answers and give it another go.';
  }

  const best = JSON.parse(localStorage.getItem(BEST_KEY) || 'null');
  if (!best || score > best.score || (score === best.score && total > best.total)) {
    localStorage.setItem(BEST_KEY, JSON.stringify({ score, total }));
    resultSub.textContent += ' 🥇 New personal best!';
  }

  reviewEl.innerHTML = '';
  answersLog.forEach((entry) => {
    const div = document.createElement('div');
    div.className = 'review-item ' + (entry.isCorrect ? 'ok' : 'no');
    div.innerHTML = `<span class="mark">${entry.isCorrect ? '✓' : '✕'}</span>
      <span class="rv-text"><b>${entry.question}</b>${entry.isCorrect ? entry.correct : `Your answer: ${entry.chosen} · Correct: ${entry.correct}`}</span>`;
    reviewEl.appendChild(div);
  });
}

document.querySelectorAll('.mode').forEach((btn) => {
  btn.addEventListener('click', () => startQuiz(Number(btn.dataset.count)));
});

document.getElementById('retryBtn').addEventListener('click', () => startQuiz(deck.length));

document.getElementById('homeBtn').addEventListener('click', () => {
  showBest();
  show(startScreen);
});

document.addEventListener('keydown', (e) => {
  if (!quizScreen.classList.contains('active') || locked) return;
  const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
  const i = map[e.key.toLowerCase()];
  if (i !== undefined && answersEl.children[i]) {
    answersEl.children[i].click();
  }
});

showBest();
