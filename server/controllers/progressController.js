
const pool = require("../config/db");
const checkAndAwardAchievements = require("../utils/achievementHelper");
// Mark lesson as completed
const completeLesson = async (req, res) => {
    try {
        const { user_id, lesson_id } = req.body;

        if (!user_id || !lesson_id) {
            return res.status(400).json({
                success: false,
                message: "User ID and Lesson ID are required"
            });
        }

        // Check user
        const user = await pool.query(
            "SELECT id FROM users WHERE id = $1",
            [user_id]
        );

        if (user.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check lesson
        const lesson = await pool.query(
            "SELECT id FROM lessons WHERE id = $1",
            [lesson_id]
        );

        if (lesson.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found"
            });
        }

        // Check existing progress
        const existing = await pool.query(
            `SELECT id FROM learning_progress
             WHERE user_id = $1 AND lesson_id = $2`,
            [user_id, lesson_id]
        );

        if (existing.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Lesson already completed"
            });
        }

        const result = await pool.query(
            `INSERT INTO learning_progress
             (user_id, lesson_id, completed, completed_at)
             VALUES ($1, $2, TRUE, CURRENT_TIMESTAMP)
             RETURNING *`,
            [user_id, lesson_id]
        );
        let newAchievements = [];

try {
    newAchievements = await checkAndAwardAchievements(user_id);
} catch (error) {
    console.error("Automatic Achievement Error:", error);
}
        res.status(201).json({
            success: true,
            message: "Lesson completed successfully",
            progress: result.rows[0],
            achievements_awarded: newAchievements
        });

    } catch (error) {
        console.error("Complete Lesson Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update progress"
        });
    }
};

// Get all completed lessons for a user
const getUserProgress = async (req, res) => {
    try {
        const { user_id } = req.params;

        const result = await pool.query(
            `SELECT * FROM learning_progress
             WHERE user_id = $1 AND completed = TRUE
             ORDER BY completed_at DESC`,
            [user_id]
        );

        res.status(200).json({
            success: true,
            total_completed: result.rows.length,
            progress: result.rows
        });

    } catch (error) {
        console.error("Get User Progress Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch user progress"
        });
    }
};

const getCourseProgress = async (req, res) => {
    try {
        const { user_id, course_id } = req.params;

        const result = await pool.query(
            `SELECT
                COUNT(lessons.id) AS total_lessons,
                COUNT(learning_progress.lesson_id) AS completed_lessons
             FROM lessons
             LEFT JOIN learning_progress
                ON lessons.id = learning_progress.lesson_id
                AND learning_progress.user_id = $1
                AND learning_progress.completed = TRUE
             WHERE lessons.course_id = $2`,
            [user_id, course_id]
        );

        const total = Number(result.rows[0].total_lessons);
        const completed = Number(result.rows[0].completed_lessons);
        const pending = total - completed;

        const percentage = total > 0
            ? Number(((completed / total) * 100).toFixed(2))
            : 0;

        res.status(200).json({
            success: true,
            total_lessons: total,
            completed_lessons: completed,
            pending_lessons: pending,
            completion_percentage: percentage
        });

    } catch (error) {
        console.error("Get Course Progress Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch course progress"
        });
    }
};

module.exports = { completeLesson, getUserProgress, getCourseProgress};