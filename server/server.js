
const express = require("express");
const cors = require("cors");
const courseRoutes = require("./routes/courseRoutes");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const lessonRoutes = require("./routes/lessonRoutes");
const progressRoutes = require("./routes/progressRoutes");
const achievementRoutes = require("./routes/achievementRoutes");
const quizRoutes = require("./routes/quizRoutes");
const quizResultRoutes = require("./routes/quizResultRoutes");
const questionRoutes = require("./routes/questionRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/quiz-results", quizResultRoutes);
app.use("/api/questions", questionRoutes);
// Profile API
app.get("/api/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Profile fetched successfully",
        user: req.user
    });
});
// Test API
app.get("/", (req, res) => {
    res.json({
        message: "ENGLORAY LEARNING HUB API is running!"
    });
});

// Test database
app.get("/api/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database connected successfully!",
            time: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            message: "Database connection failed",
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
