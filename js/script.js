const allQuestions = [
      {
        topic: "HTML",
        question: "Which tag creates the largest heading?",
        options: ["<h6>", "<h1>", "<head>", "<header>"], correctAnswer: 1
      },
      {
        topic: "HTML",
        question: "Which attribute gives an image alternative text?",
        options: ["title", "src", "alt", "name"], correctAnswer: 2
      },
      {
        topic: "HTML",
        question: "Which semantic element holds the main navigation links?",
        options: ["<nav>", "<menu>", "<section>", "<links>"], correctAnswer: 0
      },
      {
        topic: "HTML",
        question: "Which is the correct way to create a hyperlink?",
        options: ["<a src=\"url\">Text</a>", "<link href=\"url\">Text</link>", "<a href=\"url\">Text</a>", "<href=\"url\">Text</href>"], correctAnswer: 2
      },
      {
        topic: "HTML",
        question: "Which input type hides the characters being typed?",
        options: ["hidden", "password", "secret", "text"], correctAnswer: 1
      },

      {
        topic: "CSS",
        question: "Which property changes the text color?",
        options: ["font-color", "text-color", "color", "fill"], correctAnswer: 2
      },
      {
        topic: "CSS",
        question: "Which selector targets elements with class “box”?",
        options: ["#box", ".box", "box", "*box"], correctAnswer: 1
      },
      {
        topic: "CSS",
        question: "What is the default value of the position property?",
        options: ["relative", "absolute", "fixed", "static"], correctAnswer: 3
      },
      {
        topic: "CSS",
        question: "Which declaration turns an element into a flex container?",
        options: ["display: flex;", "flex: container;", "position: flex;", "float: flex;"], correctAnswer: 0
      },
      {
        topic: "CSS",
        question: "Which box-model property adds space inside the border?",
        options: ["margin", "padding", "gap", "outline"], correctAnswer: 1
      },

      {
        topic: "Bootstrap",
        question: "Which class creates a responsive fixed-width container?",
        options: [".wrapper", ".box", ".container", ".grid"], correctAnswer: 2
      },
      {
        topic: "Bootstrap",
        question: "How many columns does the Bootstrap grid have?",
        options: ["8", "10", "12", "16"], correctAnswer: 2
      },
      {
        topic: "Bootstrap",
        question: "Which classes style a standard blue button?",
        options: ["btn btn-primary", "button blue", "btn-blue", "bs-button"], correctAnswer: 0
      },
      {
        topic: "Bootstrap",
        question: "Which class hides an element on every screen size?",
        options: ["hidden", "invisible", "d-hide", "d-none"], correctAnswer: 3
      },
      {
        topic: "Bootstrap",
        question: "Which class adds zebra stripes to a table?",
        options: ["table-zebra", "table-striped", "table-lines", "table-alt"], correctAnswer: 1
      },

      {
        topic: "Media Queries",
        question: "Which rule starts a media query?",
        options: ["@media", "@query", "@screen", "@responsive"], correctAnswer: 0
      },
      {
        topic: "Media Queries",
        question: "Which query targets screens up to 768px wide?",
        options: ["@media (width: 768px)", "@media (min-width: 768px)", "@media (max-width: 768px)", "@media (screen: 768px)"], correctAnswer: 2
      },
      {
        topic: "Media Queries",
        question: "Which meta tag makes a page scale properly on mobile?",
        options: ["viewport", "responsive", "device", "scale"], correctAnswer: 0
      },
      {
        topic: "Media Queries",
        question: "Designing for small screens first and then enlarging is called…",
        options: ["Desktop-first", "Mobile-first", "Grid-first", "Fluid-only"], correctAnswer: 1
      },
      {
        topic: "Media Queries",
        question: "Which media feature checks portrait or landscape mode?",
        options: ["aspect", "direction", "orientation", "layout"], correctAnswer: 2
      },

      {
        topic: "JavaScript",
        question: "Which keyword declares a block-scoped variable that can’t be reassigned?",
        options: ["var", "let", "const", "static"], correctAnswer: 2
      },
      {
        topic: "JavaScript",
        question: "What does typeof null return?",
        options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], correctAnswer: 2
      },
      {
        topic: "JavaScript",
        question: "Which array method adds an item to the end?",
        options: ["push()", "pop()", "shift()", "unshift()"], correctAnswer: 0
      },
      {
        topic: "JavaScript",
        question: "What does the === operator compare?",
        options: ["Value only", "Type only", "Reference only", "Value and type"], correctAnswer: 3
      },
      {
        topic: "JavaScript",
        question: "Which method selects an element by its id?",
        options: ["document.query(id)", "document.getElementById()", "document.getElement()", "document.selectId()"], correctAnswer: 1
      }
    ];

const secondsForEachQuestion = 30;
const totalQuizSeconds = allQuestions.length * secondsForEachQuestion;
const optionLetters = ["A", "B", "C", "D"];

let currentQuestionNumber = 0;
let secondsLeftForQuestion = secondsForEachQuestion;
let countdownTimer;
let selectedAnswers = [];
let quizStartTime = 0;

function showPage(pageId) {
    let screens = document.getElementsByClassName("screen");

    for (let i = 0; i < screens.length; i++) {
        screens[i].classList.remove("active");
    }

    document.getElementById(pageId).classList.add("active");
    window.scrollTo(0, 0);
}

function startQuiz() {
    currentQuestionNumber = 0;
    selectedAnswers = [];

    for (let i = 0; i < allQuestions.length; i++) {
        selectedAnswers[i] = null;
    }

    quizStartTime = Date.now();

    showPage("quiz");
    showQuestion();
}

function showQuestion() {
    let question = allQuestions[currentQuestionNumber];

    document.getElementById("qCount").textContent =
        "Question " + (currentQuestionNumber + 1) + " of " + allQuestions.length;

    document.getElementById("topic").textContent = question.topic;
    document.getElementById("qText").textContent = question.question;

    let optionsArea = document.getElementById("opts");
    optionsArea.innerHTML = "";

    // Create buttons for all four options
    for (let i = 0; i < question.options.length; i++) {
        let optionButton = document.createElement("button");
        optionButton.className = "opt";

        let letter = document.createElement("span");
        letter.className = "k";
        letter.textContent = optionLetters[i];

        let optionText = document.createElement("code");
        optionText.textContent = question.options[i];

        optionButton.appendChild(letter);
        optionButton.appendChild(optionText);

        optionButton.onclick = function () {
            selectedAnswers[currentQuestionNumber] = i;

            let buttons = optionsArea.getElementsByClassName("opt");

            for (let j = 0; j < buttons.length; j++) {
                buttons[j].classList.remove("sel");
            }

            optionButton.classList.add("sel");
        };

        optionsArea.appendChild(optionButton);
    }
    if (currentQuestionNumber === allQuestions.length - 1) {
        document.getElementById("actionBtn").textContent = "Submit quiz";
    } else {
        document.getElementById("actionBtn").textContent = "Next question";
    }

    secondsLeftForQuestion = secondsForEachQuestion;
    updateTimerAndProgressBars(true);

    clearInterval(countdownTimer);
    countdownTimer = setInterval(oneSecondPassed, 1000);
}

function updateTimerAndProgressBars(resetBar) {
    let secondsUsed = (currentQuestionNumber * secondsForEachQuestion) +
        (secondsForEachQuestion - secondsLeftForQuestion);

    let totalSecondsLeft = totalQuizSeconds - secondsUsed;
    let minutes = Math.floor(totalSecondsLeft / 60);
    let seconds = totalSecondsLeft % 60;

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    document.getElementById("totalLeft").textContent = minutes + ":" + seconds;

    document.getElementById("totalBar").style.width =
        (secondsUsed / totalQuizSeconds * 100) + "%";

    let questionBar = document.getElementById("qBar");

    if (resetBar) {
        questionBar.style.transition = "none";
        questionBar.style.width = "100%";
        questionBar.offsetWidth;
        questionBar.style.transition = "";
    } else {
        questionBar.style.width =
            (secondsLeftForQuestion / secondsForEachQuestion * 100) + "%";
    }

    if (secondsLeftForQuestion <= 5) {
        questionBar.style.background = "var(--bad)";
    } else if (secondsLeftForQuestion <= 10) {
        questionBar.style.background = "var(--warn)";
    } else {
        questionBar.style.background = "var(--ok)";
    }

    document.getElementById("secs").textContent = secondsLeftForQuestion + "s";
}

function oneSecondPassed() {
    secondsLeftForQuestion--;

    updateTimerAndProgressBars(false);

    if (secondsLeftForQuestion <= 0) {
        goToNextQuestion();
    }
}

function goToNextQuestion() {
    clearInterval(countdownTimer);

    if (currentQuestionNumber === allQuestions.length - 1) {
        showResultPage();
    } else {
        currentQuestionNumber++;
        showQuestion();
    }
}

function showResultPage() {
    clearInterval(countdownTimer);
    document.getElementById("totalBar").style.width = "100%";

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < allQuestions.length; i++) {
        if (selectedAnswers[i] === null) {
            skippedCount++;
        } else if (selectedAnswers[i] === allQuestions[i].correctAnswer) {
            correctCount++;
        } else {
            wrongCount++;
        }
    }

    let percentage = Math.round((correctCount / allQuestions.length) * 100);

    let message = "Keep learning and give it another go.";

    if (percentage >= 80) {
        message = "Excellent work. You know your front-end basics well.";
    } else if (percentage >= 60) {
        message = "Good job. A little more practice and you’ll master it.";
    } else if (percentage >= 40) {
        message = "Not bad. Revisit the topics you missed and try again.";
    }

    // Calculate how long the user took
    let timeTaken = Math.round((Date.now() - quizStartTime) / 1000);
    let timeMinutes = Math.floor(timeTaken / 60);
    let timeSeconds = timeTaken % 60;

    if (timeMinutes < 10) {
        timeMinutes = "0" + timeMinutes;
    }

    if (timeSeconds < 10) {
        timeSeconds = "0" + timeSeconds;
    }

    document.getElementById("ring").style.setProperty("--p", percentage);
    document.getElementById("pct").textContent = percentage + "%";

    document.getElementById("rOk").textContent = correctCount;
    document.getElementById("rBad").textContent = wrongCount;
    document.getElementById("rSkip").textContent = skippedCount;

    document.getElementById("rTitle").textContent =
        "You scored " + correctCount + " out of " + allQuestions.length;

    document.getElementById("rMsg").textContent = message;
    document.getElementById("rTime").textContent =
        "Time taken: " + timeMinutes + ":" + timeSeconds;

    showPage("result");
}

document.getElementById("startBtn").onclick = startQuiz;
document.getElementById("actionBtn").onclick = goToNextQuestion;
document.getElementById("retryBtn").onclick = startQuiz;
