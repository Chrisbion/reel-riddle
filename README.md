# Reel Riddle

A mobile-first movie guessing game: four emoji clues, 230 movies, three cinema editions. Play a full edition or a shuffled Quick 10. Reveal the title, release year, and a short description below the controls. The clue animation can be turned off and the preference stays in the browser.

The design borrows from cinema ticket stubs: three clear edition choices, a framed clue strip, and a steady action row. The Share game control uses the device share sheet when available and offers a copyable URL otherwise.

## Run locally

Open `index.html` directly for offline play. To test the share control, run `python3 -m http.server 8080` from this directory and open `http://localhost:8080`.

## Deploy

Import this repository in Vercel or run `npx vercel --prod` from this directory. Use the Other framework preset and keep the default root directory. The game is static: there is no build command, dependency install, database, account system, or environment variable.

Use the production URL for sharing. Friends play independently; the link does not synchronize rounds or scores across devices.
