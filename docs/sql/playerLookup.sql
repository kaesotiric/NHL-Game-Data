SELECT PLAYER.firstName, PLAYER.lastName, GAME.season,
       COUNT(*) AS games_played,
       SUM(SKATED_IN.goals) AS goals,
       SUM(SKATED_IN.assists) AS assists,
       SUM(SKATED_IN.goals) + SUM(SKATED_IN.assists) AS points
FROM PLAYER
JOIN SKATED_IN ON PLAYER.player_id = SKATED_IN.player_id
JOIN GAME ON SKATED_IN.game_id = GAME.game_id
WHERE PLAYER.firstName LIKE ? OR PLAYER.lastName LIKE ?
GROUP BY PLAYER.player_id, PLAYER.firstName, PLAYER.lastName, GAME.season
ORDER BY PLAYER.lastName, PLAYER.firstName, GAME.season, PLAYER.player_id;
