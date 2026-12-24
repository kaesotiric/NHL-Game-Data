SELECT official_name,
       COUNT(*) AS totalGames,
       1.0 * SUM(totalPenalties) / COUNT(*) AS pensPerGame
FROM (SELECT game_id, COUNT(*) AS totalPenalties
      FROM PENALTY
      GROUP BY game_id) gamePenalties
JOIN OFFICIATES ON gamePenalties.game_id = OFFICIATES.game_id
WHERE official_type = 'Referee'
GROUP BY official_name
HAVING COUNT(*) >= ?
ORDER BY pensPerGame DESC;
