const assert = require("node:assert/strict");
const test = require("node:test");
const mongoose = require("mongoose");

const UserLeague = require("../models/UserLeague");

const createLeague = (values) =>
    new UserLeague({
        userId: new mongoose.Types.ObjectId(),
        ...values
    });

test("accepts leaderboard tiers from 1 to 10", async () => {
    await createLeague({ currentTier: 1, weeklyXp: 0 }).validate();
    await createLeague({ currentTier: 10, weeklyXp: 5 }).validate();
});

test("rejects tiers outside the supported range", async () => {
    const league = createLeague({ currentTier: 11 });

    await assert.rejects(
        league.validate(),
        (error) => Boolean(error.errors.currentTier)
    );
});

test("rejects negative weekly XP", async () => {
    const league = createLeague({ weeklyXp: -1 });

    await assert.rejects(
        league.validate(),
        (error) => Boolean(error.errors.weeklyXp)
    );
});
