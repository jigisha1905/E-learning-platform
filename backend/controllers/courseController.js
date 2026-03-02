const Course = require("../models/Course");

// GET ALL COURSES
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();

    res.status(200).json(courses);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching courses",
      error: error.message
    });
  }
};