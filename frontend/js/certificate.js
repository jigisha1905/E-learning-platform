const API_URL = "http://localhost:5000/api/certificate";

const userId = localStorage.getItem("userId");
const userName = localStorage.getItem("userName"); // ✅ ADD THIS

const params = new URLSearchParams(window.location.search);
const courseId = params.get("courseId");

if (!courseId) {
    alert("Invalid access!");
    window.location.href = "dashboard.html";
}

async function loadCertificate() {
    try {

        console.log({ userId, courseId, userName }); // 🔥 DEBUG

        const res = await fetch(`${API_URL}/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId,
                courseId,
                userName   // ✅ NOW CORRECT
            })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || "Course not completed!");
            window.location.href = "dashboard.html";
            return;
        }

        document.getElementById("userName").innerText = data.userName;
        document.getElementById("courseName").innerText = data.courseName;
        document.getElementById("certId").innerText = data.certificateId;

        const date = new Date(data.completionDate).toLocaleDateString();
        document.getElementById("date").innerText = date;

    } catch (err) {
        console.error(err);
    }
}
// 🔹 Download PDF
function downloadPDF() {
    const { jsPDF } = window.jspdf; // get jsPDF

    const doc = new jsPDF();

    const userName = document.getElementById("userName").innerText;
    const courseName = document.getElementById("courseName").innerText;
    const certId = document.getElementById("certId").innerText;
    const date = document.getElementById("date").innerText;

    doc.setFontSize(22);
    doc.text("Certificate of Completion", 105, 30, null, null, "center");

    doc.setFontSize(16);
    doc.text(`This is to certify that`, 105, 50, null, null, "center");

    doc.setFontSize(20);
    doc.text(userName, 105, 60, null, null, "center");

    doc.setFontSize(16);
    doc.text(`has successfully completed the course`, 105, 70, null, null, "center");

    doc.setFontSize(18);
    doc.text(courseName, 105, 80, null, null, "center");

    doc.setFontSize(14);
    doc.text(`Certificate ID: ${certId}`, 105, 100, null, null, "center");
    doc.text(`Date: ${date}`, 105, 110, null, null, "center");

    // ✅ Save PDF
    doc.save(`${courseName}_Certificate.pdf`);
}

loadCertificate();