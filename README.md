# Omnifantasy Board

A single self-contained HTML page for the Omnifantasy multi-sport draft league.
Pick any of the 12 owners from the dropdown to see their live entries, standings
position, full 20-pick book, and the remaining calendar.

## What it shows

- **What's Live** - remaining entries grouped by sport, biggest concentration, eliminated entries, and any sport the team has no exposure to
- **Standings** - points vs expected-points-remaining, so you can see who is projected to climb or fall, plus the scored-sport grid
- **The Book** - all 20 picks with computed snake pick numbers and live/out/scored status
- **Watch** - the remaining event calendar with each team's stake

## Sharing

The selected team is stored in the URL, so you can send someone a direct link to
their own view:

```
index.html?team=Brian%20Hoders
```

It also remembers the last team viewed in local storage.

## Hosting on GitHub Pages

1. Create a repo, for example `omni-board`.
2. Drop `index.html` in the root, commit and push.
3. Repo Settings > Pages > Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. The page goes live at `https://<user>.github.io/omni-board/`.

Nothing else is required. There is no build step, no dependencies, and no network
calls at runtime.

## Updating the data

All league data lives in the `LEAGUE_DATA` object in the first `<script>` block:

- `standings` - points, expected points, and scored-sport values per team
- `books` - each owner's draft slot and their 20 picks as `SPORT^Entry;SPORT^Entry;...`
- `scored` / `live` - which sports have finished
- `eliminated` - map of entry name to the reason it is out

Pick numbers are computed from the draft slot, so they do not need to be stored.

## Source files

The `index.html` is assembled from `style.css`, `body.html`, `data.js` and
`app.js`, which are kept separate for easier editing. Re-concatenate them in that
order if you prefer to work on the parts.

Data snapshot: July 19, 2026.
