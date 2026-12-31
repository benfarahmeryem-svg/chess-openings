# ♟ ChessOpener

A web app for learning chess openings, with a real SQL database running in the browser.

**[Open the live demo](https://benfarahmeryem-svg.github.io/chess-openings/)**

![SQL Lab: challenges on the left, SQL editor and results on the right](docs/sql-lab.png)

## Why I built it

I'm training as a database administrator and I love chess. I wanted a project that let me practise schema design and SQL on a subject I enjoy, in a form anyone can try without installing a database.

## What it does

**Database features**

- **SQL Lab:** write and run queries on a SQLite database, with 8 challenges, hints and solutions
- **DB Monitor:** game statistics queried from that database and refreshed every 5 seconds

**Chess features**

- **Explorer:** 8 openings with their moves, key ideas, variations, a video and results from master games
- **Strategy:** 18 short lessons, 10 on the basics and one plan per opening, where you find the move on the board
- **Practice:** learn a line and the reason for each move, then replay it from memory and review missed moves
- **Quiz:** find the next move from a random position
- **Read aloud:** a voice reads the explanations in Strategy, Practice and Quiz
- **Notation guide:** an interactive introduction to reading chess moves
- **Progress:** accuracy per opening, saved in the browser

It can also be installed on a phone and works offline, apart from the videos. Without a connection, the master-game results come from a saved copy.

| Practice | DB Monitor |
|---|---|
| ![Practice board](docs/practice.png) | ![DB Monitor dashboard](docs/db-monitor.png) |

## The database

```mermaid
erDiagram
    openings ||--o{ games : "opening_id"
    players ||--o{ games : "white_player_id"
    players ||--o{ games : "black_player_id"
    players ||--o{ player_ratings : "player_id"
    openings {
        int id PK
        text name
        text eco
        text color
        text first_moves
    }
    players {
        int id PK
        text name
        text country
    }
    games {
        int id PK
        int opening_id
        int white_player_id
        int black_player_id
        text result
        text played_date
        int moves
    }
    player_ratings {
        int id PK
        int player_id
        int elo
        text recorded_date
    }
```

Indexes cover `games(opening_id)`, `games(played_date)` and `player_ratings(player_id)`.

The challenges practise joins, conditional aggregation, `HAVING`, date functions, subqueries, window functions and CTEs. For example, this query finds players with more wins than average:

```sql
WITH wins AS (
  SELECT p.name, COUNT(*) AS win_count
  FROM games g
  JOIN players p
    ON (g.white_player_id = p.id AND g.result = '1-0')
    OR (g.black_player_id = p.id AND g.result = '0-1')
  GROUP BY p.id
)
SELECT name, win_count
FROM wins
WHERE win_count > (SELECT AVG(win_count) FROM wins)
ORDER BY win_count DESC;
```

## Technical choices

- **SQLite through WebAssembly ([sql.js](https://sql-js.github.io/sql.js/)):** visitors get a real SQL engine with no server to run.
- **Plain HTML, CSS and JavaScript:** there is no framework or build step.
- **Service worker:** keeps the app available offline.

## Run it locally

```bash
git clone https://github.com/benfarahmeryem-svg/chess-openings.git
cd chess-openings
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

| File | Role |
|---|---|
| `index.html`, `style.css`, `app.js` | Page, styles and navigation |
| `data.js`, `explorer.js` | The openings and their page |
| `lessons.js`, `strategy.js` | The strategy lessons and the page that runs them |
| `stats.js` | Saved master-game results, used when Lichess can't be reached |
| `board.js`, `practice.js`, `quiz.js`, `notation.js` | Board and learning modes |
| `voice.js` | Reads explanations aloud with the device's own voices |
| `sqllab.js`, `monitor.js` | Database, SQL challenges and dashboard |
| `sw.js`, `install.js` | Offline use and installation |

To add an opening, add an entry to `OPENINGS` in `data.js`, and a lesson with its plan to `lessons.js`.

## Known limits

- **Sample data:** the games and ratings are randomly generated. They are not real results of the players named.
- **Simulated metrics:** in DB Monitor, the query log and the "Performance Sim" card show example values.

## Credits

Master-game statistics come from the [Lichess opening explorer](https://lichess.org/api#tag/Opening-Explorer). Built by [Meryem Benfarah](https://github.com/benfarahmeryem-svg). Chess piece images are licensed CC BY 4.0; see [pieces/CREDITS.md](pieces/CREDITS.md). The licenses for sql.js and the Inter font are in `vendor/`.
