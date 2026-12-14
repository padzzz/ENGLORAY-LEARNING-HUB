
const express = require("express");
const router = express.Router();

const {
    getCourses,
    getCourseById
} = require("../controllers/courseController");

// Get all courses
router.get("/", getCourses);

// Get course by ID
router.get("/:id", getCourseById);

module.exports = router;
