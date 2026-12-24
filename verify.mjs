// Optional check using Node 24. No npm packages required.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { gunzipSync } from 'node:zlib';
import { reports } from './docs/js/reports.js';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const folder = mkdtempSync(join(tmpdir(), 'rinkside-'));
const file = join(folder, 'hockey.db');
const first = readFileSync('docs/data/hockey.gz.00');
const second = readFileSync('docs/data/hockey.gz.01');
writeFileSync(file, gunzipSync(Buffer.concat([first, second])));
const database = new DatabaseSync(file, { readOnly: true });

function check(name, values, expected) {
    const sql = readFileSync('docs/sql/' + name + '.sql', 'utf8');
    const parameters = reports[name].parameters(values);
    const rows = database.prepare(sql).all(...parameters);
    assert.equal(rows.length, expected, name);
    console.log(name, rows.length, 'rows');
    return rows;
}

try {
    const season = 20182019;
    const teams = check('penalizedTeams', { season }, 31);
    assert.equal(teams[0].teamName, 'Rangers');
    assert.equal(Math.round(teams[0].minutesPerGame * 82), 854);
    check('referees', { minimumGames: 100 }, 66);
    check('headToHead', { teamA: 'WPG', teamB: 'TOR' }, 18);
    check('arenas', { minimumGames: 100, limit: 10 }, 10);
    check('playerLookup', { name: 'Crosby' }, 15);
    check('bestGoalies', { season, minimumGames: 20, limit: 10 }, 10);
    check('homeAdvantage', {}, 19);
    check('majorPenalties', { season, goalDifference: 3 }, 2);
    check('shotAdvantage', { season }, 3);
    check('physicalAggressiveness', { season }, 31);
    check('countRows', {}, 10);
    check('playerLookup', { name: 'NoSuchSkaterHere' }, 0);
} finally {
    database.close();
    rmSync(folder, { recursive: true });
}
