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
const scoreDisplay = document.getElementById("score-display");

// Results elements
const finalScore = document.getElementById("final-score");
const resultsList = document.getElementById("results-list");

startBtn.addEventListener("click", async function() {
    await loadQuestions();
    startScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");
    displayQuestion();
});

async function loadQuestions() {
    const response = await fetch("questions.json");
    questions = await response.json();
    console.log(questions);
}

function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionText.textContent = currentQuestion.question;

    // Clear the answer container
    answerContainer.innerHTML = "";

    for (const option of currentQuestion.options) {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("answer-btn");

        button.addEventListener("click", function() {
            checkAnswer(option, button);
        });

        answerContainer.appendChild(button);
    }
}

function checkAnswer(selectedAnswer, button) {
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedAnswer === currentQuestion.correctAnswer) {
        score++;
        button.classList.add("correct");
    } else {
        button.classList.add("incorrect");
    }

    scoreDisplay.textContent = `Score: ${score}`;

    const answerButtons = answerContainer.querySelectorAll(".answer-btn");

    for (const answerButton of answerButtons) {
        answerButton.disabled = true;

        if (answerButton.textContent === currentQuestion.correctAnswer) {
            answerButton.classList.add("correct");
        }
    }
}