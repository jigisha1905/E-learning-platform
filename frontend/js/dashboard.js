/*const API_URL = "http://localhost:5000/api/courses";

async function fetchCourses() {
    try {
        const res = await fetch(API_URL);
        const courses = await res.json();

        console.log("Courses:", courses); // 🔍 debug

        const updatedCourses = courses.map((c, index) => ({
            ...c,
            progress: index < 2 ? 50 : 0
        }));

        renderCourses(updatedCourses);

    } catch (err) {
        console.error("Error fetching courses:", err);
    }
}

function renderCourses(courses) {

    const continueContainer = document.getElementById("continueContainer");
    const allContainer = document.getElementById("allCourses");

    if (!continueContainer || !allContainer) {
        console.error("Container not found!");
        return;
    }

    continueContainer.innerHTML = "";
    allContainer.innerHTML = "";

    const continueCourses = courses.filter(c => c.progress > 0);
    const newCourses = courses.filter(c => c.progress === 0);

    // ✅ CONTINUE LEARNING
    continueCourses.forEach(course => {

        console.log("Continue course:", course); // 🔍 debug

        continueContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">
                <div class="card-body">
                    <h5 class="fw-bold">${course.title}</h5>

                    <button class="btn primary-btn w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Continue Learning
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    // ✅ EXPLORE COURSES
    newCourses.forEach(course => {

        console.log("New course:", course); // 🔍 debug

        allContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">

                <div class="card-body">
                    <h6 class="fw-bold">${course.title}</h6>

                    <button class="btn btn-outline-dark w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Start Course
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

// ✅ SAFE REDIRECT FUNCTION
function openCourse(courseId) {

    console.log("Clicked courseId:", courseId); // 🔍 debug

    if (!courseId || courseId === "null" || courseId === "undefined") {
        alert("❌ Course ID missing!");
        return;
    }

    window.location.href = `subject.html?courseId=${courseId}`;
}

// INIT
fetchCourses();


const API_URL = "http://localhost:5000/api/courses";
const SUBJECT_API = "http://localhost:5000/api/subjects";
const PROGRESS_API = "http://localhost:5000/api/progress";

const userId = localStorage.getItem("userId");

// 🔹 Fetch everything
async function fetchCourses() {
    try {
        const res = await fetch(API_URL);
        const courses = await res.json();

        const updatedCourses = [];

        for (let course of courses) {

            // 🔹 get subjects of course
            const subRes = await fetch(`${SUBJECT_API}/${course._id}`);
            const subjects = await subRes.json();

            let totalTopics = 0;
            let completedTopics = 0;

            // 🔹 loop subjects → get progress
            for (let subject of subjects) {

                const progRes = await fetch(`${PROGRESS_API}/${userId}/${subject._id}`);
                let progressData = { completedTopics: [] };

                if (progRes.ok) {
                    progressData = await progRes.json();
                }

                const completed = progressData.completedTopics || [];

                totalTopics += subject.topics?.length || 0;
                completedTopics += completed.length;
            }

            const percent =
                totalTopics > 0
                    ? Math.floor((completedTopics / totalTopics) * 100)
                    : 0;

            updatedCourses.push({
                ...course,
                progress: percent
            });
        }

        renderCourses(updatedCourses);

    } catch (err) {
        console.error("Error fetching courses:", err);
    }
}

// 🎨 Progress color helper
function getProgressColor(percent) {
    if (percent >= 70) return "bg-success";
    if (percent >= 40) return "bg-warning";
    return "bg-danger";
}

// 🔹 Render
function renderCourses(courses) {

    const continueContainer = document.getElementById("continueContainer");
    const allContainer = document.getElementById("allCourses");

    continueContainer.innerHTML = "";
    allContainer.innerHTML = "";

    // ✅ CONTINUE = progress > 0
    const continueCourses = courses.filter(c => c.progress > 0);

    // ✅ EXPLORE = not started
    const newCourses = courses.filter(c => c.progress === 0);

    // =========================
    // ✅ CONTINUE LEARNING
    // =========================
    continueCourses.forEach(course => {

        const color = getProgressColor(course.progress);

        continueContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">

                <div class="card-body">
                    <h5 class="fw-bold">${course.title}</h5>

                    <!-- 🔥 PROGRESS BAR (NO TEXT) -->
                    <div class="progress mb-3" style="height:6px;">
                        <div class="progress-bar ${color}"
                             style="width:${course.progress}%">
                        </div>
                    </div>

                    <button class="btn primary-btn w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Continue Learning
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    // =========================
    // ✅ EXPLORE COURSES
    // =========================
    newCourses.forEach(course => {

        allContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">

                <div class="card-body">
                    <h6 class="fw-bold">${course.title}</h6>

                    <button class="btn btn-outline-dark w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Start Course
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

// 🔹 Redirect
function openCourse(courseId) {

    if (!courseId || courseId === "null" || courseId === "undefined") {
        alert("❌ Course ID missing!");
        return;
    }

    window.location.href = `subject.html?courseId=${courseId}`;
}

// INIT
fetchCourses();*/
const API_URL = "http://localhost:5000/api/courses";
const SUBJECT_API = "http://localhost:5000/api/subjects";
const PROGRESS_API = "http://localhost:5000/api/progress";

const userId = localStorage.getItem("userId");

// 🔹 Fetch everything
async function fetchCourses() {
    try {
        const res = await fetch(API_URL);
        const courses = await res.json();

        const updatedCourses = [];

        for (let course of courses) {

            // 🔹 get subjects of course
            const subRes = await fetch(`${SUBJECT_API}/${course._id}`);
            const subjects = await subRes.json();

            let totalTopics = 0;
            let completedTopics = 0;

            // 🔹 loop subjects → get progress
            for (let subject of subjects) {

                // ✅ FIX: correct route (userId + courseId + subjectId)
                const progRes = await fetch(
                    `${PROGRESS_API}/${userId}/${course._id}/${subject._id}`
                );

                let progressData = { completedTopics: [] };

                if (progRes.ok) {
                    progressData = await progRes.json();
                } else {
                    console.warn("Progress API failed:", subject._id);
                }

                const completed = progressData.completedTopics || [];

                totalTopics += subject.topics?.length || 0;
                completedTopics += completed.length;
            }

            const percent =
                totalTopics > 0
                    ? Math.floor((completedTopics / totalTopics) * 100)
                    : 0;

            updatedCourses.push({
                ...course,
                progress: percent
            });
        }

        renderCourses(updatedCourses);

    } catch (err) {
        console.error("Error fetching courses:", err);
    }
}

// 🎨 Progress color helper
function getProgressColor(percent) {
    if (percent >= 70) return "bg-success";
    if (percent >= 40) return "bg-warning";
    return "bg-danger";
}

// 🔹 Render
function renderCourses(courses) {

    const continueContainer = document.getElementById("continueContainer");
    const allContainer = document.getElementById("allCourses");

    continueContainer.innerHTML = "";
    allContainer.innerHTML = "";

    // ✅ FIX: include started courses also
    const continueCourses = courses.filter(c =>
        c.progress > 0 || localStorage.getItem(`started_${c._id}`) === "true"
    );

    const newCourses = courses.filter(c =>
        c.progress === 0 && !localStorage.getItem(`started_${c._id}`)
    );

    // =========================
    // ✅ CONTINUE LEARNING
    // =========================
    continueCourses.forEach(course => {

        const color = getProgressColor(course.progress);

        continueContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">

                <div class="card-body">
                    <h5 class="fw-bold">${course.title}</h5>

                    <div class="progress mb-3" style="height:6px;">
                        <div class="progress-bar ${color}"
                             style="width:${course.progress}%">
                        </div>
                    </div>

                    <button class="btn primary-btn w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Continue Learning
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    // =========================
    // ✅ EXPLORE COURSES
    // =========================
    newCourses.forEach(course => {

        allContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card course-card shadow-sm border-0">
                <img src="./${course.image}" class="card-img-top"
                     onerror="this.src='https://via.placeholder.com/300x200'">

                <div class="card-body">
                    <h6 class="fw-bold">${course.title}</h6>

                    <button class="btn btn-outline-dark w-100 rounded-3"
                        onclick="openCourse('${course._id}')">
                        Start Course
                    </button>
                </div>
            </div>
        </div>
        `;
    });
}

// 🔹 Redirect
function openCourse(courseId) {

    if (!courseId || courseId === "null" || courseId === "undefined") {
        alert("❌ Course ID missing!");
        return;
    }

    // ✅ mark as started
    localStorage.setItem(`started_${courseId}`, "true");

    window.location.href = `subject.html?courseId=${courseId}`;
}

// INIT
fetchCourses();