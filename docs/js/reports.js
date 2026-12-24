// The order matches Main.java. Each key is the name of a file in sql/.
export const reports = {
    penalizedTeams: {
        title: 'Team penalties',
        description: 'Compare penalty minutes per game with regular-season win rates.',
        inputs: ['season'],
        metric: 'minutesPerGame',
        parameters: ({ season }) => [season]
    },
    referees: {
        title: 'Referees',
        description: 'Average penalties in games worked by each referee. Only games with recorded penalties count.',
        inputs: ['minimumGames'],
        metric: 'pensPerGame',
        parameters: ({ minimumGames }) => [minimumGames]
    },
    headToHead: {
        title: 'Head to head',
        description: 'One row per team per season, including playoffs where available.',
        inputs: ['teamA', 'teamB'],
        metric: 'wins',
        parameters: ({ teamA, teamB }) => [teamA, teamB, teamB, teamA]
    },
    arenas: {
        title: 'Arenas',
        description: 'Rank venues by average combined goals per game.',
        inputs: ['minimumGames', 'limit'],
        metric: 'avg_goals',
        // SQLite puts LIMIT after HAVING.
        parameters: ({ minimumGames, limit }) => [minimumGames, limit]
    },
    playerLookup: {
        title: 'Player lookup',
        description: 'Enter part of a first or last name to see the skater’s totals by season.',
        inputs: ['name'],
        metric: 'points',
        parameters: ({ name }) => ['%' + name + '%', '%' + name + '%']
    },
    bestGoalies: {
        title: 'Top goalies',
        description: 'Rank goalies by regular-season save percentage.',
        inputs: ['season', 'minimumGames', 'limit'],
        metric: 'savePercentage',
        parameters: ({ season, minimumGames, limit }) => [season, minimumGames, limit]
    },
    homeAdvantage: {
        title: 'Home advantage',
        description: 'How often did the home team win in each regular season?',
        inputs: [],
        metric: 'home_win_pct',
        parameters: () => []
    },
    majorPenalties: {
        title: 'Major penalties',
        description: 'Compare winning margins with and without major penalties. Severity is recorded from 2010–11. Games with missing severity are excluded.',
        inputs: ['season', 'goalDifference'],
        metric: 'avgGoalDifference',
        parameters: ({ season, goalDifference }) => [season, goalDifference]
    },
    shotAdvantage: {
        title: 'Shot advantage',
        description: 'Each game contributes two team appearances. Compare win rates by shots relative to the opponent.',
        inputs: ['season'],
        metric: 'winPercentage',
        parameters: ({ season }) => [season]
    },
    physicalAggressiveness: {
        title: 'Physical play',
        description: 'Compare hits, penalty minutes, scoring and wins. Hit data starts in 2002–03.',
        inputs: ['season'],
        metric: 'hitsPerGame',
        parameters: ({ season }) => [season]
    },
    countRows: {
        title: 'Database tables',
        description: 'Count records in each of the ten original tables.',
        inputs: [],
        metric: 'rows',
        parameters: () => []
    }
};
