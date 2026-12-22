# Decision Planner

A simple, responsive browser-based planner for scheduling decisions and assigning them to a person.

## Features

- Add a decision with a responsible person, date, and 12-hour time
- Switch between AM and PM
- View scheduled decisions in a table
- Delete decisions directly from the table
- Responsive layout for desktop and mobile

## Getting Started

Decision Planner has no dependencies or build step. You can run it in either of these ways:

### Open directly

Open `index.html` in any modern browser.

### Use a local server

From the repository root, run:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Usage

1. Enter the decision to schedule.
2. Enter the person's name.
3. Select a date and enter an hour from 1 to 12.
4. Choose AM or PM.
5. Select **Add decision** to add it to the table.
6. Select **Delete** beside an entry to remove it.

Decisions are kept in memory for the current page session. Refreshing or closing the page clears the list.

## Project Structure

- `index.html` — page structure and form markup
- `style.css` — layout, styling, and responsive styles
- `script.js` — form handling, time selection, and table updates

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
