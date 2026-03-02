const express = require("express");
const router = express.Router();

const { getQuiz } = require("../controllers/quizController");

// GET quiz
router.get("/:subjectId/:topicIndex", getQuiz);

module.exports = router;