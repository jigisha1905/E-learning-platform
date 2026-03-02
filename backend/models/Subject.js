const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },
    title: String,

    topics: [
        {
            title: String,
            videoUrl: String,
            content: String,  
            duration: String
        }
    ]
});

module.exports = mongoose.model("Subject", subjectSchema);