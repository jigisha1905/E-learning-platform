/*const API_URL = "http://localhost:5000/api/quiz";

// URL params
const params = new URLSearchParams(window.location.search);
const subjectId = params.get("subjectId");
const topicIndex = params.get("index");

let quizData = [];
let selectedAnswers = [];

// 🔒 One attempt check
const attemptKey = `quiz_${subjectId}_${topicIndex}`;

if (localStorage.getItem(attemptKey)) {
    alert("You already attempted this quiz!");
    window.location.href = "dashboard.html";
}

// 🔹 Fetch quiz
async function fetchQuiz() {
    try {
        const res = await fetch(`${API_URL}/${subjectId}/${topicIndex}`);
        const data = await res.json();

        quizData = data.questions;
        renderQuiz();

    } catch (err) {
        console.error(err);
    }
}

// 🔹 Render quiz
function renderQuiz() {

    const container = document.getElementById("quizContainer");
    container.innerHTML = "";

    quizData.forEach((q, qIndex) => {

        let optionsHTML = "";

        q.options.forEach((opt, optIndex) => {
            optionsHTML += `
                <div class="option"
                     onclick="selectOption(${qIndex}, ${optIndex}, this)">
                    ${opt}
                </div>
            `;
        });

        container.innerHTML += `
            <div class="mb-4">
                <h5>${qIndex + 1}. ${q.question}</h5>
                ${optionsHTML}
            </div>
        `;
    });
}

// 🔹 Select option
function selectOption(qIndex, optIndex, element) {

    const options = element.parentElement.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");

    selectedAnswers[qIndex] = optIndex;
}

// 🔹 Submit quiz
document.getElementById("submitBtn").addEventListener("click", () => {

    if (selectedAnswers.length !== quizData.length) {
        alert("Attempt all questions!");
        return;
    }

    let score = 0;

    quizData.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
            score++;
        }
    });

    const percentage = ((score / quizData.length) * 100).toFixed(2);

    showResult(score, percentage);

    // 🔒 Save attempt
    localStorage.setItem(attemptKey, "done");
});

// 🔹 Show result
function showResult(score, percentage) {

    document.getElementById("submitBtn").style.display = "none";

    const resultBox = document.getElementById("resultBox");

    resultBox.innerHTML = `
        <h4 class="fw-bold">Your Score: ${score}/${quizData.length}</h4>
        <h5 class="mt-2">Percentage: ${percentage}%</h5>

        <button class="btn btn-success mt-3"
            onclick="goNext()">
            Go to Next Topic →
        </button>
    `;
}

// 🔹 Next topic
function goNext() {
    window.location.href =
        `topic.html?subjectId=${subjectId}&index=${parseInt(topicIndex) + 1}`;
}

// INIT
fetchQuiz();*/
const API_URL = "http://localhost:5000/api/quiz";

// URL params
const params = new URLSearchParams(window.location.search);
const subjectId = params.get("subjectId");
const topicIndex = params.get("index");
const courseId = params.get("courseId"); // ✅ FIX

let quizData = [];
let selectedAnswers = [];

// 🔒 One attempt
const attemptKey = `quiz_${subjectId}_${topicIndex}`;

// ❌ FIXED redirect
if (localStorage.getItem(attemptKey)) {
    window.location.href =
        `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex}`;
}

// 🔹 Fetch quiz
async function fetchQuiz() {
    try {
        const res = await fetch(`${API_URL}/${subjectId}/${topicIndex}`);
        const data = await res.json();

        quizData = data.questions;
        renderQuiz();

    } catch (err) {
        console.error(err);
    }
}

// 🔹 Render quiz
function renderQuiz() {
    const container = document.getElementById("quizContainer");
    container.innerHTML = "";

    quizData.forEach((q, qIndex) => {

        let optionsHTML = "";

        q.options.forEach((opt, optIndex) => {
            optionsHTML += `
                <div class="option"
                     onclick="selectOption(${qIndex}, ${optIndex}, this)">
                    ${opt}
                </div>
            `;
        });

        container.innerHTML += `
            <div class="mb-4">
                <h5>${qIndex + 1}. ${q.question}</h5>
                ${optionsHTML}
            </div>
        `;
    });
}

// 🔹 Select option
function selectOption(qIndex, optIndex, element) {

    const options = element.parentElement.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");

    selectedAnswers[qIndex] = optIndex;
}

// 🔹 Submit quiz
document.getElementById("submitBtn").addEventListener("click", async () => {

    if (selectedAnswers.length !== quizData.length) {
        alert("Attempt all questions!");
        return;
    }

    let score = 0;

    quizData.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
            score++;
        }
    });

    const percentage = ((score / quizData.length) * 100).toFixed(2);

    showResult(score, percentage);

    // ✅ Mark quiz done in localStorage
    localStorage.setItem(`quiz_${subjectId}_${topicIndex}`, "done");

    // ✅ Immediately update progress in backend AND localStorage
    try {
        const userId = localStorage.getItem("userId");
        const res = await fetch(`http://localhost:5000/api/progress/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, courseId, subjectId, topicIndex: parseInt(topicIndex) })
        });

        const data = await res.json();
        console.log("Progress updated:", data);

        // ✅ Also merge into localStorage progressMap for dashboard
        let localProgress = JSON.parse(localStorage.getItem(`progress_${courseId}_${subjectId}`) || "[]");
        if (!localProgress.includes(parseInt(topicIndex))) {
            localProgress.push(parseInt(topicIndex));
            localStorage.setItem(`progress_${courseId}_${subjectId}`, JSON.stringify(localProgress));
        }

    } catch (err) {
        console.error("Failed to update progress:", err);
    }

});
// 🔹 Show result
function showResult(score, percentage) {

    document.getElementById("submitBtn").style.display = "none";

    const resultBox = document.getElementById("resultBox");

    resultBox.innerHTML = `
        <h4 class="fw-bold">Your Score: ${score}/${quizData.length}</h4>
        <h5 class="mt-2">Percentage: ${percentage}%</h5>

        <button class="btn btn-success mt-3"
            onclick="goNext()">
            Go to Next Topic →
        </button>
    `;
}

function goNext() {
    window.location.href =
        `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${parseInt(topicIndex) + 1}`;
}

// INIT
fetchQuiz();