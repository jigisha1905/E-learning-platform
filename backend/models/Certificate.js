const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  userId: {
    type: String, 
    required: true,
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  courseName: {
    type: String,
    required: true,
  },
  completionDate: {
    type: Date,
    default: Date.now,
  },
  certificateId: {
    type: String,
    unique: true,
  },
});

module.exports = mongoose.model("Certificate", certificateSchema);