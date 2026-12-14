

const express = require("express");
const router = express.Router();

const {
    completeLesson,
    getUserProgress,
    getCourseProgress
} = require("../controllers/progressController");

// Complete a lesson
router.post("/", completeLesson);

// Get user progress
router.get("/:user_id", getUserProgress);

// Get course progress
router.get("/:user_id/course/:course_id", getCourseProgress);

module.exports = router;
