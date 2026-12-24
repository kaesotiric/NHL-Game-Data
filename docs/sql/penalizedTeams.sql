SELECT TEAM.shortName, TEAM.teamName,
       AVG(1.0 * PLAYS_IN.pim) AS minutesPerGame,
       SUM(CAST(PLAYS_IN.won AS INT)) * 1.0 / COUNT(PLAYS_IN.game_id) AS winPercentage
FROM PLAYS_IN
JOIN GAME ON PLAYS_IN.game_id = GAME.game_id
JOIN TEAM ON PLAYS_IN.team_id = TEAM.team_id
WHERE GAME.season = ? AND GAME.type = 'R'
GROUP BY TEAM.team_id, TEAM.shortName, TEAM.teamName
ORDER BY minutesPerGame DESC;
