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
- Continue, Favorites, bookmarks, one merged Recommended grid and Standout games, in any order.
- Cards show players online, approval, number of ratings and visits.
- Filters by name, genre, rating, player count and update date.

**Hover card**
- Screenshot gallery, description, creator, dates and playtime.
- Play, private server, favorite, bookmark, hide, notes and custom lists.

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

## Privacy

Settings, bookmarks, notes and playtime are stored locally by your userscript manager. The script sends requests only to Roblox domains, using your current Roblox session.

## Limitations

- Playtime is counted only while at least one Roblox tab is open.
- The private server button joins an existing server or creates a free one. It never pays Robux.
- Roblox changes its markup from time to time. If something breaks, open an issue with a screenshot.

## Works well with

[Roblox Play Overlay Button](https://github.com/Vadim0102/Roblox-Play-Overlay-Button)

## License

[Apache 2.0](LICENSE)
