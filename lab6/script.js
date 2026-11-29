const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Management Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    options: ["text-color", "fgcolor", "color", "font-color"],
    answer: "color"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    answer: "<script>"
  },
  {
    question: "How do you select an element with id 'demo' in CSS?",
    options: [".demo", "#demo", "*demo", "demo"],
    answer: "#demo"
  }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
let answerSubmitted = false;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const timerDisplay = document.getElementById("timer");
const feedbackDisplay = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score-display");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function shuffleQuestions() {
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timerDisplay.textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answerSubmitted) {
        feedbackDisplay.textContent = `Time's up! The correct answer was: ${questions[currentQuestionIndex].answer}`;
        feedbackDisplay.className = "feedback incorrect";
        disableOptions();
        submitBtn.style.display = "none";
        nextBtn.style.display = "block";
        answerSubmitted = true;
      }
    }
  }, 1000);
}
function displayQuestion() {
  answerSubmitted = false;
  feedbackDisplay.textContent = "";
  feedbackDisplay.className = "feedback";
  submitBtn.style.display = "block";
  submitBtn.disabled = false;
  nextBtn.style.display = "none";

  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz-option";
    radio.value = option;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(option));
    optionsContainer.appendChild(label);
  });
}
function disableOptions() {
  const radios = document.querySelectorAll('input[name="quiz-option"]');
  radios.forEach((radio) => (radio.disabled = true));
}
function checkAnswer() {
  const selectedOption = document.querySelector('input[name="quiz-option"]:checked');

  if (!selectedOption) {
    feedbackDisplay.textContent = "Please select an answer first!";
    feedbackDisplay.className = "feedback incorrect";
    return;
  }

  clearInterval(timerInterval);
  answerSubmitted = true;
  disableOptions();

  const userAnswer = selectedOption.value;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (userAnswer === correctAnswer) {
    score++;
    feedbackDisplay.textContent = "Correct!";
    feedbackDisplay.className = "feedback correct";
  } else {
    feedbackDisplay.textContent = `Incorrect! The correct answer is: ${correctAnswer}`;
    feedbackDisplay.className = "feedback incorrect";
  }

  scoreDisplay.textContent = `Current Score: ${score} / ${questions.length}`;
  submitBtn.style.display = "none";
  nextBtn.style.display = "block";
}
function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    displayQuestion();
    startTimer();
  } else {
    clearInterval(timerInterval);
    questionText.textContent = "Quiz Completed!";
    optionsContainer.innerHTML = `<p>You answered ${score} out of ${questions.length} questions correctly.</p>`;
    feedbackDisplay.textContent = "";
    submitBtn.style.display = "none";
    nextBtn.style.display = "none";
    restartBtn.style.display = "block";
    scoreDisplay.textContent = `Final Score: ${score} / ${questions.length}`;
  }
}
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = `Current Score: 0 / ${questions.length}`;
  restartBtn.style.display = "none";

  shuffleQuestions();
  displayQuestion();
  startTimer();
}
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
startQuiz();
