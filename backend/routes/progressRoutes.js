const express = require("express");
const router = express.Router();

const {
    markComplete,
    getProgress
} = require("../controllers/progressController");

// ✅ POST → mark complete
router.post("/complete", markComplete);

// ✅ GET → include courseId (IMPORTANT FIX)
router.get("/:userId/:courseId/:subjectId", getProgress);

module.exports = router;