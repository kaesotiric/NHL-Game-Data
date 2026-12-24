import { reports } from './reports.js';
import { showResults } from './results.js';

const element = id => document.getElementById(id);
const worker = new Worker('./js/database.js');

let databaseReady = false;
let currentReport;
let currentSQL;
let request = 0;

function buildMenu() {
    let number = 1;
    for (const [name, report] of Object.entries(reports)) {
        const button = document.createElement('button');
        button.textContent = number + '. ' + report.title;
        button.id = name;
        button.onclick = () => selectReport(name);
        element('menu').append(button);
        number++;
    }
}

function fillSeasons() {
    for (let year = 2019; year >= 2000; year--) {
        if (year === 2004) continue; // NHL lockout
        const label = year + '–' + (year + 1);
        const value = year * 10000 + year + 1;
        element('season').add(new Option(label, value));
    }
    element('season').value = 20182019;
}

function fillTeams(teams) {
    for (const [code, name] of teams) {
        const label = name + ' (' + code + ')';
        element('teamA').add(new Option(label, code));
        element('teamB').add(new Option(label, code));
    }
    element('teamA').value = 'WPG';
    element('teamB').value = 'TOR';
}

function showInputs(name) {
    for (const input of document.querySelectorAll('#filters input, #filters select')) {
        const needed = currentReport.inputs.includes(input.id);
        input.parentElement.hidden = !needed;
        input.disabled = !needed;
    }
    const goalies = name === 'bestGoalies';
    element('minimumGames').max = goalies ? 100 : 2000;
    element('minimumGames').value = goalies ? 20 : 100;
}

async function selectReport(name) {
    // Ignore old replies if the visitor switches reports during a query.
    const selection = ++request;
    currentReport = reports[name];
    currentSQL = '';
    element('run').disabled = true;
    element('download').disabled = true;
    element('results').hidden = true;
    element('title').textContent = currentReport.title;
    element('description').textContent = currentReport.description;
    element('sql').textContent = 'Loading SQL…';
    element('parameters').textContent = '';
    for (const button of document.querySelectorAll('nav button')) {
        button.classList.toggle('active', button.id === name);
    }
    showInputs(name);

    try {
        const response = await fetch('./sql/' + name + '.sql');
        if (!response.ok) throw new Error('Missing SQL file for ' + name);
        const sql = await response.text();
        if (selection !== request) return;
        currentSQL = sql;
        element('sql').textContent = sql;
        if (databaseReady) runReport();
    } catch (error) {
        if (selection === request) element('message').textContent = error.message;
    }
}

function runReport() {
    if (!databaseReady || !currentSQL) return;
    request++;
    element('results').hidden = true;
    element('download').disabled = true;
    element('parameters').textContent = '';
    element('run').disabled = false;

    const values = {};
    for (const key of currentReport.inputs) {
        const input = element(key);
        if (!input.checkValidity() || !input.value.trim()) {
            element('message').textContent = 'Check the highlighted input and try again.';
            input.reportValidity();
            return;
        }
        const numeric = input.type === 'number' || key === 'season';
        values[key] = numeric ? Number(input.value) : input.value.trim();
    }
    if (values.teamA && values.teamA === values.teamB) {
        element('message').textContent = 'Choose two different teams.';
        return;
    }

    const parameters = currentReport.parameters(values);
    element('parameters').textContent = 'Bound values in order • ' + JSON.stringify(parameters);
    element('message').textContent = 'Running query…';
    element('run').disabled = true;
    worker.postMessage({ request, sql: currentSQL, parameters });
}

worker.onmessage = event => {
    const reply = event.data;
    if (reply.type === 'ready') {
        fillTeams(reply.teams);
        databaseReady = true;
        if (currentSQL) runReport();
        return;
    }
    if (reply.request !== undefined && reply.request !== request) return;
    element('run').disabled = !databaseReady;
    if (reply.type === 'error') {
        element('message').textContent = reply.message;
        return;
    }
    element('message').textContent = '';
    element('results').hidden = false;
    showResults(reply.result, currentReport);
};

worker.onerror = () => {
    element('message').textContent = 'Could not start SQLite. Check your connection and reload the page.';
};

element('filters').onsubmit = event => {
    event.preventDefault();
    runReport();
};
element('filters').onchange = runReport;

buildMenu();
fillSeasons();
selectReport('penalizedTeams');
