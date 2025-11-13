const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    answers: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style System"],
    correct: 1
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    answers: ["<script>", "<js>", "<scripting>", "<javascript>"],
    correct: 0
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["//", "/* */", "#", "<!-- -->"],
    correct: 0
  },
  {
    question: "What keyword is used to declare a constant in JS?",
    answers: ["let", "var", "const", "constant"],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const restartBtnFinal = document.getElementById("restart-btn-final");
const questionNumber = document.getElementById("question-number");
const reaction = document.getElementById("reaction");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score-text");
const summary = document.getElementById("summary");
const progress = document.getElementById("progress");

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.classList.remove("hidden");
  restartBtn.classList.add("hidden");
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  answered = false;
  reaction.innerText = "";
  const question = questions[currentQuestionIndex];
  questionText.innerText = question.question;
  questionNumber.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  progress.style.width = `${((currentQuestionIndex) / questions.length) * 100}%`;

  answerButtons.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerText = answer;
    button.classList.add("btn", "fade-in");
    button.addEventListener("click", () => selectAnswer(index));
    answerButtons.appendChild(button);
  });

  questionText.classList.remove("fade-in");
  void questionText.offsetWidth;
  questionText.classList.add("fade-in");
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const correctIndex = questions[currentQuestionIndex].correct;
  const buttons = answerButtons.querySelectorAll(".btn");

  buttons.forEach((btn, i) => {
    if (i === correctIndex) btn.classList.add("correct");
    else if (i === index && i !== correctIndex) btn.classList.add("wrong");
    btn.disabled = true;
  });

  if (index === correctIndex) {
    score++;
    showReaction(true);
  } else {
    showReaction(false);
  }
}

function showReaction(isCorrect) {
  const reactions = {
    correct: ["🔥 Awesome!", "🎉 Correct!", "💪 You're on fire!", "✅ Great job!"],
    wrong: ["❌ Oops!", "😅 Not quite!", "💔 Try again!", "🤔 Incorrect!"]
  };

  reaction.innerText = isCorrect
    ? reactions.correct[Math.floor(Math.random() * reactions.correct.length)]
    : reactions.wrong[Math.floor(Math.random() * reactions.wrong.length)];
}

nextBtn.addEventListener("click", () => {
  if (!answered) return;
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  progress.style.width = "100%";
  scoreText.innerText = `You scored ${score} out of ${questions.length}`;
  summary.innerHTML = "";

  questions.forEach((q, i) => {
    const resultItem = document.createElement("p");
    resultItem.innerHTML = `<strong>Q${i + 1}:</strong> ${q.question} - ${
      i < score ? "✅ Correct" : "❌ Incorrect"
    }`;
    summary.appendChild(resultItem);
  });
}

restartBtn.addEventListener("click", startQuiz);
restartBtnFinal.addEventListener("click", startQuiz);

startQuiz();
