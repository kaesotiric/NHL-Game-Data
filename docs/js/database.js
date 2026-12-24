// This worker keeps SQLite off the main thread while the page stays responsive.
const library = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/';
let database;

async function loadDatabase() {
    importScripts(library + 'sql-wasm.js');
    const SQL = await initSqlJs({ locateFile: file => library + file });

    // Two pieces keep each download below the GitHub web upload limit.
    const parts = [];
    for (const file of ['hockey.gz.00', 'hockey.gz.01']) {
        const response = await fetch('../data/' + file);
        if (!response.ok) throw new Error('Missing database part: ' + file);
        parts.push(await response.blob());
    }

    const stream = new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'));
    const bytes = await new Response(stream).arrayBuffer();
    database = new SQL.Database(new Uint8Array(bytes));
    database.run('PRAGMA query_only = ON');

    const teams = database.exec('SELECT abbreviation, teamName FROM TEAM ORDER BY teamName');
    postMessage({ type: 'ready', teams: teams[0].values });
}

function runQuery(sql, parameters) {
    const statement = database.prepare(sql);
    try {
        statement.bind(parameters);
        const columns = statement.getColumnNames();
        const rows = [];
        while (statement.step()) {
            rows.push(statement.getAsObject());
        }
        return { columns, rows };
    } finally {
        statement.free();
    }
}

self.onmessage = event => {
    const { request, sql, parameters } = event.data;
    try {
        const result = runQuery(sql, parameters);
        postMessage({ type: 'result', request, result });
    } catch (error) {
        postMessage({ type: 'error', request, message: error.message });
    }
};

loadDatabase().catch(error => {
    postMessage({ type: 'error', message: 'Could not load SQLite or the database. ' + error.message });
});
