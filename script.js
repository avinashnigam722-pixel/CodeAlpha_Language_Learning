const words = [
    {
        word: "Beautiful",
        meaning: "सुंदर",
        example: "She has a beautiful smile."
    },
    {
        word: "Brave",
        meaning: "बहादुर",
        example: "The brave boy helped everyone."
    },
    {
        word: "Honest",
        meaning: "ईमानदार",
        example: "Always be honest."
    },
    {
        word: "Knowledge",
        meaning: "ज्ञान",
        example: "Knowledge is power."
    },
    {
        word: "Improve",
        meaning: "सुधारना",
        example: "I want to improve my English."
    },
    {
        word: "Confidence",
        meaning: "आत्मविश्वास",
        example: "Speak with confidence."
    },
    {
        word: "Success",
        meaning: "सफलता",
        example: "Hard work leads to success."
    },
    {
        word: "Journey",
        meaning: "यात्रा",
        example: "Life is a beautiful journey."
    }
];

let wordIndex = 0;
let learnedWords = new Set();

function showWord() {
    const current = words[wordIndex];

    document.getElementById("word").textContent = current.word;
    document.getElementById("meaning").textContent = current.meaning;
    document.getElementById("example").textContent = current.example;

    learnedWords.add(wordIndex);
    updateProgress();
}

function nextWord() {
    wordIndex = (wordIndex + 1) % words.length;
    showWord();
}

function previousWord() {
    wordIndex = (wordIndex - 1 + words.length) % words.length;
    showWord();
}

function speakWord() {
    const speech = new SpeechSynthesisUtterance(words[wordIndex].word);
    speech.lang = "en-US";
    speech.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}

function updateProgress() {
    const percentage = Math.round(
        (learnedWords.size / words.length) * 100
    );

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}


// QUIZ SECTION

const questions = [
    {
        question: 'What is the Hindi meaning of "Happy"?',
        options: ["दुखी", "खुश", "गुस्सा", "डर"],
        answer: "खुश"
    },
    {
        question: 'What is the Hindi meaning of "Brave"?',
        options: ["कमजोर", "डरपोक", "बहादुर", "आलसी"],
        answer: "बहादुर"
    },
    {
        question: 'What is the Hindi meaning of "Honest"?',
        options: ["ईमानदार", "चालाक", "गुस्सैल", "सुंदर"],
        answer: "ईमानदार"
    },
    {
        question: 'What is the Hindi meaning of "Knowledge"?',
        options: ["पैसा", "ज्ञान", "समय", "खेल"],
        answer: "ज्ञान"
    },
    {
        question: 'What is the Hindi meaning of "Success"?',
        options: ["असफलता", "मेहनत", "सफलता", "मुश्किल"],
        answer: "सफलता"
    }
];

let questionIndex = 0;
let score = 0;
let answered = false;

function showQuestion() {
    answered = false;

    const current = questions[questionIndex];

    document.getElementById("question").textContent =
        current.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextQuiz").disabled = true;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;

        button.onclick = () => checkAnswer(option, button);

        optionsDiv.appendChild(button);
    });
}

function checkAnswer(selected, clickedButton) {
    if (answered) return;

    answered = true;

    const current = questions[questionIndex];
    const buttons = document.querySelectorAll(".options button");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === current.answer) {
            button.classList.add("correct");
        }
    });

    if (selected === current.answer) {
        score++;

        document.getElementById("feedback").textContent =
            "✅ Correct Answer! Well Done!";

    } else {
        clickedButton.classList.add("wrong");

        document.getElementById("feedback").textContent =
            "❌ Wrong Answer! Correct answer: " + current.answer;
    }

    document.getElementById("score").textContent =
        "Score: " + score + " / " + questions.length;

    document.getElementById("nextQuiz").disabled = false;
}

function nextQuestion() {
    questionIndex++;

    if (questionIndex >= questions.length) {
        document.getElementById("question").textContent =
            "🎉 Quiz Completed!";

        document.getElementById("options").innerHTML = "";

        document.getElementById("feedback").textContent =
            "Your Final Score: " + score + " / " + questions.length;

        document.getElementById("nextQuiz").textContent =
            "Restart Quiz";

        document.getElementById("nextQuiz").onclick = restartQuiz;

        document.getElementById("nextQuiz").disabled = false;

        return;
    }

    showQuestion();
}

function restartQuiz() {
    questionIndex = 0;
    score = 0;

    document.getElementById("score").textContent = "Score: 0 / 5";

    document.getElementById("nextQuiz").textContent =
        "Next Question ➜";

    document.getElementById("nextQuiz").onclick = nextQuestion;

    showQuestion();
}


// START APP

showWord();
showQuestion();

document.getElementById("score").textContent = "Score: 0 / 5";