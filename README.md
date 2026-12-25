# Rinkside
Explore NHL games from **2000–01 through 2019–20** with 10 interactive SQL reports. Compare two teams across seasons, look up a skater’s scoring history, or see how often teams win when they outshoot their opponents.

Rinkside runs the original reports against a read-only SQLite database using [sql.js](https://github.com/sql-js/sql.js). No database account or university network connection is required.

[Read the project report](REPORT.md) for the COMP 3380 project background, database diagrams, SQL analysis and team contributions.

## Run with GitHub Pages
**Live Demo:** [Explore Rinkside](https://kaesotiric.github.io/NHL-Game-Data/)

## Run locally

You’ll need Python 3, a modern browser and an internet connection to load sql.js from cdnjs. Python serves the files locally. The browser runs the SQL.

1. Clone or download the repository and open a terminal in the folder containing `docs/`.
2. Start a local server with the command for your system.

**Windows**

```powershell
py -m http.server 8000 --bind 127.0.0.1 --directory docs
```

**macOS or Linux**

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost:8000](http://127.0.0.1:8000/) and allow the database to load. Press **Ctrl+C** in the terminal to stop the server.

The first load transfers about 33 MiB of compressed data. Keep both files in `docs/data/` together. Opening `index.html` directly skips the server the browser needs to load the SQL files and worker.

## Run your first query

1. Select **Shot advantage** from the menu.
2. Choose **2018–2019** and click **Run query**.
3. Find the **More shots** row. You should see 626 wins in 1,234 team appearances, a win rate of **50.73%**.

Open **View SQL** to inspect the query and its parameters. Click a column heading to sort, type in **Filter results** to narrow the rows, or select **Export CSV** to save all matching rows across pages.

For the complete list of queries, see the [report directory](REPORT.md#explore-the-reports).
