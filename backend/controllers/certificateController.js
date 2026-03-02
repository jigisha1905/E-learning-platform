const Subject = require("../models/Subject");
const Course = require("../models/Course"); 
const Progress = require("../models/Progress"); 
const Certificate = require("../models/Certificate"); 

const mongoose = require("mongoose");
exports.generateCertificate = async (req, res) => {
  try {
    let { userId, courseId, userName } = req.body;

if (!userId || !courseId) {
  return res.status(400).json({ message: "Missing fields" });
}

// 🔹 Convert courseId to ObjectId properly
courseId = new mongoose.Types.ObjectId(courseId);

    // 1️⃣ Subjects
    const subjects = await Subject.find({ courseId });

    if (!subjects.length) {
      return res.status(404).json({ message: "No subjects found" });
    }

    // 2️⃣ Total topics
    let totalTopics = 0;
    subjects.forEach(sub => {
      totalTopics += sub.topics.length;
    });

    // 3️⃣ Progress
    const progressList = await Progress.find({ userId, courseId });

    let completedTopics = 0;
    progressList.forEach(p => {
      completedTopics += p.completedTopics.length;
    });

    console.log("Total:", totalTopics);
    console.log("Completed:", completedTopics);

    if (completedTopics < totalTopics) {
      return res.status(400).json({
        message: "Course not completed yet",
      });
    }

    // 4️⃣ Already exists
    const existing = await Certificate.findOne({ userId, courseId });

    if (existing) {
      return res.status(200).json(existing);
    }

    // 5️⃣ Course
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // ✅ fallback name
    const finalName = userName || "Student";

    // 6️⃣ Create certificate
    const certificate = new Certificate({
      userId,
      courseId,
      userName: finalName,
      courseName: course.title,
      certificateId: "CERT-" + Date.now(),
    });

    await certificate.save();

    res.status(201).json(certificate);

  } catch (error) {
    console.error("CERT ERROR:", error); 
    res.status(500).json({ error: error.message });
  }
};