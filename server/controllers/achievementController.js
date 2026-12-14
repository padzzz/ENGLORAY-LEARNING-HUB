
const pool = require("../config/db");

// Get all achievements for a user
const getUserAchievements = async (req, res) => {
    try {
        const { user_id } = req.params;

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

        // Fetch achievements
        const result = await pool.query(
            `SELECT * FROM achievements
             WHERE user_id = $1
             ORDER BY earned_at DESC`,
            [user_id]
        );

        res.status(200).json({
            success: true,
            total_achievements: result.rows.length,
            achievements: result.rows
        });

    } catch (error) {
        console.error("Get Achievements Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch achievements"
        });
    }
};

// Award achievement to a user
const awardAchievement = async (req, res) => {
    try {
        const {
            user_id,
            title,
            description,
            points,
            badge_name
        } = req.body;

        if (!user_id || !title || !badge_name) {
            return res.status(400).json({
                success: false,
                message: "User ID, title and badge name are required"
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

        // Save achievement
        const result = await pool.query(
            `INSERT INTO achievements
             (user_id, title, description, points, badge_name, earned_at)
             VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
             RETURNING *`,
            [
                user_id,
                title,
                description || "",
                points || 0,
                badge_name
            ]
        );

        res.status(201).json({
            success: true,
            message: "Achievement awarded successfully",
            achievement: result.rows[0]
        });

    } catch (error) {
        console.error("Award Achievement Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to award achievement"
        });
    }
};

module.exports = { getUserAchievements,awardAchievement };
