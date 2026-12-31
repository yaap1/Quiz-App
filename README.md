# Quiz App

An interactive, browser-based computer science quiz application built using vanilla JavaScript, HTML, and CSS.

## Live Demo

[Play the Quiz](https://yaap1.github.io/Quiz-App/)

## Features

- Dynamic question loading from a JSON file
- Instant answer validation with visual feedback
- Real-time score tracking
- 60-second countdown timer for each question
- Automatic question advancement and point deduction on timeout
- Randomized question order using the Fisher–Yates shuffle algorithm
- Dynamic progress bar
- Detailed results with correct and incorrect answers
- Quiz restart functionality
- Error handling for failed question requests
- Responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JSON
- Git and GitHub

## Project Structure

quiz-app/
├── index.html
├── style.css
├── script.js
├── questions.json
└── README.md

## Getting Started

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open index.html using Live Server.

## Technical Implementation

The application uses asynchronous JavaScript and the Fetch API to load questions from a JSON file. Questions and answer buttons are dynamically rendered through DOM manipulation.

The Fisher–Yates shuffle algorithm randomizes questions in O(n) time and O(1) auxiliary space.

Application state tracks the current question, score, submitted answers, and countdown timer throughout each quiz session.

## Future Improvements

- Multiple quiz categories
- Difficulty levels
- External question API integration
- Persistent high scores
- User-created quizzes

## Author

Ohemaa Yaa Premuh

## Project Inspiration

Inspired by the roadmap.sh Quiz App project.

https://roadmap.sh/projects/quiz-app