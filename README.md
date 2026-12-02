# La Liga Lens

A season dashboard for the 2024–25 La Liga player statistics dataset. Browse league-wide totals, leading scorers, player stats, and club-level goals, assists, and minutes.

## Run the frontend

```sh
cd frontend
npm install
npm run dev
```

Create a production build with `npm run build`.

## Data

The frontend reads `database/LaLiga_Data.csv` at build time. The current Spring Boot backend only serves a home page and does not expose statistics API endpoints yet, so the dashboard is powered directly by this CSV rather than making API requests.

Selected player portraits are loaded from Wikimedia Commons for players with matching portraits. The app links to each image source and includes artist and Creative Commons license credits; players without a portrait use initials instead.
