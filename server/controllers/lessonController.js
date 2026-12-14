
const pool = require("../config/db");

// Get all lessons for a course
const getLessonsByCourse = async (req, res) => {
    try {
        const { courseId } = req.params;

        const result = await pool.query(
            `SELECT * FROM lessons
             WHERE course_id = $1
             ORDER BY lesson_order ASC`,
            [courseId]
        );

        res.status(200).json({
            success: true,
            lessons: result.rows
        });

    } catch (error) {
        console.error("Get Lessons Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch lessons"
        });
    }
};

// Get individual lesson
const getLessonById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM lessons WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Lesson not found"
            });
        }

        res.status(200).json({
            success: true,
            lesson: result.rows[0]
        });

    } catch (error) {
        console.error("Get Lesson Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch lesson"
        });
    }
};

module.exports = {
    getLessonsByCourse,
    getLessonById
};
