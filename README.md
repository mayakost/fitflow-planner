# 💪 FitFlow — Weekly Workout Planner

A clean, zero-dependency web app for planning your training week. Browse an
exercise library, drop exercises onto any day with custom sets and reps, check
them off as you complete them, and track your weekly volume and muscle-group
balance on a stats dashboard.

No build step, no backend, no accounts — open `index.html` and go. Your plan is
saved locally in the browser.

## Features

- **Exercise library** — 20 seeded exercises with search and filters by muscle
  group and equipment.
- **Weekly planner** — a 7-day board; add exercises with custom sets/reps and
  tick them off as done. Week-completion percentage updates live.
- **Weight tracker** — log your bodyweight for each day of the week in kg or lb,
  see your latest/average/weekly change at a glance, and watch a trend chart
  update live. Switching units converts existing entries automatically.
- **Stats dashboard** — totals for exercises, sets, completed work, and training
  volume, plus a muscle-group balance chart.
- **Persistent** — your plan is stored in `localStorage`, so it survives reloads.
- **Responsive** — works on desktop and mobile.

## Tech stack

Plain HTML, CSS, and vanilla JavaScript — intentionally no frameworks or build
tooling, so it runs anywhere static files can be served.

| File         | Purpose                                   |
|--------------|-------------------------------------------|
| `index.html` | Markup and view structure                 |
| `styles.css` | All styling (dark theme, responsive grid) |
| `data.js`    | Seed exercise library and day list        |
| `app.js`     | App logic, state, and persistence         |

## Running locally

Just open the file:

```bash
open index.html
```

Or serve it with any static server (recommended, avoids file:// quirks):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Local development

There are no dependencies to install and no build step — it's plain HTML, CSS,
and vanilla JavaScript. Clone the repo and serve the files with any static
server, then edit the source and refresh your browser to see changes.

```bash
git clone https://github.com/mayakost/fitflow-planner.git
cd fitflow-planner
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

Because it's fully static, you can host it on GitHub Pages, Netlify, or any
static host. For GitHub Pages: push to GitHub, then enable Pages on the default
branch in the repository settings.

## License

MIT — see [LICENSE](LICENSE).
