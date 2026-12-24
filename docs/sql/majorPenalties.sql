WITH GamePenalties AS (
    SELECT GAME.game_id,
        SUM(CASE WHEN PENALTY.penaltySeverity = 'Major'
            THEN 1 ELSE 0 END) AS majorPenalties
    FROM GAME
    LEFT JOIN PENALTY ON GAME.game_id = PENALTY.game_id
    WHERE GAME.season = ? AND GAME.type = 'R'
    GROUP BY GAME.game_id
    HAVING SUM(CASE WHEN PENALTY.game_id IS NOT NULL
        AND PENALTY.penaltySeverity IS NULL
        THEN 1 ELSE 0 END) = 0
),
GameScores AS (
    SELECT game_id,
        MAX(goals) - MIN(goals) AS goalDifference
    FROM PLAYS_IN
    GROUP BY game_id
    HAVING COUNT(goals) = 2
),
GameGroups AS (
    SELECT CASE WHEN majorPenalties > 0
        THEN 'With major penalties'
        ELSE 'Without major penalties'
        END AS penaltyGroup, goalDifference
    FROM GamePenalties
    JOIN GameScores ON GamePenalties.game_id = GameScores.game_id
)
SELECT penaltyGroup,
    COUNT(*) AS totalGames,
    ROUND(AVG(1.0 * goalDifference), 2) AS avgGoalDifference,
    ROUND(100.0 * SUM(CASE WHEN goalDifference >= ?
        THEN 1 ELSE 0 END) / COUNT(*), 2) AS largeMarginPct
FROM GameGroups
GROUP BY penaltyGroup
ORDER BY avgGoalDifference DESC;
