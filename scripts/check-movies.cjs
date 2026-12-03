const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../movies.js'), 'utf8');
const movies = vm.runInNewContext(source + '\nmovies', {}, { filename: 'movies.js' });
const editions = ['hollywood', 'kollywood', 'bollywood'];
assert.deepEqual(Object.keys(movies).sort(), [...editions, 'retired'].sort());

// shortcut: unlisted alternate titles need editorial review, use film IDs if imports need automatic matching.
const normalizeTitle = title => title.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const seen = new Map();

for (const [edition, list] of Object.entries(movies)) {
  assert(Array.isArray(list), `${edition} must be a list`);
  assert(edition === 'retired' || list.length > 0, `${edition} needs at least one movie`);

  for (const [index, movie] of list.entries()) {
    const row = `${edition} row ${index + 1}`;
    assert(Array.isArray(movie) && [4, 5].includes(movie.length), `${row} has an invalid format`);
    const [title, year, clues, explanation, aliases = []] = movie;
    const film = `${title} (${year}), ${row}`;
    assert(Number.isInteger(year) && year > 0, `${film} has an invalid release year`);
    assert(Array.isArray(clues) && clues.length === 4 && [...clues].every(clue => typeof clue === 'string' && clue.trim()), `${film} needs four clues`);
    assert(typeof explanation === 'string' && explanation.trim(), `${film} needs an explanation`);
    assert(Array.isArray(aliases), `${film} must list alternate titles as an array`);

    const keys = new Set();
    for (const name of [title, ...aliases]) {
      assert(typeof name === 'string' && normalizeTitle(name), `${film} has an invalid title`);
      keys.add(`${normalizeTitle(name)}:${year}`);
    }
    for (const key of keys) {
      assert(!seen.has(key), `Duplicate film: ${film} matches ${seen.get(key)}`);
      seen.set(key, film);
    }
  }
  console.log(`${edition}: ${list.length}`);
}
