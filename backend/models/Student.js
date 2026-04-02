const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    class: String,
    rollNo: Number
});

module.exports = mongoose.model("Student", studentSchema);
