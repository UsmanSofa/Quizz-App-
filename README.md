# Web Development Quiz App

A browser-based quiz application that tests knowledge of HTML, CSS, Bootstrap, Media Queries, and JavaScript. The app contains 25 multiple-choice questions and provides a timed quiz experience with a score summary at the end.

## Features

- **25 questions** covering HTML, CSS, Bootstrap, Media Queries, and JavaScript.
- **30-second timer per question.** The quiz automatically moves to the next question when the timer reaches zero.
- **12-minute-30-second total quiz time**, based on 25 questions with 30 seconds available for each.
- **Question timer progress bar** that changes color as time runs low:
  - Green when more than 10 seconds remain.
  - Orange when 6–10 seconds remain.
  - Red when 5 seconds or less remain.
- **Overall quiz progress bar** and total time remaining.
- **Answer selection** with a visual highlight for the selected option.
- **Next question / Submit quiz** button. The final question displays the Submit quiz label.
- **Automatic question progression** when a question's timer expires.
- **Results summary** showing correct, wrong, and skipped answers.
- **Score percentage** with a circular score indicator and a result message.
- **Time taken** displayed when the quiz is complete.
- **Try again** button to restart the quiz.

## Technologies Used

- HTML5 — page structure and quiz screens.
- CSS3 — layout, styling, progress bars, responsive presentation, and visual effects.
- JavaScript — question data, DOM updates, answer checking, scoring, and timers.

## Project Structure

```text
Quiz App/
├── Quiz App.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── video/
│   └── Recording 2026-12-05 155447.mp4
└── README.md
```

## How to Run the Project

1. Download or extract the project folder.
2. Keep the `css`, `js`, and `video` folders in the same project folder as `Quiz App.html`.
3. Open `Quiz App.html` in a web browser.
4. Click **Start quiz** to begin.
5. Select an answer before the 30-second timer expires, or let the quiz move to the next question automatically.
6. On the final question, click **Submit quiz** or wait for its timer to finish.
7. Review your result and click **Try again** to restart.

No package installation or build command is required.

## How the JavaScript Works

### 1. Question data

The `allQuestions` array stores the quiz questions. Each question contains:
- `topic` — the subject area.
- `question` — the question text.
- `options` — the four possible answers.
- `correctAnswer` — the array position of the correct option (starting from `0`).

### 2. Starting and displaying the quiz

When the Start quiz button is clicked, `startQuiz()` resets the question number and selected answers, records the start time, displays the quiz screen, and calls `showQuestion()`.

`showQuestion()` displays the current question and its options. It also resets the question timer and starts the countdown.

### 3. Selecting an answer

`pickAnswer()` reads the selected option's index, saves it in `selectedAnswers`, removes the selected styling from the other options, and highlights the chosen option.

### 4. Question and total timers

`setInterval()` calls `oneSecondPassed()` every second. The function reduces the remaining question time and refreshes the timer and progress bars.

When the question timer reaches zero, `goToNextQuestion()` moves to the next question. `clearInterval()` stops the previous countdown before another question timer starts and when the quiz ends.

### 5. Progress indicators

`updateTimerAndProgressBars()` updates:
- The seconds remaining for the current question.
- The current question's progress bar.
- The overall quiz progress bar.
- The total quiz time remaining.

The question timer bar changes from green to orange and then red as the remaining time decreases.

### 6. Calculating and showing the result

`showResultPage()` checks the saved answers against each question's `correctAnswer` value. It counts correct, wrong, and skipped answers, calculates the percentage, determines a result message, and displays the time taken.

### 7. Restarting

The Try again button calls `startQuiz()` again. This resets the answers, question number, timer, and start time for a new attempt.

## Project Demo Video

Watch the recorded demonstration of the Quiz App:

[**▶ Watch Quiz App Demo Video**](video/Recording%202026-12-05%20155447.mp4)

> Keep the `video` folder alongside this README file. The demo link is a relative path, so it will work when the project folder structure is preserved.

## Notes

- The quiz does not allow returning to a previous question.
- A question left unanswered is counted as skipped.
- The total quiz duration is calculated from the number of questions multiplied by the time allowed per question.
