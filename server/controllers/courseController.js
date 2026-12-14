
const pool = require("../config/db");

// Get all courses
const getCourses = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM courses ORDER BY id DESC"
        );

        res.status(200).json({
            success: true,
            courses: result.rows
        });

    } catch (error) {
        console.error("Get Courses Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch courses"
        });
    }
};

// Get course by ID
const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "SELECT * FROM courses WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            course: result.rows[0]
        });

    } catch (error) {
        console.error("Get Course Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch course"
        });
    }
};

module.exports = { getCourses, getCourseById };
