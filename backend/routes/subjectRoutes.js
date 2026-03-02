const express = require("express");
const router = express.Router();

const {
    getSubjectsByCourse,
    getSingleTopic
} = require("../controllers/subjectController");

router.get("/topic/:subjectId/:topicIndex", getSingleTopic);

router.get("/:courseId", getSubjectsByCourse);

module.exports = router;