WITH game_totals AS (
    SELECT game_id, SUM(goals) AS total_goals
    FROM PLAYS_IN
    GROUP BY game_id
)
SELECT g.venue, COUNT(*) AS games,
       AVG(CAST(gt.total_goals AS FLOAT)) AS avg_goals
FROM GAME g
JOIN game_totals gt ON gt.game_id = g.game_id
GROUP BY g.venue
HAVING COUNT(*) >= ?
ORDER BY avg_goals DESC
LIMIT ?;
