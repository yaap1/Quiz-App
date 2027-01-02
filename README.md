
# Quiz App

An interactive, browser-based computer science quiz application built using vanilla JavaScript, HTML, and CSS. The application combines customizable quizzes, external API integration, and performance analytics to help users practice programming and computer science concepts.

## Live Demo

[Play the Quiz](https://yaap1.github.io/Quiz-App/)

## Features

### Quiz Customization

- 120 built-in programming questions
- Four subject categories: Data Structures, Algorithms, Java, and Python
- Easy, Medium, Hard, and mixed difficulty levels
- Customizable question count
- Configurable time limits of 15, 30, or 60 seconds
- Untimed quiz mode
- Randomized question order using the Fisher–Yates shuffle algorithm

### Interactive Quiz Experience

- Dynamic question loading from JSON and an external REST API
- Instant answer validation with visual feedback
- Real-time score tracking
- Automatic question advancement and point deduction on timeout
- Dynamic progress bar
- Detailed results with correct and incorrect answers
- Quiz restart functionality
- Responsive user interface

### Performance Analytics

- Persistent quiz history using browser LocalStorage
- Total quizzes completed
- Best and average quiz accuracy
- Interactive performance charts powered by Chart.js
- Accuracy tracking over time
- Average accuracy by category and difficulty
- Quiz history management

### External Question API

- Integration with the Open Trivia Database REST API
- Choice between built-in programming questions and online computer trivia
- Dynamic API requests based on selected difficulty and question count
- HTML entity decoding and randomized answer ordering
- Loading states and duplicate request prevention
- Error handling for network failures, rate limits, and insufficient questions
- Integration with quiz history and performance analytics

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript (ES6+) | Quiz logic and DOM manipulation |
| JSON | Local question storage |
| Fetch API | Asynchronous data retrieval |
| REST API | External question integration |
| LocalStorage | Persistent quiz history |
| Chart.js | Performance data visualization |
| Git and GitHub | Version control |
| GitHub Pages | Application deployment |

## Project Structure

```
Quiz-App/
├── index.html
├── style.css
├── script.js
├── questions.json
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser
- Visual Studio Code (recommended)
- Live Server extension or another local HTTP server

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yaap1/Quiz-App.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Quiz-App
   ```

3. Open the project in Visual Studio Code.
4. Open `index.html` using Live Server.

Alternatively, start a local Python HTTP server:

```bash
python3 -m http.server 8000
```

Navigate to `http://localhost:8000` in your browser.

## Technical Implementation

### Question Management

The application uses asynchronous JavaScript and the Fetch API to retrieve questions from a local JSON file or the Open Trivia Database REST API. Built-in questions are dynamically filtered based on category and difficulty.

### API Integration

External questions are retrieved using dynamically constructed URL parameters. API responses are transformed into a standardized data structure compatible with the existing quiz engine, allowing both question sources to share the same rendering, scoring, and validation logic.

### Randomization

The Fisher–Yates shuffle algorithm randomizes questions and online answer options in O(n) time and O(1) auxiliary space.

### State Management

Application state tracks the current question, score, submitted answers, selected question source, quiz settings, and countdown timer throughout each session.

### Data Persistence and Visualization

Quiz results are serialized as JSON and stored in browser LocalStorage, allowing users to retain their quiz history across sessions. Historical results are aggregated to calculate performance metrics and generate interactive charts using Chart.js.

### Error Handling

Asynchronous operations use try-catch-finally blocks to handle failed requests and restore application controls. Loading states prevent duplicate requests while questions are being retrieved.

## Future Improvements

- Automated unit and integration testing
- User-created quizzes
- Question explanations
- Adaptive practice based on weaker categories
- Dark mode
- User accounts and cross-device progress synchronization

## Author

Ohemaa Yaa Premuh

## Project Inspiration

Inspired by the [roadmap.sh Quiz App project](https://roadmap.sh/projects/quiz-app).

## Third-Party Attribution

Online questions are provided by the
[Open Trivia Database](https://opentdb.com/)
under the [CC BY-SA 4.0 License](https://creativecommons.org/licenses/by-sa/4.0/).

Answer ordering is randomized and HTML entities are decoded.

Performance visualizations are powered by [Chart.js](https://www.chartjs.org/).
