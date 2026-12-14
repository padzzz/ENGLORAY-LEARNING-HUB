
const pool = require("../config/db");

// Enroll user in a course
const enrollCourse = async (req, res) => {
    try {
        const { user_id, course_id } = req.body;

        if (!user_id || !course_id) {
            return res.status(400).json({
                success: false,
                message: "User ID and Course ID are required"
            });
        }

        // Check whether user exists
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

        // Check whether course exists
        const course = await pool.query(
            "SELECT id FROM courses WHERE id = $1",
            [course_id]
        );

        if (course.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Check duplicate enrollment
        const existing = await pool.query(
            `SELECT id FROM enrollments
             WHERE user_id = $1 AND course_id = $2`,
            [user_id, course_id]
        );

        if (existing.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Already enrolled in this course"
            });
        }

        const result = await pool.query(
            `INSERT INTO enrollments (user_id, course_id)
             VALUES ($1, $2)
             RETURNING *`,
            [user_id, course_id]
        );

        res.status(201).json({
            success: true,
            message: "Course enrollment successful",
            enrollment: result.rows[0]
        });

    } catch (error) {
        console.error("Enrollment Error:", error);

        res.status(500).json({
            success: false,
            message: "Enrollment failed"
        });
    }
};


// Get all courses enrolled by a user
const getEnrolledCourses = async (req, res) => {
    try {
        const { userId } = req.params;

        const result = await pool.query(
            `SELECT
                e.id AS enrollment_id,
                e.user_id,
                e.course_id,
                e.enrolled_at,
                c.title,
                c.description,
                c.instructor,
                c.thumbnail
             FROM enrollments e
             JOIN courses c ON e.course_id = c.id
             WHERE e.user_id = $1
             ORDER BY e.enrolled_at DESC`,
            [userId]
        );

        res.status(200).json({
            success: true,
            enrolledCourses: result.rows
        });

    } catch (error) {
        console.error("Get Enrolled Courses Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch enrolled courses"
        });
    }
};

module.exports = {
    enrollCourse,
    getEnrolledCourses
};
