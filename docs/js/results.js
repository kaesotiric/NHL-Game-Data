import { reports } from './reports.js';

// Keep SQL values and column names intact. Formatting is for display only.
const element = id => document.getElementById(id);
const pageSize = 10;

let columns;
let allRows;
let visibleRows;
let report;
let page;
let sortColumn;
let ascending;

export function showResults(result, selectedReport) {
    columns = result.columns;
    allRows = result.rows;
    report = selectedReport;
    sortColumn = null;
    element('search').value = '';
    filterRows();
}

function filterRows() {
    const search = element('search').value.toLowerCase();
    visibleRows = allRows.filter(row =>
        Object.values(row).join(' ').toLowerCase().includes(search)
    );
    page = 0;
    if (sortColumn) sortRows();
    drawChart();
    drawTable();
}

function sortRows() {
    visibleRows.sort((left, right) => {
        const a = left[sortColumn];
        const b = right[sortColumn];
        if (a === b) return 0;
        if (a === null) return 1;
        if (b === null) return -1;
        const order = a < b ? -1 : 1;
        return ascending ? order : -order;
    });
}

function changeSort(column) {
    ascending = column === sortColumn ? !ascending : true;
    sortColumn = column;
    page = 0;
    sortRows();
    drawTable();
}

function format(value, column) {
    if (value === null) return '—';
    if (column === 'season') {
        const year = Math.floor(value / 10000);
        return year + '–' + (year + 1);
    }
    if (typeof value !== 'number') return value;
    if (column === 'savePercentage') return value.toFixed(3);
    // The first Java report returns a fraction. The other two return percentages.
    if (column === 'winPercentage' && report === reports.penalizedTeams) {
        return (100 * value).toFixed(2) + '%';
    }
    if (['winPercentage', 'home_win_pct', 'largeMarginPct'].includes(column)) {
        return value.toFixed(2) + '%';
    }
    return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function append(parent, tag, text, className) {
    const child = document.createElement(tag);
    if (text !== undefined) child.textContent = text;
    if (className) child.className = className;
    parent.append(child);
    return child;
}

function drawTable() {
    const head = element('head');
    const body = element('body');
    head.replaceChildren();
    body.replaceChildren();
    const header = append(head, 'tr');
    for (const column of columns) {
        const cell = append(header, 'th');
        let arrow = ' ↕';
        if (column === sortColumn) arrow = ascending ? ' ↑' : ' ↓';
        const button = append(cell, 'button', column + arrow);
        button.onclick = () => changeSort(column);
    }

    const start = page * pageSize;
    const end = Math.min(start + pageSize, visibleRows.length);
    for (const row of visibleRows.slice(start, end)) {
        const line = append(body, 'tr');
        for (const column of columns) {
            append(line, 'td', format(row[column], column));
        }
    }

    const count = visibleRows.length;
    element('status').textContent = count ? (start + 1) + '–' + end + ' of ' + count : 'No matches';
    element('count').textContent = count;
    element('prev').disabled = page === 0;
    element('next').disabled = end === count;
    element('download').disabled = count === 0;
}

function label(row) {
    if (row.abbreviation) return row.abbreviation + ' ' + format(row.season, 'season');
    if (row.teamName) return row.teamName;
    if (row.lastName) {
        const name = row.firstName + ' ' + row.lastName;
        return row.season ? name + ' ' + format(row.season, 'season') : name;
    }
    return format(row[columns[0]], columns[0]);
}

function drawChart() {
    const feature = element('feature');
    feature.replaceChildren();
    const metric = report.metric;
    const leaders = visibleRows
        .filter(row => row[metric] !== null)
        .sort((a, b) => b[metric] - a[metric])
        .slice(0, 5);

    if (!leaders.length) {
        append(feature, 'strong', 'No recorded values. Try another filter or season.');
        return;
    }
    const leader = leaders[0];
    const summary = append(feature, 'div');
    append(summary, 'div', 'Highest in view', 'tag');
    append(summary, 'strong', label(leader), 'name');
    append(summary, 'div', format(leader[metric], metric), 'big');
    append(summary, 'div', metric, 'metric');

    const bars = append(feature, 'div');
    for (const row of leaders) {
        const bar = append(bars, 'div', undefined, 'bar');
        append(bar, 'span', label(row)).title = label(row);
        const track = append(bar, 'div', undefined, 'track');
        const fill = append(track, 'div');
        fill.style.width = 100 * row[metric] / (leader[metric] || 1) + '%';
        append(bar, 'b', format(row[metric], metric));
    }
}

function quote(value) {
    return '"' + String(value ?? '').replaceAll('"', '""') + '"';
}

function downloadCSV() {
    const lines = [columns.map(quote).join(',')];
    for (const row of visibleRows) {
        lines.push(columns.map(key => quote(row[key])).join(','));
    }
    const file = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = report.title + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

element('search').oninput = filterRows;
element('download').onclick = downloadCSV;
element('prev').onclick = () => {
    page--;
    drawTable();
};
element('next').onclick = () => {
    page++;
    drawTable();
};
