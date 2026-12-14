const express = require("express");
const router = express.Router();

const {
    getQuestionsByQuiz
} = require("../controllers/questionController");

router.get("/:quiz_id", getQuestionsByQuiz);

module.exports = router;