const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  image: String
});

module.exports = mongoose.model("Course", courseSchema);