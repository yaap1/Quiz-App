console.log("JavaScript loaded successfully");

// Quiz state
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timeLeft = 60;
let timerInterval;
let selectedCategory = "All Categories";
let selectedDifficulty = "All";
let selectedTimeLimit = 60;
let quizHistory = JSON.parse(localStorage.getItem("quizHistory")) || [];
let accuracyChart = null;
let categoryChart = null;
let difficultyChart = null;
let selectedSource = "local";

// Screen elements
const startScreen = document.getElementById("start-screen");
const questionScreen = document.getElementById("question-screen");
const resultsScreen = document.getElementById("results-screen");
const categoryCards = document.querySelectorAll(".category-card");
const difficultyButtons = document.querySelectorAll(".difficulty-btn");
const questionCountSelect = document.getElementById("question-count");
const timeLimitSelect = document.getElementById("time-limit");
const sourceCards = document.querySelectorAll(".source-card");
const categoryContainer = document.getElementById("category-container");
const categoryHeading = document.getElementById("category-heading");

// Button elements
const startBtn = document.getElementById("start-btn");
const nextQuestionBtn = document.getElementById("next-question-btn");
const restartBtn = document.getElementById("restart-btn");

//stats screen
const statsScreen = document.getElementById("stats-screen");

const viewStatsBtn = document.getElementById("view-stats-btn");
const backToQuizBtn = document.getElementById("back-to-quiz-btn");
const clearHistoryBtn = document.getElementById("clear-history-btn");

const totalQuizzes = document.getElementById("total-quizzes");
const bestAccuracy = document.getElementById("best-accuracy");
const averageAccuracy = document.getElementById("average-accuracy");
const historyList = document.getElementById("history-list");

// Question elements
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answer-container");
const scoreDisplay = document.getElementById("score-display");
const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

// Results elements
const finalScore = document.getElementById("final-score");
const resultsList = document.getElementById("results-list");

startBtn.addEventListener("click", async function() {
    const controls = startScreen.querySelectorAll("button, select");

    controls.forEach(control => {
        control.disabled = true;
    });

    startBtn.textContent = "Loading questions...";

    try {
        await loadQuestions();
        shuffleQuestions();

        const selectedCount = questionCountSelect.value;
        selectedTimeLimit = Number(timeLimitSelect.value);

        if (selectedCount !== "All") {
            questions = questions.slice(0, Number(selectedCount));
        }

        startScreen.classList.add("hidden");
        questionScreen.classList.remove("hidden");

        displayQuestion();

    } catch (error) {
        console.error(error);

        if (error instanceof TypeError) {
            alert(
                "Unable to connect. Check your internet connection or try Built-in Questions."
            );
        } else {
            alert(error.message);
        }

    } finally {
        controls.forEach(control => {
            control.disabled = false;
        });

        startBtn.textContent = "Start Quiz";
    }
});

nextQuestionBtn.addEventListener("click", function() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        questionScreen.classList.add("hidden");
        resultsScreen.classList.remove("hidden");
        displayResults();
    }
});

async function loadQuestions() {
    if (selectedSource === "online") {
        const apiQuestions = await loadOnlineQuestions();

        questions = transformOnlineQuestions(apiQuestions);

    } else {
        const response = await fetch("questions.json");

        if (!response.ok) {
            throw new Error("Failed to load questions");
        }

        const allQuestions = await response.json();

        questions = allQuestions.filter(question => {
            const matchesCategory =
                selectedCategory === "All Categories" ||
                question.category === selectedCategory;

            const matchesDifficulty =
                selectedDifficulty === "All" ||
                question.difficulty === selectedDifficulty;

            return matchesCategory && matchesDifficulty;
        });
    }

    if (questions.length === 0) {
        throw new Error("No questions available");
    }
}

function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionText.textContent = currentQuestion.question;

    // Clear the answer container
    answerContainer.innerHTML = "";

    nextQuestionBtn.disabled = true;

    for (const option of currentQuestion.options) {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("answer-btn");

        button.addEventListener("click", function() {
            checkAnswer(option, button);
        });

        answerContainer.appendChild(button);
    }

    startTimer();

    progressBar.style.width = `${progress}%`;
}

function checkAnswer(selectedAnswer, button) {
    clearInterval(timerInterval);

    const currentQuestion = questions[currentQuestionIndex];

    userAnswers.push({
        question: currentQuestion.question,
        selectedAnswer: selectedAnswer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect: selectedAnswer === currentQuestion.correctAnswer
    });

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

    nextQuestionBtn.disabled = false;
}

function displayResults() {
    saveQuizResult();

    finalScore.textContent = `Your Score: ${score}/${questions.length}`;

    resultsList.innerHTML = "";

    for (const answer of userAnswers) {
        const result = document.createElement("div");
        result.classList.add("result-item");

        const question = document.createElement("h3");
        question.textContent = answer.question;

        const selected = document.createElement("p");
        selected.textContent = `Your answer: ${answer.selectedAnswer}`;

        const correct = document.createElement("p");
        correct.textContent = `Correct answer: ${answer.correctAnswer}`;

        if (answer.isCorrect) {
            result.classList.add("result-correct");
        } else {
            result.classList.add("result-incorrect");
        }

        result.appendChild(question);
        result.appendChild(selected);
        result.appendChild(correct);

        resultsList.appendChild(result);
    }
}

function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    scoreDisplay.textContent = "Score: 0";
    resultsList.innerHTML = "";
}

restartBtn.addEventListener("click", function() {
    resetQuiz();
    resultsScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
});

function startTimer() {
    clearInterval(timerInterval);

    if (selectedTimeLimit === 0) {
        timerDisplay.textContent = "Untimed";
        return;
    }

    timeLeft = selectedTimeLimit;

    timerDisplay.textContent = `Time remaining: ${timeLeft}s`;

    timerInterval = setInterval(function() {
        timeLeft--;

        timerDisplay.textContent = `Time remaining: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    const currentQuestion = questions[currentQuestionIndex];

    score--;

    userAnswers.push({
        question: currentQuestion.question,
        selectedAnswer: "Time expired",
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect: false
    });

    scoreDisplay.textContent = `Score: ${score}`;

    nextQuestionBtn.disabled = false;
    nextQuestionBtn.click();
}

function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        const temp = questions[i];
        questions[i] = questions[j];
        questions[j] = temp;
    }
}

categoryCards.forEach(card => {
    card.addEventListener("click", function() {

        categoryCards.forEach(c => {
            c.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedCategory = card.dataset.category;

        console.log(selectedCategory);
    });
});

difficultyButtons.forEach(button => {
    button.addEventListener("click", function() {

        difficultyButtons.forEach(b => {
            b.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedDifficulty = button.dataset.difficulty;

        console.log(selectedDifficulty);
    });
});

function saveQuizResult() {
    const correctAnswers = userAnswers.filter(
        answer => answer.isCorrect
    ).length;

    const accuracy = Math.round(
        (correctAnswers / questions.length) * 100
    );

    const quizResult = {
        category: selectedSource === "online"
            ? "Computer Trivia"
            : selectedCategory,
        source: selectedSource,
        difficulty: selectedDifficulty,
        score: score,
        correctAnswers: correctAnswers,
        totalQuestions: questions.length,
        accuracy: accuracy,
        timeLimit: selectedTimeLimit,
        date: new Date().toISOString()
    };

    quizHistory.push(quizResult);

    localStorage.setItem(
        "quizHistory",
        JSON.stringify(quizHistory)
    );
}

viewStatsBtn.addEventListener("click", function() {
    startScreen.classList.add("hidden");
    statsScreen.classList.remove("hidden");

    displayStatistics();
    displayHistory();
    displayAccuracyChart();
    displayCategoryChart();
    displayDifficultyChart();
});

backToQuizBtn.addEventListener("click", function() {
    statsScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
});

function displayStatistics() {
    totalQuizzes.textContent = quizHistory.length;

    if (quizHistory.length === 0) {
        bestAccuracy.textContent = "0%";
        averageAccuracy.textContent = "0%";
        return;
    }

    const accuracies = quizHistory.map(
        quiz => quiz.accuracy
    );

    const best = Math.max(...accuracies);

    const average = Math.round(
        accuracies.reduce((sum, accuracy) =>
            sum + accuracy, 0
        ) / accuracies.length
    );

    bestAccuracy.textContent = `${best}%`;
    averageAccuracy.textContent = `${average}%`;
}

function displayHistory() {
    historyList.innerHTML = "";

    if (quizHistory.length === 0) {
        historyList.textContent = "No quizzes completed yet.";
        return;
    }

    const recentQuizzes = [...quizHistory].reverse();

    for (const quiz of recentQuizzes) {
        const item = document.createElement("div");
        item.classList.add("history-item");

        const details = document.createElement("div");

        const category = document.createElement("h3");
        category.textContent = quiz.category;

        const difficulty = document.createElement("p");
        difficulty.textContent =
            `${quiz.difficulty} difficulty · ${quiz.totalQuestions} questions`;

        const date = document.createElement("p");
        date.textContent = new Date(quiz.date).toLocaleDateString();

        details.appendChild(category);
        details.appendChild(difficulty);
        details.appendChild(date);

        const scoreSection = document.createElement("div");
        scoreSection.classList.add("history-score");

        const score = document.createElement("h3");
        score.textContent = `${quiz.score}/${quiz.totalQuestions}`;

        const accuracy = document.createElement("p");
        accuracy.textContent = `${quiz.accuracy}% accuracy`;

        scoreSection.appendChild(score);
        scoreSection.appendChild(accuracy);

        item.appendChild(details);
        item.appendChild(scoreSection);

        historyList.appendChild(item);
    }
}

clearHistoryBtn.addEventListener("click", function() {
    const confirmed = confirm(
        "Are you sure you want to clear your quiz history? This cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    quizHistory = [];

    localStorage.removeItem("quizHistory");

    displayStatistics();
    displayHistory();
    displayAccuracyChart();
    displayCategoryChart();
    displayDifficultyChart();
});

function displayAccuracyChart() {
    const labels = quizHistory.map(
        (quiz, index) => `Quiz ${index + 1}`
    );

    const accuracies = quizHistory.map(
        quiz => quiz.accuracy
    );

    if (accuracyChart !== null) {
        accuracyChart.destroy();
    }

    accuracyChart = new Chart(
        document.getElementById("accuracy-chart"),
        {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Accuracy (%)",
                    data: accuracies,
                    borderColor: "#2563eb",
                    backgroundColor: "rgba(37, 99, 235, 0.1)",
                    fill: true,
                    tension: 0.3,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: "#2563eb"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: value => `${value}%`
                        }
                    }
                }
            }
        }
    );
}

function displayCategoryChart() {
    const categories = [
        "All Categories",
        "Data Structures",
        "Algorithms",
        "Java",
        "Python",
        "Computer Trivia"
    ];

    const averages = calculateAverageAccuracy(
        "category", categories
    );

    if (categoryChart !== null) {
        categoryChart.destroy();
    }

    categoryChart = new Chart(
        document.getElementById("category-chart"),
        {
            type: "bar",
            data: {
                labels: categories,
                datasets: [{
                    label: "Average Accuracy (%)",
                    data: averages,
                    backgroundColor: [
                        "#64748b",
                        "#2563eb",
                        "#8b5cf6",
                        "#f59e0b",
                        "#10b981",
                        "#ec4899"
                    ],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: value => `${value}%`
                        }
                    }
                }
            }
        }
    );
}

function displayDifficultyChart() {
    const difficulties = ["All", "Easy", "Medium", "Hard"];

    const averages = calculateAverageAccuracy(
        "difficulty", difficulties
    );

    if (difficultyChart !== null) {
        difficultyChart.destroy();
    }

    difficultyChart = new Chart(
        document.getElementById("difficulty-chart"),
        {
            type: "bar",
            data: {
                labels: difficulties,
                datasets: [{
                    label: "Average Accuracy (%)",
                    data: averages,
                    backgroundColor: [
                        "#64748b",
                        "#16a34a",
                        "#f59e0b",
                        "#dc2626"
                    ],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: value => `${value}%`
                        }
                    }
                }
            }
        }
    );
}

function calculateAverageAccuracy(property, values) {
    return values.map(value => {
        const matchingQuizzes = quizHistory.filter(
            quiz => quiz[property] === value
        );

        if (matchingQuizzes.length === 0) {
            return null;
        }

        const totalAccuracy = matchingQuizzes.reduce(
            (sum, quiz) => sum + quiz.accuracy, 0
        );

        return Math.round(
            totalAccuracy / matchingQuizzes.length
        );
    });
}

sourceCards.forEach(card => {
    card.addEventListener("click", function() {
        sourceCards.forEach(c => {
            c.classList.remove("selected");
        });

        card.classList.add("selected");
        selectedSource = card.dataset.source;

        if (selectedSource === "online") {
            categoryContainer.style.display = "none";
            categoryHeading.style.display = "none";

            questionCountSelect.querySelector(
                'option[value="All"]'
            ).textContent = "50 (maximum)";

        } else {
            categoryContainer.style.display = "";
            categoryHeading.style.display = "";

            questionCountSelect.querySelector(
                'option[value="All"]'
            ).textContent = "All";
        }

        console.log(selectedSource);
    });
});

async function loadOnlineQuestions() {
    const selectedCount = questionCountSelect.value;

    const amount = selectedCount === "All"
        ? 50
        : Number(selectedCount);

    const url = new URL("https://opentdb.com/api.php");

    url.searchParams.set("amount", amount);
    url.searchParams.set("category", 18);
    url.searchParams.set("type", "multiple");

    if (selectedDifficulty !== "All") {
        url.searchParams.set(
            "difficulty",
            selectedDifficulty.toLowerCase()
        );
    }

    const response = await fetch(url);

    if (response.status === 429) {
        throw new Error(
            "Too many requests. Please wait a few seconds and try again."
        );
    }

    if (!response.ok) {
        throw new Error(
            "Unable to connect to the question service."
        );
    }

    const data = await response.json();

    switch (data.response_code) {
        case 0:
            return data.results;

        case 1:
            throw new Error(
                "Not enough questions available. Try fewer questions or a different difficulty."
            );

        case 5:
            throw new Error(
                "Too many requests. Please wait a few seconds and try again."
            );

        default:
            throw new Error(
                "Unable to retrieve online questions."
            );
    }
}

function decodeHTML(text) {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = text;
    return textarea.value;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function transformOnlineQuestions(apiQuestions) {
    return apiQuestions.map(question => {
        const correctAnswer = decodeHTML(
            question.correct_answer
        );

        const incorrectAnswers = question.incorrect_answers.map(
            answer => decodeHTML(answer)
        );

        const options = shuffleArray([
            correctAnswer,
            ...incorrectAnswers
        ]);

        return {
            question: decodeHTML(question.question),
            correctAnswer: correctAnswer,
            options: options,
            difficulty: question.difficulty.charAt(0).toUpperCase()
                + question.difficulty.slice(1),
            category: "Computer Trivia"
        };
    });
}