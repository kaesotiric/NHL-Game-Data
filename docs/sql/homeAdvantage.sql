SELECT g.season, COUNT(*) AS games, 100.0 * SUM(CASE WHEN pl.won = 1 THEN 1 ELSE 0 END) / COUNT(*) AS home_win_pct
FROM PLAYS_IN pl
JOIN GAME g ON g.game_id = pl.game_id
WHERE pl.HoA = 'home' AND g.type = 'R'
GROUP BY g.season
ORDER BY g.season;
