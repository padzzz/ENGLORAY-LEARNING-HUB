const express = require("express");
const router = express.Router();

const { getAllQuizzes } = require("../controllers/quizController");

router.get("/", getAllQuizzes);

module.exports = router;