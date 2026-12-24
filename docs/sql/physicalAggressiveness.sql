SELECT TEAM.shortName, TEAM.teamName,
    COUNT(*) AS gamesPlayed,
    AVG(1.0 * PLAYS_IN.hits) AS hitsPerGame,
    AVG(1.0 * PLAYS_IN.pim) AS penaltyMinutesPerGame,
    AVG(1.0 * PLAYS_IN.goals) AS goalsPerGame,
    100.0 * SUM(CAST(PLAYS_IN.won AS INT)) /
        COUNT(*) AS winPercentage
FROM PLAYS_IN
JOIN TEAM ON PLAYS_IN.team_id = TEAM.team_id
JOIN GAME ON PLAYS_IN.game_id = GAME.game_id
WHERE GAME.season = ? AND GAME.type = 'R'
    AND PLAYS_IN.hits IS NOT NULL
    AND PLAYS_IN.pim IS NOT NULL
    AND PLAYS_IN.goals IS NOT NULL
    AND PLAYS_IN.won IS NOT NULL
GROUP BY TEAM.team_id, TEAM.shortName, TEAM.teamName
ORDER BY hitsPerGame DESC;
