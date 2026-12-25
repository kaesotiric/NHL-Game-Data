## Project Background

This project was originally developed as a group project for **COMP 3380 – Database Concepts and Usage** at the **University of Manitoba**.

The objective was to apply relational database concepts through the complete database development lifecycle, from selecting a real-world dataset and designing a relational model to implementing a functional application that allows users to explore and analyze the data.

Our group selected historical NHL game data spanning 2000–2020 to investigate team performance, player statistics, officiating trends, and factors influencing game outcomes.

## Project Objectives

Throughout the course, we were required to:

- Research and select a real-world dataset containing multiple interconnected entities.
- Design an Entity-Relationship (ER) diagram representing entities, attributes, relationships, and constraints.
- Translate the ER diagram into a relational database schema.
- Apply normalization principles to minimize data redundancy and prevent update anomalies.
- Clean, transform, and populate the database using the original dataset.
- Establish primary keys, foreign keys, and referential integrity constraints.
- Develop meaningful analytical SQL queries using joins, aggregate functions, subqueries, and Common Table Expressions (CTEs).
- Build a user interface that allows users to interact with the database without writing SQL.
- Implement input validation and parameterized queries to protect against SQL injection.
- Document the database design, implementation decisions, limitations, and analytical findings.

## Original Implementation

The original application was developed using **Java, JDBC, and Microsoft SQL Server**, with a command-line interface running on the University of Manitoba's Aviary environment and a database hosted on Uranium.

The application supported 10 analytical queries, database population and management, input validation, and formatted query results.

## Web Adaptation

Following the completion of the course, the project was adapted into a standalone, browser-based application to make it publicly accessible without requiring university infrastructure or database credentials.

The web version preserves the original analytical queries and relational database structure while introducing an interactive interface built with HTML, CSS, JavaScript, and SQLite through sql.js.

Additional features include:

- Interactive data visualizations
- Dynamic query parameters
- Sortable and searchable result tables
- CSV exports
- Viewable SQL statements
- Browser-based SQL execution
- GitHub Pages compatibility

## Database design

### Relational database overview

The database has 10 tables. Each game has a home team and an away team. The `PLAYS_IN` table stores one row per team per game, including shots, goals and penalty minutes.

![Overview of Rinkside’s 10 tables and their main relationships](assets/nhl-overview.svg)

### Enhanced entity–relationship diagram

The EER model shows how players specialize into skaters and goalies. It also models goals and penalties as weak entities. An event number identifies a goal or penalty within a particular game, so its key includes the game ID.

<details>
<summary><strong>Expand the full EER diagram</strong></summary>

![NHL EER diagram showing entities, attributes, relationship cardinalities and player specialization](assets/nhl-eer.png)

</details>

[View the full-resolution diagram](assets/nhl-eer.svg) · [Open the editable Draw.io source](assets/nhl-eer.drawio)

### Normalization

A player can appear in hundreds of games. Storing their name and birth date in every game record would make a single correction easy to miss. Instead, `PLAYER` stores those details once. The `SKATED_IN` and `GOALTENDED_IN` tables reference the player by ID and store statistics for each appearance.

This separation also lets us add a player before their first game or remove an incorrect appearance without losing the player’s profile.
## Contributors

| Contributor | Contributions |
|-------------|---------------|
| **Carter Godfrey** | Authored reports for Stages 1, 3, 5, and the final submission. Contributed to ER diagram design and revisions, SQL query development, and final schema corrections. |
| **Nick Kozlowski** | Conducted initial dataset research, performed data cleaning, developed the Java interface, and contributed to ER diagram design and revisions. |
| **Charlotte Erkau** | Developed and refined ER diagrams, contributed to the Java interface and Stage 3 SQL queries, and produced the project demonstration video. |
| **Tioluwalese Adeosun** | Translated the ER model into a relational schema, contributed to Stage 5 and final SQL queries, and assisted with the final report. |
| **Kate Nabo** | Contributed to EER-to-relational schema mapping, database normalization, data cleaning, SQL query development, database configuration and population, Java interface testing, code refactoring, and final report documentation. |
