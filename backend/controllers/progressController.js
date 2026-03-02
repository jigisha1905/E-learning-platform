/*const Progress = require("../models/Progress");

// ✅ Mark topic as completed
exports.markComplete = async (req, res) => {
    try {
        const { userId, subjectId, topicIndex } = req.body;

        let progress = await Progress.findOne({ userId, subjectId });

        if (!progress) {
            progress = new Progress({
                userId,
                subjectId,
                completedTopics: [topicIndex]
            });
        } else {
            if (!progress.completedTopics.includes(topicIndex)) {
                progress.completedTopics.push(topicIndex);
            }
        }

        progress.lastUpdated = Date.now();

        await progress.save();

        res.json({
            message: "Topic marked complete",
            progress
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ Get progress
exports.getProgress = async (req, res) => {
    try {
        const { userId, subjectId } = req.params;

        const progress = await Progress.findOne({ userId, subjectId });

        if (!progress) {
            return res.json({ completedTopics: [] });
        }

        res.json(progress);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};*/
const Progress = require("../models/Progress");

// ✅ Mark topic as completed
exports.markComplete = async (req, res) => {
    try {
        const { userId, subjectId, topicIndex, courseId } = req.body;

        // ✅ VALIDATION
        if (!userId || !subjectId || topicIndex === undefined || !courseId) {
            return res.status(400).json({
                error: "Missing required fields"
            });
        }

        const index = Number(topicIndex);

        // ✅ FIX: include courseId
        let progress = await Progress.findOne({ userId, subjectId, courseId });

        if (!progress) {
            progress = new Progress({
                userId,
                subjectId,
                courseId,
                completedTopics: [index]
            });
        } else {
            // ✅ avoid duplicates
            if (!progress.completedTopics.includes(index)) {
                progress.completedTopics.push(index);
            }
        }

        progress.lastUpdated = Date.now();

        await progress.save();

        res.json({
            message: "Topic marked complete",
            progress
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// ✅ Get progress
exports.getProgress = async (req, res) => {
    try {
        const { userId, subjectId, courseId } = req.params;

        // ✅ FIX: include courseId
        const progress = await Progress.findOne({
            userId,
            subjectId,
            courseId
        });

        if (!progress) {
            return res.json({
                completedTopics: []
            });
        }

        // ✅ remove duplicates
        const uniqueCompleted = [...new Set(progress.completedTopics)];

        res.json({
            ...progress._doc,
            completedTopics: uniqueCompleted
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};