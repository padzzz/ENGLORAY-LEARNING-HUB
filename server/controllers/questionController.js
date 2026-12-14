const pool = require("../config/db");

// Get questions by quiz ID
const getQuestionsByQuiz = async (req, res) => {
    try {
        const { quiz_id } = req.params;

        const result = await pool.query(
            "SELECT * FROM questions WHERE quiz_id = $1 ORDER BY id",
            [quiz_id]
        );

        res.json({
            success: true,
            questions: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getQuestionsByQuiz
};