/*const API_URL = "http://localhost:5000/api/subjects";

const params = new URLSearchParams(window.location.search);
const courseId = params.get("courseId");

let allSubjects = [];

if (!courseId) {
    alert("No course selected!");
    window.location.href = "dashboard.html";
}

// 🔹 Fetch subjects
async function fetchSubjects() {
    try {
        const res = await fetch(`${API_URL}/${courseId}`);
        const data = await res.json();

        if (!data || data.length === 0) {
            document.getElementById("courseTitle").innerText = "No Subjects Found";
            return;
        }

        allSubjects = data;
        renderSubjects(data);

    } catch (err) {
        console.error("Error:", err);
    }
}

// 🔹 Render topics
function renderSubjects(subjects) {

    const container = document.getElementById("topicsContainer");
    container.innerHTML = "";

    document.getElementById("courseTitle").innerText = subjects[0].title;

    subjects.forEach(subject => {

        subject.topics.forEach((topic, index) => {

            container.innerHTML += `
            <div class="col-12">
                <div class="card topic-card p-4 mb-3">

                    <div class="d-flex align-items-center mb-3">
                        <i class="bi bi-play-circle video-icon me-3"></i>
                        <h5 class="fw-bold mb-0">
                            ${index + 1}. ${topic.title}
                        </h5>
                    </div>

                    <p class="text-muted mb-2">
                        ${topic.content || ""}
                    </p>

                    <p class="text-muted">
                        Duration: ${topic.duration || "N/A"}
                    </p>

                    <button class="btn btn-dark w-100 mt-3"
                        onclick="openTopic('${subject._id}', ${index})">
                        Start Topic
                    </button>

                </div>
            </div>
            `;
        });
    });
}

// 🔹 SEARCH
function setupSearch() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        const filteredSubjects = allSubjects.map(subject => {
            const filteredTopics = subject.topics.filter(topic =>
                topic.title.toLowerCase().includes(value) ||
                (topic.content || "").toLowerCase().includes(value)
            );

            return {
                ...subject,
                topics: filteredTopics
            };
        }).filter(subject => subject.topics.length > 0);

        renderSubjects(filteredSubjects);
    });
}

// 🔹 OPEN TOPIC (FIXED)
function openTopic(subjectId, index) {
    window.location.href = `topic.html?subjectId=${subjectId}&index=${index}`;
}

// INIT
fetchSubjects();
setupSearch();*/
const API_URL = "http://localhost:5000/api/subjects";
const PROGRESS_API = "http://localhost:5000/api/progress";

const userId = localStorage.getItem("userId");

const params = new URLSearchParams(window.location.search);
const courseId = params.get("courseId");

let allSubjects = [];
let progressMap = {};

// ❌ Prevent crash
if (!courseId || courseId === "null") {
    alert("No course selected!");
    window.location.href = "dashboard.html";
}

// 🔹 Fetch subjects + progress
async function fetchSubjects() {
    try {
        const res = await fetch(`${API_URL}/${courseId}`);

        if (!res.ok) {
            const text = await res.text();
            console.error("Server Error:", text);
            throw new Error("Failed to fetch subjects");
        }

        const data = await res.json();

        if (!Array.isArray(data) || data.length === 0) {
            document.getElementById("courseTitle").innerText = "No Subjects Found";
            return;
        }

        allSubjects = data;

        // ✅ fetch progress first
        for (let subject of data) {
            await fetchProgress(subject._id);
        }

        renderSubjects(data);
        updateCourseProgress(data);

    } catch (err) {
        console.error("Error:", err);
    }
}
// 🔥 FIXED COURSE PROGRESS (NO OVER 100%, MERGE LOCAL + BACKEND)
function updateCourseProgress() {

    let total = 0;
    let completed = 0;

    // ✅ Always use allSubjects to count all topics
    allSubjects.forEach(subject => {
        const topics = subject.topics || [];

        // ✅ Merge progress from backend + localStorage for this subject
        const doneRaw = progressMap[subject._id] || [];

        // ✅ Remove duplicates & only valid indices
        const uniqueDone = [...new Set(doneRaw)].filter(index => index >= 0 && index < topics.length);

        total += topics.length;
        completed += uniqueDone.length;
    });

    let percent = total > 0 ? Math.floor((completed / total) * 100) : 0;

    if (percent > 100) percent = 100;

    const bar = document.getElementById("courseProgressBar");
    const text = document.getElementById("courseProgressText");

    if (!bar || !text) return;

    let color = "bg-danger";
    if (percent >= 70) color = "bg-success";
    else if (percent >= 40) color = "bg-warning";

    bar.className = `progress-bar ${color}`;
    bar.style.width = percent + "%";

    text.innerText = `${percent}% Completed`;
}

// 🔹 Fetch progress
async function fetchProgress(subjectId) {
    try {
        const res = await fetch(`${PROGRESS_API}/${userId}/${courseId}/${subjectId}`);

        if (res.ok) {
            const data = await res.json();
            // ✅ Merge backend + localStorage
            const stored = localStorage.getItem(`progress_${courseId}_${subjectId}`);
            const localProgress = stored ? JSON.parse(stored) : [];

            // ✅ Combine, remove duplicates, only valid numbers
            const combined = [...new Set([...(data.completedTopics || []), ...localProgress])].filter(
                index => typeof index === "number" && index >= 0
            );

            progressMap[subjectId] = combined;
        } else {
            const stored = localStorage.getItem(`progress_${courseId}_${subjectId}`);
            progressMap[subjectId] = stored ? JSON.parse(stored) : [];
        }

    } catch (err) {
        const stored = localStorage.getItem(`progress_${courseId}_${subjectId}`);
        progressMap[subjectId] = stored ? JSON.parse(stored) : [];
    }
}

// 🔹 Render subjects (❌ NO SUBJECT PROGRESS BAR NOW)
function renderSubjects(subjects) {

    const container = document.getElementById("topicsContainer");
    container.innerHTML = "";

    document.getElementById("courseTitle").innerText =
        subjects[0]?.title || "Course";

    subjects.forEach(subject => {

        const completed = progressMap[subject._id] || [];

        container.innerHTML += `
        <div class="col-12 mb-3">
            <h4 class="fw-bold">${subject.title}</h4>
        </div>
        `;

        subject.topics.forEach((topic, index) => {

            const isCompleted = completed.includes(index);

            container.innerHTML += `
            <div class="col-12">
                <div class="card topic-card p-4 mb-3">

                    <div class="d-flex align-items-center mb-3">
                        <i class="bi ${isCompleted ? "bi-check-circle-fill text-success" : "bi-play-circle"} me-3"></i>

                        <h5 class="fw-bold mb-0">
                            ${index + 1}. ${topic.title}
                        </h5>
                    </div>

                    <p class="text-muted mb-2">
                        ${topic.content || ""}
                    </p>

                    <p class="text-muted">
                        Duration: ${topic.duration || "N/A"}
                    </p>

                    <button class="btn ${isCompleted ? "btn-success" : "btn-dark"} w-100 mt-3"
                        onclick="openTopic('${subject._id}', ${index})">

                        ${isCompleted ? "Completed ✔" : "Start Topic"}

                    </button>

                </div>
            </div>
            `;
        });
    });
}

// 🔹 Search
function setupSearch() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        const filteredSubjects = allSubjects.map(subject => {
            const filteredTopics = subject.topics.filter(topic =>
                topic.title.toLowerCase().includes(value) ||
                (topic.content || "").toLowerCase().includes(value)
            );

            return {
                ...subject,
                topics: filteredTopics
            };
        }).filter(subject => subject.topics.length > 0);

        renderSubjects(filteredSubjects);
        updateCourseProgress(filteredSubjects);
    });
}

// 🔹 Open topic
function openTopic(subjectId, index) {
    window.location.href =
        `topic.html?courseId=${courseId}&subjectId=${subjectId}&index=${index}`;
}

// INIT
fetchSubjects();
setupSearch();