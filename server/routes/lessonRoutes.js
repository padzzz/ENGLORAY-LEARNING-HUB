
const express = require("express");
const router = express.Router();

const {
    getLessonsByCourse,
    getLessonById
} = require("../controllers/lessonController");

// Get lessons by course ID
router.get("/course/:courseId", getLessonsByCourse);

// Get individual lesson by ID
router.get("/lesson/:id", getLessonById);

module.exports = router;
