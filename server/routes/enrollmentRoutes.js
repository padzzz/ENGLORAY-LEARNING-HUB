const express = require("express");
const router = express.Router();

const {
    enrollCourse,
    getEnrolledCourses
} = require("../controllers/enrollmentController");

// Enroll user
router.post("/", enrollCourse);

// Get enrolled courses by user ID
router.get("/:userId", getEnrolledCourses);

module.exports = router;