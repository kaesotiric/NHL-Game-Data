WITH matchup AS (
    SELECT season, game_id
    FROM GAME
    JOIN TEAM home ON GAME.home_team_id = home.team_id
    JOIN TEAM away ON GAME.away_team_id = away.team_id
    WHERE (home.abbreviation = ? AND away.abbreviation = ?)
       OR (home.abbreviation = ? AND away.abbreviation = ?)
)
SELECT season, abbreviation, SUM(CAST(won AS INT)) AS wins
FROM TEAM
JOIN PLAYS_IN ON TEAM.team_id = PLAYS_IN.team_id
JOIN matchup ON PLAYS_IN.game_id = matchup.game_id
GROUP BY season, abbreviation
ORDER BY season, abbreviation;
