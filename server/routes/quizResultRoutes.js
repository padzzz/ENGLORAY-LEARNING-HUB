
const express = require("express");
const router = express.Router();

const {
    saveQuizResult,
    getQuizResults
} = require("../controllers/quizResultController");

console.log("Quiz Result Routes Loaded");

// GET All Quiz Results
router.get("/", getQuizResults);

// POST Quiz Result
router.post("/", (req, res, next) => {
    console.log("POST /api/quiz-results reached");
    next();
}, saveQuizResult);

module.exports = router;
