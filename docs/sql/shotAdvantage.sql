WITH ShotComparison AS (
    SELECT a.game_id, a.team_id, a.won,
        CASE
            WHEN a.shots > b.shots THEN 'More shots'
            WHEN a.shots < b.shots THEN 'Fewer shots'
            ELSE 'Equal shots'
        END AS shotGroup
    FROM PLAYS_IN a
    JOIN PLAYS_IN b ON a.game_id = b.game_id
        AND a.team_id <> b.team_id
    JOIN GAME ON a.game_id = GAME.game_id
    WHERE GAME.season = ? AND GAME.type = 'R'
        AND a.shots IS NOT NULL
        AND b.shots IS NOT NULL
        AND a.won IS NOT NULL
)
SELECT shotGroup,
    COUNT(*) AS teamGameAppearances,
    SUM(CAST(won AS INT)) AS totalWins,
    100.0 * SUM(CAST(won AS INT)) / COUNT(*) AS winPercentage
FROM ShotComparison
GROUP BY shotGroup
ORDER BY winPercentage DESC;
