SELECT PLAYER.firstName, PLAYER.lastName,
       COUNT(GAME.game_id) AS games,
       SUM(GOALTENDED_IN.saves) AS saves,
       SUM(GOALTENDED_IN.shots) AS shots,
       1.0 * SUM(GOALTENDED_IN.saves) / NULLIF(SUM(GOALTENDED_IN.shots), 0) AS savePercentage
FROM GOALTENDED_IN
JOIN GAME ON GOALTENDED_IN.game_id = GAME.game_id
JOIN PLAYER ON GOALTENDED_IN.player_id = PLAYER.player_id
WHERE GAME.season = ? AND GAME.type = 'R'
GROUP BY PLAYER.player_id, PLAYER.firstName, PLAYER.lastName
HAVING COUNT(GAME.game_id) >= ?
ORDER BY savePercentage DESC
LIMIT ?;
