const Subject = require("../models/Subject");

// GET subjects by courseId
exports.getSubjectsByCourse = async (req, res) => {
    try {
        const subjects = await Subject.find({
            courseId: req.params.courseId
        });

        res.json(subjects);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
// GET SINGLE TOPIC (by subjectId + index)
exports.getSingleTopic = async (req, res) => {
    try {
        const { subjectId, topicIndex } = req.params;

        const subject = await Subject.findById(subjectId);

        if (!subject) {
            return res.status(404).json({ message: "Subject not found" });
        }

        const topic = subject.topics[topicIndex];

        if (!topic) {
            return res.status(404).json({ message: "Topic not found" });
        }

        res.json(topic);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};