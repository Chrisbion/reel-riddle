# Reel Riddle

A mobile-first movie guessing game with four emoji clues and three cinema editions. Reveal the movie below the controls, then choose **Wrong** or **Correct** to score for the active team and deal the next movie. Tap the other team’s score to pass the turn. Both teams share a shuffled lineup, including in Quick 10. Passing retires the outgoing clue even if it was unscored.

Choose 1, 2, or 5 minutes and press **Start** for an optional team timer. It keeps running as you score movies. The time’s-up overlay shows the active team’s score and lets you continue or pass. Passing resets the countdown for the next team.

Refreshing keeps both scores, the active team, the current movie, and the remaining lineup. **New match** clears both scores and reshuffles all the movies after confirmation. Opening the game in a fresh tab also starts a new match.

The design borrows from cinema ticket stubs with three edition choices, a framed clue strip, and a steady action row. The clue animation can be turned off and the preference stays in the browser. The Share game control uses the device share sheet when available and offers a copyable URL otherwise.

## Run locally

Open `index.html` directly with `movies.js` in the same folder. The game's **Download HTML** button exports a single file that works offline by itself. To test the share control, run `python3 -m http.server 8080` from this directory and open `http://localhost:8080`.

## Add movies

[`movies.js`](movies.js) is the record of every movie used in Reel Riddle. Search all editions and the `retired` list for the film's title and alternate titles before adding it. Add one row to the matching edition with the title, original release year, four emoji clues, and a short explanation. Add an optional array of alternate titles as the fifth field.

```js
["Film title", 2024, ["🎬", "🔍", "🎭", "🌟"], "A short explanation.", ["Alternate title"]],
```

Move films that leave the game to `retired` so they stay in the record.

Run `node scripts/check-movies.cjs` after editing the catalogue. The check catches repeated title-and-year pairs across editions and retired films, including recorded aliases. Different releases with the same title can coexist when their years differ.

## Deploy

Import this repository in Vercel or run `npx vercel --prod` from this directory. Use the Other framework preset and keep the default root directory. The game is static: there is no build command, dependency install, database, account system, or environment variable.

Use the production URL for sharing. Friends play independently; the link does not synchronize rounds or scores across devices.
