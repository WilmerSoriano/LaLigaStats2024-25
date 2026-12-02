# La Liga Lens frontend

React, TypeScript, and Vite frontend for exploring the 2024–25 La Liga player statistics.

From this directory:

```sh
npm install
npm run dev
```

`npm run build` type-checks and creates the production build. Season data is imported from `../database/LaLiga_Data.csv` during the Vite build. The current backend does not expose a statistics API yet.

Portraits for selected players are loaded from Wikimedia Commons. Image source and license credits are available in the app; players without a portrait use initials.
