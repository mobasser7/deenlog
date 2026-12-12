# Deenlog

Log your daily salah, Quran and sadaqah, then see your whole year as a heatmap, like a GitHub contribution graph.

![Deenlog in dark mode](docs/screenshots/desktop-dark.png)

## Features

- Daily check-in for the five prayers, Quran amount and sadaqah
- Yearly heatmap with three views (Salah, Quran, Sadaqah), one year at a time
- Click a day to see what was logged
- Edit a past or present day; submitting an empty check-in removes that day
- Accounts with email and password, plus a display name you can change
- Dark mode by default, with a light theme
- Works on phones: the heatmap and controls scale down to narrow screens

## Screenshots

| Light mode | Phone |
|---|---|
| ![Light mode](docs/screenshots/desktop-light.png) | ![Phone](docs/screenshots/mobile-dark.png) |

![Check-in modal](docs/screenshots/checkin-modal.png)

## Tech stack

**Frontend:** React, Vite, TanStack Query, Zustand

**Backend:** Node.js 22, Express, SQLite (better-sqlite3)

**Auth and security:** bcrypt password hashing, JWT in an httpOnly cookie, rate limiting on login, register and the API

## How it works

- The server decides the date of each check-in from the user's time zone, and the user id comes from the verified login cookie, never from the request body.
- Login runs the same password check whether or not the email exists, so response time doesn't reveal which emails are registered.
- In production one Express server serves both the API and the built React app, so the login cookie stays same-origin.

## Run it locally

You need Node 22 or newer.

```bash
# 1. Backend
cd server
npm install
cp .env.example .env        # then set JWT_SECRET (see the file for how)
node --env-file=.env index.js

# 2. Frontend (in a second terminal)
cd client
npm install
npm run dev
```

Open http://localhost:5173.

To serve the built site from Express instead, run `npm run build` in `client`, then open http://localhost:3000.

## Demo data

To fill an account with a year of sample check-ins, register an account in the app, then run this from the `server` folder:

```bash
node --env-file=.env scripts/seedDemo.js you@example.com
```

It only changes the account you name, and it's safe to re-run.

## Ideas for later

- Streaks and totals
- Password reset by email
- Arabic and English interface

## Author

Built by Mobasser Mahatab ([@mobasser7](https://github.com/mobasser7)).

## License

[MIT](LICENSE)
