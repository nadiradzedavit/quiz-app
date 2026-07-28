const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Madrid", correct: false },
      { text: "Rome", correct: false },
      { text: "Paris", correct: true },
      { text: "Berlin", correct: false },
    ],
  },
  {
    question: "How many continents are in a world?",
    answers: [
      { text: "7", correct: true },
      { text: "6", correct: false },
      { text: "9", correct: false },
      { text: "11", correct: false },
    ],
  },
  {
    question: "Which is a search engine?",
    answers: [
      { text: "Google", correct: true },
      { text: "Facebook", correct: false },
      { text: "YouTube", correct: false },
      { text: "Instagram", correct: false },
    ],
  },
];

const startScreen = document.getElementById("start-screen");
const quizSection = document.getElementById("quiz-section");
const startButton = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function resetState() {
  if (nextButton) {
    nextButton.hidden = true;
  }
  if (!answerButton) {
    return;
  }
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  const questionNo = currentQuestionIndex + 1;

  if (questionElement) {
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
  }

  if (!answerButton) {
    return;
  }

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", () => selectAnswer(button, answer.correct));
    answerButton.appendChild(button);
  });
}

function selectAnswer(button, isCorrect) {
  const buttons = Array.from(answerButton.children);

  buttons.forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
  });

  if (isCorrect) {
    score++;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");
  }

  if (nextButton) {
    nextButton.hidden = false;
  }
}

function showNextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    if (questionElement) {
      questionElement.innerHTML = `Quiz completed! Your score is ${score}/${questions.length}`;
    }
    if (answerButton) {
      answerButton.innerHTML = "<p>Refresh the page to try again.</p>";
    }
    if (nextButton) {
      nextButton.hidden = true;
    }
  }
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  if (startScreen) {
    startScreen.hidden = true;
  }
  if (quizSection) {
    quizSection.hidden = false;
  }
  if (nextButton) {
    nextButton.innerHTML = "Next";
    nextButton.hidden = true;
  }
  showQuestion();
}

if (startButton) {
  startButton.addEventListener("click", startQuiz);
}

if (nextButton) {
  nextButton.addEventListener("click", showNextQuestion);
}
