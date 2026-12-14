
const express = require("express");
const router = express.Router();

const {
    getUserAchievements,
    awardAchievement
} = require("../controllers/achievementController");

// Get achievements for a user
router.get("/:user_id", getUserAchievements);

// Award achievement to a user
router.post("/", awardAchievement);

module.exports = router;
