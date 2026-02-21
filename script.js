/**
 * EXAM PORTAL — MAIN APPLICATION LOGIC
 * Interactive Quiz with 10 questions, timer, local storage, and explanations.
 */

/* ─── QUIZ DATA ─── */
const quizData = [
  {
    id: 1,
    category: "Web Development",
    question: "Which CSS property is used to control the layout of flexbox children?",
    options: ["display", "flex-direction", "align-items", "justify-content"],
    answer: 1, // 'flex-direction'
    explanation: "The 'flex-direction' property establishes the main-axis, thus defining the direction flex items are placed in the flex container."
  },
  {
    id: 2,
    category: "JavaScript",
    question: "What will `console.log(typeof null)` output in JavaScript?",
    options: ["null", "undefined", "object", "string"],
    answer: 2, // 'object'
    explanation: "In JavaScript, typeof null returns 'object'. This is considered a historical bug in ECMAScript, but cannot be fixed without breaking existing code."
  },
  {
    id: 3,
    category: "General Tech",
    question: "Which protocol is primarily used to secure data transfer on the Web?",
    options: ["FTP", "HTTP", "HTTPS", "SMTP"],
    answer: 2, // 'HTTPS'
    explanation: "HTTPS (Hypertext Transfer Protocol Secure) encrypts the data exchanged between a user's browser and a website, protecting it from interception."
  },
  {
    id: 4,
    category: "Computer Science",
    question: "What is the time complexity of searching an element in a balanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1, // 'O(log n)'
    explanation: "In a balanced BST, each step down the tree halves the search space, resulting in logarithmic time complexity, O(log n)."
  },
  {
    id: 5,
    category: "Git & Version Control",
    question: "Which Git command is used to permanently delete uncommitted local changes?",
    options: ["git reset --hard", "git clean", "git revert", "git rm"],
    answer: 0, // 'git reset --hard'
    explanation: "'git reset --hard' resets the current branch to a specific commit, destroying any uncommitted changes in the working directory."
  },
  {
    id: 6,
    category: "Web Performance",
    question: "What is the primary purpose of a CDN (Content Delivery Network)?",
    options: ["Database hosting", "Server-side rendering", "Reducing latency by serving assets locally", "Encrypting user passwords"],
    answer: 2, // 'Reducing latency by serving assets locally'
    explanation: "A CDN distributes static assets across multiple geographically dispersed servers, delivering them from the server closest to the user to reduce latency."
  },
  {
    id: 7,
    category: "JavaScript",
    question: "Which array method creates a new array with all elements that pass the test implemented by the provided function?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: 1, // 'filter()'
    explanation: "The 'filter()' method creates a shallow copy of a portion of a given array, filtered down to just the elements that pass the test implemented by the function."
  },
  {
    id: 8,
    category: "Software Architecture",
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Automated Program Integration", "Application Process Integration", "Automated Programming Interface"],
    answer: 0, // 'Application Programming Interface'
    explanation: "API stands for Application Programming Interface, which is a set of rules and protocols for building and interacting with software applications."
  },
  {
    id: 9,
    category: "Web Security",
    question: "What type of attack involves injecting malicious scripts into trusted websites?",
    options: ["SQL Injection", "Cross-Site Scripting (XSS)", "DDoS", "CSRF"],
    answer: 1, // 'Cross-Site Scripting (XSS)'
    explanation: "Cross-Site Scripting (XSS) is a vulnerability where an attacker injects malicious client-side scripts into web pages viewed by other users."
  },
  {
    id: 10,
    category: "CSS",
    question: "What does the 'z-index' property control in CSS?",
    options: ["Horizontal alignment", "Vertical alignment", "Stacking order of elements", "Element transparency"],
    answer: 2, // 'Stacking order of elements'
    explanation: "The 'z-index' property specifies the z-order (stacking order) of an element and its descendants. Elements with a larger z-index cover those with a smaller one."
  }
];
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
/* ─── STATE ─── */
let currentQuestionIndex = 0;
let shuffledQuizData = [];
let userAnswers = new Array(quizData.length).fill(null);
let timePerQuestion = 30; // seconds
let timerInterval;
let timeRemaining = timePerQuestion;

/* ─── DOM ELEMENTS ─── */
const screens = {
  start: document.getElementById('screenStart'),
  quiz: document.getElementById('screenQuiz'),
  result: document.getElementById('screenResult')
};

// Start Screen
const btnStart = document.getElementById('btnStart');
const highScoreBox = document.getElementById('highScoreBox');
const highScoreValue = document.getElementById('highScoreValue');

// Quiz Screen
const qCounter = document.getElementById('questionCounter');
const progressFill = document.getElementById('progressFill');
const timerNum = document.getElementById('timerNum');
const timerArc = document.getElementById('timerArc');
const qCategory = document.getElementById('questionCategory');
const qText = document.getElementById('questionText');
const optionsGrid = document.getElementById('optionsGrid');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnSubmit = document.getElementById('btnSubmit');
const navDotsContainer = document.getElementById('navDots');

// Result Screen
const resultScore = document.getElementById('resultScore');
const scoreArc = document.getElementById('scoreArc');
const resultVerdict = document.getElementById('resultVerdict');
const resultPercent = document.getElementById('resultPercent');
const rsCorrect = document.getElementById('rsCorrect');
const rsWrong = document.getElementById('rsWrong');
const rsSkip = document.getElementById('rsSkip');
const hsBanner = document.getElementById('hsBanner');
const expHeader = document.getElementById('expHeader');
const expChevron = document.getElementById('expChevron');
const expBody = document.getElementById('expBody');
const btnRestart = document.getElementById('btnRestart');

/* ─── INITIALIZATION ─── */
function init() {
  loadHighScore();
  
  // Event Listeners
  btnStart.addEventListener('click', startQuiz);
  btnNext.addEventListener('click', goNext);
  btnPrev.addEventListener('click', goPrev);
  btnSubmit.addEventListener('click', submitQuiz);
  btnRestart.addEventListener('click', restartQuiz);
  
  expHeader.addEventListener('click', () => {
    expBody.classList.toggle('open');
    expChevron.classList.toggle('open');
  });

  // Setup SVGs gradients dynamically
  setupDefs();
}

/* ─── SVG CONFIG ─── */
function setupDefs() {
  const svgNS = "http://www.w3.org/2000/svg";
  const defs = document.createElementNS(svgNS, "defs");
  const grad = document.createElementNS(svgNS, "linearGradient");
  grad.setAttribute("id", "scoreGrad");
  grad.setAttribute("x1", "0%"); grad.setAttribute("y1", "0%");
  grad.setAttribute("x2", "100%"); grad.setAttribute("y2", "100%");
  
  const stop1 = document.createElementNS(svgNS, "stop");
  stop1.setAttribute("offset", "0%"); stop1.setAttribute("stop-color", "var(--accent)");
  
  const stop2 = document.createElementNS(svgNS, "stop");
  stop2.setAttribute("offset", "100%"); stop2.setAttribute("stop-color", "var(--accent-2)");
  
  grad.appendChild(stop1); grad.appendChild(stop2);
  defs.appendChild(grad);
  document.querySelector('.score-svg').appendChild(defs);
}

/* ─── NAVIGATION LOGIC ─── */
function showScreen(screenId) {
  Object.values(screens).forEach(s => {
    s.classList.remove('active');
    s.classList.add('exit');
  });
  
  setTimeout(() => {
    Object.values(screens).forEach(s => s.classList.remove('exit'));
    screens[screenId].classList.add('active');
  }, 300);
}

function startQuiz() {
  shuffledQuizData = shuffleArray(quizData);   // shuffle questions
  currentQuestionIndex = 0;
  userAnswers = new Array(shuffledQuizData.length).fill(null);  // reset answers

  buildNavDots();
  loadQuestion();
  showScreen('quiz');
}

function goNext() {
  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
  }
}

function goPrev() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
  }
}

function loadQuestion() {
  resetTimer();
  startTimer();

  const q = shuffledQuizData[currentQuestionIndex];
  qCounter.innerText = `${currentQuestionIndex + 1} / ${quizData.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
  
  qCategory.innerText = q.category;
  qText.innerText = q.question;

  // Render options
  optionsGrid.innerHTML = '';
  const letters = ['A','B','C','D'];
  q.options.forEach((opt, idx) => {
    const isSelected = userAnswers[currentQuestionIndex] === idx;
    
    const label = document.createElement('label');
    label.className = `option-label ${isSelected ? 'selected' : ''}`;
    label.innerHTML = `
      <input type="radio" name="q${q.id}" value="${idx}" ${isSelected ? 'checked' : ''}>
      <div class="option-letter">${letters[idx]}</div>
      <div class="option-text">${opt}</div>
    `;
    
    label.addEventListener('click', () => {
      userAnswers[currentQuestionIndex] = idx;
      document.querySelectorAll('.option-label').forEach(l => l.classList.remove('selected'));
      label.classList.add('selected');
      updateNavDots();
    });
    
    optionsGrid.appendChild(label);
  });

  // Buttons state
  btnPrev.disabled = currentQuestionIndex === 0;
  
  if (currentQuestionIndex === quizData.length - 1) {
    btnNext.style.display = 'none';
    btnSubmit.style.display = 'inline-flex';
  } else {
    btnNext.style.display = 'inline-flex';
    btnSubmit.style.display = 'none';
  }

  updateNavDots();
}

/* ─── DOTS PROGRESS ─── */
function buildNavDots() {
  navDotsContainer.innerHTML = '';
  shuffledQuizData.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = 'nav-dot';
    dot.addEventListener('click', () => {
      currentQuestionIndex = idx;
      loadQuestion();
    });
    navDotsContainer.appendChild(dot);
  });
}

function updateNavDots() {
  const dots = document.querySelectorAll('.nav-dot');
  dots.forEach((dot, idx) => {
    dot.classList.remove('current');
    if (userAnswers[idx] !== null) dot.classList.add('answered');
    else dot.classList.remove('answered');
    
    if (idx === currentQuestionIndex) dot.classList.add('current');
  });
}

/* ─── TIMER LOGIC ─── */
function resetTimer() {
  clearInterval(timerInterval);
  timeRemaining = timePerQuestion;
  timerNum.innerText = timeRemaining;
  timerArc.style.strokeDashoffset = '0';
  timerArc.classList.remove('warn', 'danger');
}

function startTimer() {
  const dashArray = 107;

  timerInterval = setInterval(() => {
    timeRemaining--;
    timerNum.innerText = timeRemaining;

    const progress = (timePerQuestion - timeRemaining) / timePerQuestion;
    timerArc.style.strokeDashoffset = (progress * dashArray).toString();

    if (timeRemaining <= 10 && timeRemaining > 3) {
      timerArc.classList.add('warn');
    } else if (timeRemaining <= 3) {
      timerArc.classList.remove('warn');
      timerArc.classList.add('danger');
    }

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      // Disable all options
      document.querySelectorAll('.option-label').forEach(label => {
       label.style.pointerEvents = "none";
       label.style.opacity = "0.6";
      });

      setTimeout(() => {
      if (currentQuestionIndex < shuffledQuizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
      } else {
        submitQuiz(true);
      }
    },800);
    }

  }, 1000);
}

/* ─── EVALUATION & RESULTS ─── */
function submitQuiz(isAuto = false) {
  clearInterval(timerInterval);

  const unanswered = userAnswers.filter(a => a === null).length;

  if (unanswered > 0 && !isAuto) {
    const confirmSubmit = confirm(
      `You have ${unanswered} unanswered question(s). Do you want to submit anyway?`
    );
    if (!confirmSubmit) {
      startTimer(true);
      return;
    }
  }

  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  shuffledQuizData.forEach((q, i) => {
    if (userAnswers[i] === null) skipped++;
    else if (userAnswers[i] === q.answer) correct++;
    else wrong++;
  });

  const percent = Math.round((correct / shuffledQuizData.length) * 100);

  // Populate Result Screen
  resultScore.innerText = correct;
  resultPercent.innerText = `${percent}% Accuracy • ${correct}/${shuffledQuizData.length}`;
  
  rsCorrect.innerText = correct;
  rsWrong.innerText = wrong;
  rsSkip.innerText = skipped;

  if (percent >= 80) resultVerdict.innerText = "Excellent Job! 🏆";
  else if (percent >= 50) resultVerdict.innerText = "Good Effort! 👍";
  else resultVerdict.innerText = "Needs Practice. 📚";

  // Score Ring Animation
  // dasharray = 377. offset decreases to show progress
  setTimeout(() => {
    const offset = 377 - (percent / 100) * 377;
    scoreArc.style.strokeDashoffset = offset.toString();
  }, 500);

  checkHighScore(correct);
  buildExplanations();
  

  showScreen('result');
}

function checkHighScore(score) {
  const currentHigh = localStorage.getItem('examPortalHigh');
  hsBanner.style.display = 'none';

  if (!currentHigh || score > parseInt(currentHigh)) {
    localStorage.setItem('examPortalHigh', score);
    hsBanner.style.display = 'block';
  }
}

function loadHighScore() {
  const hs = localStorage.getItem('examPortalHigh');
  if (hs) {
    highScoreBox.style.display = 'flex';
    highScoreValue.innerText = `${hs} / ${shuffledQuizData.length || quizData.length}`;
  } else {
    highScoreBox.style.display = 'none';
  }
}

function buildExplanations() {
  expBody.innerHTML = '';
  expBody.classList.remove('open');
  expChevron.classList.remove('open');

  shuffledQuizData.forEach((q, i) => {
    const ua = userAnswers[i];
    const isCorrect = ua === q.answer;
    const isSkip = ua === null;
    
    let statusClass = isSkip ? 's' : (isCorrect ? 'c' : 'w');
    let statusIcon = isSkip ? '—' : (isCorrect ? '✓' : '✗');

    let usrAnsText = isSkip ? "Skipped" : q.options[ua];
    let corAnsText = q.options[q.answer];

    const item = document.createElement('div');
    item.className = 'exp-item';
    item.innerHTML = `
      <div class="exp-item-header">
        <div class="exp-badge ${statusClass}">${statusIcon}</div>
        <div class="exp-q-text">${i + 1}. ${q.question}</div>
      </div>
      <div class="exp-answer">
        Your answer: <span>${usrAnsText}</span>
        ${!isCorrect && !isSkip ? `&nbsp; • &nbsp;Correct: <strong>${corAnsText}</strong>` : ''}
        ${isSkip ? `&nbsp; • &nbsp;Correct: <strong>${corAnsText}</strong>` : ''}
      </div>
      <div class="exp-text">
        ${q.explanation}
      </div>
    `;
    expBody.appendChild(item);
  });
}

function restartQuiz() {
  // Reset UI elements
  scoreArc.style.strokeDashoffset = '377';
  loadHighScore();
  showScreen('start');
}

/* ─── BOOT ─── */
document.addEventListener('DOMContentLoaded', init);
