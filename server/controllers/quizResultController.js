
const pool = require("../config/db");

// Save Quiz Result + Award Achievement
const saveQuizResult = async (req, res) => {
    const client = await pool.connect();

    try {
        const { user_id, quiz_id, score } = req.body;

        if (
            !user_id ||
            !quiz_id ||
            score === undefined ||
            score === null ||
            Number(score) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid quiz result details"
            });
        }

        await client.query("BEGIN");

        // Get total questions
        const questionResult = await client.query(
            `SELECT COUNT(*) AS total
             FROM questions
             WHERE quiz_id = $1`,
            [quiz_id]
        );

        const totalQuestions = Number(questionResult.rows[0].total);
        const obtainedScore = Number(score);

        if (totalQuestions === 0 || obtainedScore > totalQuestions) {
            throw new Error("Invalid quiz score or no questions found");
        }

        // Calculate percentage
        const percentage =
            (obtainedScore / totalQuestions) * 100;

        // Save Quiz Result
        const result = await client.query(
            `INSERT INTO quiz_results (user_id, quiz_id, score)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [user_id, quiz_id, obtainedScore]
        );

        let achievement = null;

        // Determine achievement
        if (percentage >= 80) {

            const title = percentage === 100
                ? "Quiz Master"
                : "Quiz Beginner";

            const description = percentage === 100
                ? "Scored 100% in a quiz"
                : "Scored 80% or above in a quiz";

            const points = percentage === 100 ? 25 : 10;

            // Check whether achievement already exists
            const existing = await client.query(
                `SELECT id FROM achievements
                 WHERE user_id = $1 AND title = $2`,
                [user_id, title]
            );

            if (existing.rows.length === 0) {

                const awarded = await client.query(
                    `INSERT INTO achievements
                     (user_id, title, description, points, badge_name)
                     VALUES ($1, $2, $3, $4, $5)
                     RETURNING *`,
                    [user_id, title, description, points, title]
                );

                achievement = awarded.rows[0];
            }
        }

        await client.query("COMMIT");

        res.status(201).json({
            success: true,
            message: "Quiz result saved successfully",
            result: result.rows[0],
            percentage: percentage,
            achievement: achievement
                ? achievement
                : "No new achievement awarded"
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Error saving quiz result:", error);

        res.status(500).json({
            success: false,
            message: "Failed to save quiz result"
        });

    } finally {
        client.release();
    }
};


// Get All Quiz Results
const getQuizResults = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM quiz_results ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            results: result.rows
        });

    } catch (error) {
        console.error("Error fetching quiz results:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch quiz results"
        });
    }
};

module.exports = {
    saveQuizResult,
    getQuizResults
};
