
const pool = require("../config/db");

const checkAndAwardAchievements = async (user_id) => {
    try {
        // Count completed lessons
        const result = await pool.query(
            `SELECT COUNT(*) AS total
             FROM learning_progress
             WHERE user_id = $1 AND completed = TRUE`,
            [user_id]
        );

        const totalLessons = Number(result.rows[0].total);

        const milestones = [
            {
                count: 1,
                title: "First Lesson Completed",
                description: "Completed your first lesson",
                points: 10,
                badge_name: "Beginner"
            },
            {
                count: 5,
                title: "Fast Learner",
                description: "Completed 5 lessons",
                points: 50,
                badge_name: "Fast Learner"
            },
            {
                count: 10,
                title: "Learning Champion",
                description: "Completed 10 lessons",
                points: 100,
                badge_name: "Champion"
            }
        ];

        const earned = [];

        for (const milestone of milestones) {
            if (totalLessons >= milestone.count) {
                const existing = await pool.query(
                    `SELECT id FROM achievements
                     WHERE user_id = $1 AND title = $2`,
                    [user_id, milestone.title]
                );

                if (existing.rows.length === 0) {
                    const result = await pool.query(
                        `INSERT INTO achievements
                         (user_id, title, description, points, badge_name, earned_at)
                         VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)
                         RETURNING *`,
                        [
                            user_id,
                            milestone.title,
                            milestone.description,
                            milestone.points,
                            milestone.badge_name
                        ]
                    );

                    earned.push(result.rows[0]);
                }
            }
        }

        return earned;

    } catch (error) {
        console.error("Achievement Helper Error:", error);
        throw error;
    }
};

module.exports = checkAndAwardAchievements;
