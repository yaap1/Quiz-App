// Quiz state
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// Screen elements
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultsScreen = document.getElementById("results-screen");

// Button elements
const startBtn = document.getElementById("start-btn");
const nextQuestionBtn = document.getElementById("next-question-btn");
const restartBtn = document.getElementById("restart-btn");

// Question elements
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answer-container");

// Results elements
const finalScore = document.getElementById("final-score");
const resultsList = document.getElementById("results-list");

startBtn.addEventListener("click", function() {
    startScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");
});