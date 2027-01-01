# FoxBlox

A userscript that redesigns the Roblox website: rich game cards, shelves, bookmarks, a friends widget and themes.

> FoxBlox is an unofficial project and is not affiliated with Roblox Corporation.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/).
2. Open [foxblox.user.js](https://raw.githubusercontent.com/Vadim0102/FoxBlox/main/foxblox.user.js) and confirm the installation.
3. Reload roblox.com.

Updates are delivered from the `main` branch.

## Features

**Home page**
- No sidebar. Its items move to a menu under the logo, read from the current Roblox navigation.
- Continue, games your friends are playing now, Favorites, bookmarks, one merged Recommended grid and Standout games, in any order.
- Cards show players online, approval, number of ratings and visits.
- Filters by name, genre, rating, player count and update date; hide played, favorite, liked or disliked games.
- Marks on cards: played, favorite, liked, disliked, bookmarked, updated.
- Click a section title to open it as a full page with search, sorting and a random pick.

**Hover card**
- Screenshot gallery, description, creator, dates and playtime.
- Play, private server, favorite, bookmark, hide, notes and custom lists.
- Badges: how many you have, and the full list (loaded when you open the tab).
- Like and dislike without opening the game page.

**Friends widget**
- In-game friends first, search, pinning and notes.
- Hover a friend to see the game they are playing and join.
- Right-click a friend or a game for quick actions (Shift + right-click keeps the browser menu).

**Everywhere**
- Themes, custom CSS, per-button styling.
- Panel and private server button on game pages.
- `Ctrl+K` focuses the Roblox search.
- Random game picker, playtime tracking, settings export and import.

Open the settings from the friends widget or the Violentmonkey menu.

## Languages

English, Русский, 中文, Español, Português. The language and date format follow your browser; you can override the language in settings.

To add a language, add a block to the `I18N` object in `foxblox.user.js`. English strings are the keys, and missing entries fall back to English.

## Multiple tabs

Only one tab polls Roblox; the others reuse its results and share the cache.

## Reporting a bug

Open Settings → Log, press Copy and attach the text to your issue. User ids, names and access codes are masked, but please read it before posting.

## Privacy

Settings, bookmarks, notes and playtime are stored locally by your userscript manager. The script sends requests only to Roblox domains, using your current Roblox session.

## Limitations

- Playtime is counted only while at least one Roblox tab is open.
- The private server button joins an existing server or creates a free one. For paid servers it only shows the price and never spends Robux.
- Likes and dislikes are checked slowly, one visible game at a time, to stay within Roblox rate limits.
- Roblox changes its markup from time to time. If something breaks, open an issue with a screenshot.

## Works well with

[Roblox Play Overlay Button](https://github.com/Vadim0102/Roblox-Play-Overlay-Button)

## License

[Apache 2.0](LICENSE)
