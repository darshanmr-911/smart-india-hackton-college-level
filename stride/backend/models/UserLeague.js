const mongoose = require("mongoose");

const userLeagueSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        currentTier: {
            type: Number,
            default: 1,
            min: 1,
            max: 10
        },

        weeklyXp: {
            type: Number,
            default: 0,
            min: 0
        },

        currentGroupId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "LeaderboardGroup",
            default: null
        }
    },
    {
        timestamps: {
            createdAt: false,
            updatedAt: true
        }
    }
);

module.exports = mongoose.model(
    "UserLeague",
    userLeagueSchema
);