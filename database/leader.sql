-- Store weekly leaderboard groups of ~30 players
CREATE TABLE leaderboard_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tier INT NOT NULL CHECK (tier BETWEEN 1 AND 10),
    week_start_date DATE NOT NULL,
    is_closed BOOLEAN NOT NULL DEFAULT FALSE,
    UNIQUE (tier, week_start_date)
);

-- Track user progression and tier status
CREATE TABLE user_leagues (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    current_tier INT NOT NULL DEFAULT 1
        CHECK (current_tier BETWEEN 1 AND 10), -- 1: Bronze, 2: Silver ... 10: Diamond
    weekly_xp INT NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
    current_group_id UUID REFERENCES leaderboard_groups(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX user_leagues_group_xp_idx
    ON user_leagues (current_group_id, weekly_xp DESC);