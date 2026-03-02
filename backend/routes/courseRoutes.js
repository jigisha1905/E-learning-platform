const express = require("express");
const router = express.Router();

const { getCourses } = require("../controllers/courseController");

// GET COURSES
router.get("/", getCourses);

module.exports = router;