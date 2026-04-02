const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send(student);
});

router.get("/", async (req, res) => {
    const students = await Student.find();
    res.send(students);
});

module.exports = router;
