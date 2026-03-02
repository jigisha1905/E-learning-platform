const Quiz = require("../models/Quiz");

// GET quiz by subjectId + topicIndex
exports.getQuiz = async (req, res) => {
    try {
        const { subjectId, topicIndex } = req.params;

        const quiz = await Quiz.findOne({
            subjectId,
            topicIndex
        });

        if (!quiz) {
            return res.status(404).json({ message: "Quiz not found" });
        }

        res.json(quiz);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};