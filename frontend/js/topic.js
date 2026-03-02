/*const API_URL = "http://localhost:5000/api/subjects";
const PROGRESS_API = "http://localhost:5000/api/progress";

// URL params
const params = new URLSearchParams(window.location.search);
let subjectId = params.get("subjectId");
let topicIndex = parseInt(params.get("index"));
let courseId = params.get("courseId");

// 🔥 FIX: fallback if courseId missing (quiz se wapas aate time)
if (!courseId) {
    courseId = localStorage.getItem("courseId");
} else {
    localStorage.setItem("courseId", courseId);
}

// TEMP USER
const userId = "user1";

let isCompleted = false;

// ❌ validation (NOW SAFE)
if (!subjectId || isNaN(topicIndex) || !courseId) {
    alert("Invalid navigation!");
    window.location.href = "dashboard.html";
}

// 🔹 Fetch topic
async function fetchTopic() {
    try {
        const res = await fetch(`${API_URL}/topic/${subjectId}/${topicIndex}`);

        if (!res.ok) throw new Error("Topic not found");

        const topic = await res.json();
        renderTopic(topic);

        checkQuizStatus();

    } catch (err) {
        console.error(err);
    }
}

// 🔹 Render
function renderTopic(topic) {

    document.getElementById("topicTitle").innerText = topic.title || "No Title";

    let videoId = "";

    if (topic.videoUrl?.includes("v=")) {
        videoId = topic.videoUrl.split("v=")[1].split("&")[0];
    } else if (topic.videoUrl?.includes("youtu.be/")) {
        videoId = topic.videoUrl.split("youtu.be/")[1];
    }

    if (videoId) {
        document.getElementById("videoFrame").src =
            `https://www.youtube.com/embed/${videoId}`;
    }

    document.getElementById("topicContent").innerText =
        topic.fullContent || topic.content || "No Content Available";
}

// 🔹 Quiz status
function checkQuizStatus() {

    const attemptKey = `quiz_${subjectId}_${topicIndex}`;
    const btn = document.getElementById("completeBtn");

    if (localStorage.getItem(attemptKey)) {
        isCompleted = true;

        btn.innerText = "Next Topic →";
        btn.classList.remove("btn-success");
        btn.classList.add("btn-primary");

        document.getElementById("nextBtn").disabled = false;

    } else {
        isCompleted = false;
        btn.innerText = "Mark Complete & Take Quiz";
        document.getElementById("nextBtn").disabled = true;
    }
}

// 🔹 MARK COMPLETE
async function markComplete() {
    try {
        await fetch(`${PROGRESS_API}/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, subjectId, topicIndex })
        });

        const attemptKey = `quiz_${subjectId}_${topicIndex}`;

        if (localStorage.getItem(attemptKey)) {
            window.location.href =
                `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex + 1}`;
            return;
        }

        window.location.href =
            `quiz.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex}`;

    } catch (err) {
        console.error(err);
    }
}

// 🔹 PREVIOUS
document.getElementById("prevBtn").addEventListener("click", () => {

    if (topicIndex > 0) {
        window.location.href =
            `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex - 1}`;
    } else {
        window.location.href =
            `subject.html?courseId=${courseId}`;
    }
});

// 🔹 NEXT
document.getElementById("nextBtn").addEventListener("click", () => {

    if (!isCompleted) {
        alert("⚠️ Complete topic first!");
        return;
    }

    window.location.href =
        `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex + 1}`;
});

// 🔹 BTN
document.getElementById("completeBtn").addEventListener("click", markComplete);

// INIT
fetchTopic();*/
const API_URL = "http://localhost:5000/api/subjects";
const PROGRESS_API = "http://localhost:5000/api/progress";

// URL params
const params = new URLSearchParams(window.location.search);
let subjectId = params.get("subjectId");
let topicIndex = parseInt(params.get("index"));
let courseId = params.get("courseId");

// 🔥 FIX: fallback if courseId missing
if (!courseId) {
    courseId = localStorage.getItem("courseId");
} else {
    localStorage.setItem("courseId", courseId);
}

const userId = localStorage.getItem("userId");
if (!userId) {
    alert("Please login again!");
    window.location.href = "login.html";
}

let isCompleted = false;
let totalTopics = 0;

// ❌ validation
if (!subjectId || isNaN(topicIndex) || !courseId) {
    alert("Invalid navigation!");
    window.location.href = "dashboard.html";
}

// 🔹 Fetch topic
async function fetchTopic() {
    try {

        // 🔥 GET TOTAL TOPICS FIRST
        const subjectRes = await fetch(`${API_URL}/${courseId}`);
        const subjects = await subjectRes.json();

        const currentSubject = subjects.find(s => s._id === subjectId);
        totalTopics = currentSubject?.topics?.length || 0;

        // 🔥 FIX: IF INDEX OUT OF RANGE → LAST TOPIC LOAD KARO (NOT REDIRECT)
        if (topicIndex >= totalTopics) {
            topicIndex = totalTopics - 1;
        }

        // ✅ NOW FETCH TOPIC
        const res = await fetch(`${API_URL}/topic/${subjectId}/${topicIndex}`);
        if (!res.ok) throw new Error("Topic not found");

        const topic = await res.json();
        renderTopic(topic);

        checkQuizStatus();

    } catch (err) {
        console.error(err);
    }
}

// 🔹 Render
function renderTopic(topic) {
    document.getElementById("topicTitle").innerText = topic.title || "No Title";

    let videoId = "";

    if (topic.videoUrl?.includes("v=")) {
        videoId = topic.videoUrl.split("v=")[1].split("&")[0];
    } else if (topic.videoUrl?.includes("youtu.be/")) {
        videoId = topic.videoUrl.split("youtu.be/")[1];
    }

    if (videoId) {
        document.getElementById("videoFrame").src =
            `https://www.youtube.com/embed/${videoId}`;
    }

    document.getElementById("topicContent").innerText =
        topic.fullContent || topic.content || "No Content Available";
}
// 🔹 Quiz status
function checkQuizStatus() {

    const attemptKey = `quiz_${subjectId}_${topicIndex}`;
    const btn = document.getElementById("completeBtn");

    // ✅ Fix: handle null vs "done"
    const quizDone = localStorage.getItem(attemptKey) === "done";

    if (quizDone) {
        isCompleted = true;

        btn.innerText = "Next Topic →";
        btn.classList.remove("btn-success");
        btn.classList.add("btn-primary");

        document.getElementById("nextBtn").disabled = false;

    } else {
        isCompleted = false;

        btn.innerText = "Mark Complete & Take Quiz";
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-success");

        document.getElementById("nextBtn").disabled = true;
    }
}

// 🔹 MARK COMPLETE (FIXED FLOW)
async function markComplete() {
    try {
        const attemptKey = `quiz_${subjectId}_${topicIndex}`;
        const quizDone = localStorage.getItem(attemptKey) === "done";

        // ❌ FIRST TIME → OPEN QUIZ
        if (!quizDone) {
            window.location.href =
                `quiz.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex}`;
            return;
        }

        // ✅ SAVE PROGRESS → backend
        await fetch(`${PROGRESS_API}/complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId, subjectId, topicIndex, courseId })
        });

        // ✅ ALSO UPDATE LOCALSTORAGE immediately
        let localProgress = JSON.parse(localStorage.getItem(`progress_${courseId}_${subjectId}`) || "[]");
        if (!localProgress.includes(topicIndex)) {
            localProgress.push(topicIndex);
        }
        localStorage.setItem(`progress_${courseId}_${subjectId}`, JSON.stringify(localProgress));

        // ✅ LAST TOPIC → CERTIFICATE
        if (topicIndex >= totalTopics - 1) {
            window.location.href =
                `certificate.html?courseId=${courseId}`;
            return;
        }

        // ✅ NEXT TOPIC
        window.location.href =
            `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex + 1}`;

    } catch (err) {
        console.error(err);
    }
}
        /* 🔥 LAST TOPIC → CERTIFICATE
        if (topicIndex === totalTopics - 1) {
            checkCourseCompletion();
            return;
        }*/

        

// 🔹 PREVIOUS
document.getElementById("prevBtn").addEventListener("click", () => {

    if (topicIndex > 0) {
        window.location.href =
            `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex - 1}`;
    } else {
        window.location.href =
            `subject.html?courseId=${courseId}`;
    }
});

// 🔹 NEXT
document.getElementById("nextBtn").addEventListener("click", () => {

    if (!isCompleted) {
        alert("⚠️ Complete quiz first!");
        return;
    }

    if (topicIndex >= totalTopics - 1) {
        checkCourseCompletion();
        return;
    }

    window.location.href =
        `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${topicIndex + 1}`;
});

// 🔹 BTN
document.getElementById("completeBtn").addEventListener("click", markComplete);

// INIT
fetchTopic();