const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
    subjectId: {
        type: String,
        required: true
    },
    topicIndex: {
        type: Number,
        required: true
    },
    questions: [
        {
            question: String,
            options: [String],
            correctAnswer: Number 
        }
    ]
});

module.exports = mongoose.model("Quiz", quizSchema);