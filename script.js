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
  { q: 'Which is the largest planet in the solar system?', a: ['Earth', 'Saturn', 'Jupiter', 'Neptune'], c: 2 },
  { q: 'What is the chemical formula for water?', a: ['H2O', 'CO2', 'O2', 'H2O2'], c: 0 },
  { q: 'Which organ pumps blood around the body?', a: ['Liver', 'Heart', 'Lungs', 'Kidney'], c: 1 },
  { q: 'At what temperature does water boil at sea level?', a: ['90°C', '95°C', '100°C', '110°C'], c: 2 },
  { q: 'Which gas makes up most of Earth\u2019s atmosphere?', a: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'], c: 1 },
  { q: 'What is the smallest prime number?', a: ['0', '1', '2', '3'], c: 2 },
  { q: 'Who developed the theory of relativity?', a: ['Isaac Newton', 'Albert Einstein', 'Galileo Galilei', 'Nikola Tesla'], c: 1 },
  { q: 'What is the largest mammal on Earth?', a: ['African elephant', 'Blue whale', 'Giraffe', 'Orca'], c: 1 },
  { q: 'Which planet is closest to the Sun?', a: ['Venus', 'Earth', 'Mercury', 'Mars'], c: 2 },
  { q: 'What is the chemical symbol for sodium?', a: ['So', 'Na', 'Sd', 'Sn'], c: 1 },
  { q: 'How many sides does a hexagon have?', a: ['5', '6', '7', '8'], c: 1 },
  { q: 'Which part of the cell is called the powerhouse?', a: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'], c: 2 },
  { q: 'Which vitamin does skin produce in sunlight?', a: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], c: 3 },
  { q: 'What is the largest hot desert in the world?', a: ['Gobi', 'Sahara', 'Kalahari', 'Mojave'], c: 1 },
  { q: 'Which blood type is the universal donor?', a: ['O negative', 'AB positive', 'A positive', 'B negative'], c: 0 },
  { q: 'What is the study of earthquakes called?', a: ['Geology', 'Seismology', 'Meteorology', 'Volcanology'], c: 1 },
  { q: 'Which planet is famous for its bright rings?', a: ['Mars', 'Jupiter', 'Saturn', 'Neptune'], c: 2 },
  { q: 'What is the most abundant element in the universe?', a: ['Helium', 'Hydrogen', 'Oxygen', 'Carbon'], c: 1 },
  { q: 'How many chambers does the human heart have?', a: ['2', '3', '4', '5'], c: 2 },
  { q: 'What is the chemical symbol for iron?', a: ['Ir', 'Fe', 'In', 'I'], c: 1 },
  { q: 'Who formulated the three laws of motion?', a: ['Albert Einstein', 'Isaac Newton', 'Galileo Galilei', 'Archimedes'], c: 1 },
  { q: 'What is the largest internal organ in the human body?', a: ['Heart', 'Liver', 'Lungs', 'Stomach'], c: 1 },
  { q: 'What is the speed of sound in air (approx.)?', a: ['343 m/s', '143 m/s', '1,343 m/s', '34 m/s'], c: 0 },
  { q: 'Which metal is liquid at room temperature?', a: ['Mercury', 'Lead', 'Aluminium', 'Tin'], c: 0 },
  { q: 'What is the hardest substance in the human body?', a: ['Bone', 'Tooth enamel', 'Cartilage', 'Hair'], c: 1 },
  { q: 'What is the largest species of shark?', a: ['Great white shark', 'Whale shark', 'Tiger shark', 'Hammerhead shark'], c: 1 },
  { q: 'Which planet is known as the Morning Star?', a: ['Mars', 'Venus', 'Jupiter', 'Mercury'], c: 1 },
  { q: 'What is the chemical formula for table salt?', a: ['NaCl', 'KCl', 'CaCO3', 'NaHCO3'], c: 0 },
  { q: 'How many chromosomes do humans have?', a: ['23', '44', '46', '48'], c: 2 },
  { q: 'What is the main job of red blood cells?', a: ['Fight infection', 'Carry oxygen', 'Clot blood', 'Digest food'], c: 1 },
  { q: 'Which type of rock forms from cooled lava?', a: ['Sedimentary', 'Metamorphic', 'Igneous', 'Limestone'], c: 2 },
  { q: 'What is the longest bone in the human body?', a: ['Femur', 'Tibia', 'Humerus', 'Fibula'], c: 0 },
  { q: 'What is the study of plants called?', a: ['Zoology', 'Botany', 'Ecology', 'Geology'], c: 1 },
  { q: 'Which gas do plants take in for photosynthesis?', a: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Methane'], c: 2 },
  { q: 'What is the SI unit of force?', a: ['Joule', 'Watt', 'Newton', 'Pascal'], c: 2 },
  { q: 'What is the capital of Japan?', a: ['Kyoto', 'Osaka', 'Tokyo', 'Nagoya'], c: 2 },
  { q: 'Which river flows through Egypt?', a: ['Amazon', 'Nile', 'Danube', 'Ganges'], c: 1 },
  { q: 'Which country has the largest population?', a: ['China', 'India', 'United States', 'Indonesia'], c: 1 },
  { q: 'What is the capital of Canada?', a: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'], c: 2 },
  { q: 'Which is the largest country by area?', a: ['Canada', 'China', 'Russia', 'United States'], c: 2 },
  { q: 'On which continent is the Sahara Desert?', a: ['Asia', 'Africa', 'Australia', 'South America'], c: 1 },
  { q: 'What is the capital of Brazil?', a: ['Rio de Janeiro', 'S\u00e3o Paulo', 'Bras\u00edlia', 'Salvador'], c: 2 },
  { q: 'In which country is the Eiffel Tower?', a: ['Italy', 'Spain', 'France', 'Belgium'], c: 2 },
  { q: 'What is the smallest country in the world?', a: ['Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'], c: 1 },
  { q: 'In which country is the Great Wall?', a: ['Japan', 'China', 'India', 'Mongolia'], c: 1 },
  { q: 'What is the capital of Italy?', a: ['Milan', 'Rome', 'Naples', 'Florence'], c: 1 },
  { q: 'Which US state is the largest by area?', a: ['Texas', 'California', 'Alaska', 'Montana'], c: 2 },
  { q: 'Which ocean lies between Africa and Australia?', a: ['Atlantic', 'Pacific', 'Indian', 'Southern'], c: 2 },
  { q: 'What is the capital of Germany?', a: ['Munich', 'Hamburg', 'Berlin', 'Frankfurt'], c: 2 },
  { q: 'Which country is called the Land of the Rising Sun?', a: ['China', 'Japan', 'Thailand', 'South Korea'], c: 1 },
  { q: 'What is the highest mountain in the world?', a: ['K2', 'Mount Everest', 'Kangchenjunga', 'Denali'], c: 1 },
  { q: 'Which continent has the most countries?', a: ['Asia', 'Africa', 'Europe', 'South America'], c: 1 },
  { q: 'What is the capital of Spain?', a: ['Barcelona', 'Madrid', 'Seville', 'Valencia'], c: 1 },
  { q: 'Which country is shaped like a boot?', a: ['Greece', 'Italy', 'Portugal', 'Spain'], c: 1 },
  { q: 'What is the largest lake by area?', a: ['Lake Superior', 'Caspian Sea', 'Lake Victoria', 'Lake Baikal'], c: 1 },
  { q: 'Which river runs through Paris?', a: ['Thames', 'Seine', 'Rhine', 'Loire'], c: 1 },
  { q: 'In which country are the pyramids of Giza?', a: ['Mexico', 'Egypt', 'Sudan', 'Peru'], c: 1 },
  { q: 'What is the capital of South Korea?', a: ['Busan', 'Seoul', 'Incheon', 'Daegu'], c: 1 },
  { q: 'Which desert covers much of northern Africa?', a: ['Gobi', 'Sahara', 'Atacama', 'Arabian'], c: 1 },
  { q: 'In which country is Rio de Janeiro?', a: ['Argentina', 'Brazil', 'Portugal', 'Colombia'], c: 1 },
  { q: 'What is the capital of Turkey?', a: ['Istanbul', 'Ankara', 'Izmir', 'Bursa'], c: 1 },
  { q: 'Which strait separates Europe from Asia?', a: ['Gibraltar', 'Bosphorus', 'Hormuz', 'Malacca'], c: 1 },
  { q: 'Which country is the largest archipelago?', a: ['Philippines', 'Indonesia', 'Japan', 'Maldives'], c: 1 },
  { q: 'What is the capital of Argentina?', a: ['Santiago', 'Lima', 'Buenos Aires', 'Montevideo'], c: 2 },
  { q: 'Which is the most populous country in Africa?', a: ['Egypt', 'Nigeria', 'South Africa', 'Ethiopia'], c: 1 },
  { q: 'In which year did World War II end?', a: ['1943', '1945', '1947', '1950'], c: 1 },
  { q: 'Who was the first President of the United States?', a: ['Thomas Jefferson', 'George Washington', 'John Adams', 'Abraham Lincoln'], c: 1 },
  { q: 'Which ancient civilization built the pyramids of Giza?', a: ['Romans', 'Greeks', 'Egyptians', 'Persians'], c: 2 },
  { q: 'Who was the first person to walk on the Moon?', a: ['Buzz Aldrin', 'Neil Armstrong', 'Yuri Gagarin', 'Michael Collins'], c: 1 },
  { q: 'In which year did the Berlin Wall fall?', a: ['1987', '1989', '1991', '1993'], c: 1 },
  { q: 'Julius Caesar ruled which empire?', a: ['Greek', 'Roman', 'Ottoman', 'Persian'], c: 1 },
  { q: 'Who was the main author of the US Declaration of Independence?', a: ['Benjamin Franklin', 'Thomas Jefferson', 'George Washington', 'John Hancock'], c: 1 },
  { q: 'Which war was fought between the northern and southern US states?', a: ['Revolutionary War', 'Civil War', 'War of 1812', 'Spanish-American War'], c: 1 },
  { q: 'Who led the Soviet Union during World War II?', a: ['Lenin', 'Stalin', 'Khrushchev', 'Gorbachev'], c: 1 },
  { q: 'In which year did the Titanic sink?', a: ['1905', '1912', '1918', '1923'], c: 1 },
  { q: 'Who sailed to the Americas in 1492?', a: ['Ferdinand Magellan', 'Christopher Columbus', 'Vasco da Gama', 'Marco Polo'], c: 1 },
  { q: 'Which British queen reigned for 63 years in the 19th century?', a: ['Elizabeth I', 'Victoria', 'Anne', 'Mary II'], c: 1 },
  { q: 'What was the name of the ship that carried the Pilgrims?', a: ['Mayflower', 'Santa Maria', 'Endeavour', 'Beagle'], c: 0 },
  { q: 'Which country first landed a human on the Moon?', a: ['Soviet Union', 'United States', 'China', 'Russia'], c: 1 },
  { q: 'Who was the first female Prime Minister of the UK?', a: ['Theresa May', 'Margaret Thatcher', 'Elizabeth II', 'Indira Gandhi'], c: 1 },
  { q: 'Which sport uses a shuttlecock?', a: ['Tennis', 'Badminton', 'Squash', 'Table tennis'], c: 1 },
  { q: 'How many players from one soccer team are on the field?', a: ['9', '10', '11', '12'], c: 2 },
  { q: 'Who painted "The Starry Night"?', a: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Salvador Dal\u00ed'], c: 1 },
  { q: 'Which company makes the iPhone?', a: ['Samsung', 'Google', 'Apple', 'Microsoft'], c: 2 },
  { q: 'What does HTTP stand for?', a: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hyperlink Text Transfer Process', 'Host Transfer Protocol'], c: 0 },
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
