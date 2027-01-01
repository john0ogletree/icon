# Icons for john0ogletree.github.io

Tab icons, home-screen icons, and link card icons for john0ogletree.github.io and its sites, served at [john0ogletree.github.io/icon](https://john0ogletree.github.io/icon).

## In plain words

This repo keeps the icons for the john0ogletree.github.io family of sites in one place.
Pictures and share cards are listed in the `media` gallery at `john0ogletree.github.io/media`; each picture is in its own single-file repo under `john0ogletree.github.io`.

## Words used here

- **Tab icon (favicon):** the small picture in a browser tab.
- **Home-screen icon:** the picture on a phone home screen.
- **Share card:** the picture shown when a link is shared. Share cards live in single-image repos under `john0ogletree.github.io` and are listed at `john0ogletree.github.io/media`.
- **Web manifest:** a small setup file. It gives a site a name, colours, and icons, and lets a visitor add it to a phone home screen.
- **Service worker:** a small helper that saves copies of the site's files in the browser for offline use.
- **Style sheet:** a file that tells web pages how to look.
- **Helper script:** a small set of instructions that the browser runs.
- **SVG:** a vector picture file. It stays sharp when it is made larger.
- **PNG:** a common picture file type.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.

## What is here

The files in the main folder are for john0ogletree.github.io/icon itself:

- `favicon.svg`, `favicon.ico` — the tab icon and its small fallback.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — the home-screen icons (the last one is for iPhone and iPad).

Each site folder holds its icons:

- `jao/` — the link page.
- `media/` — the pictures page.
- `resume/`, `calc/`, `check/`, `midnight/`, `minesweeper/`, `snake/`, `2048/`, `markdown/`, `storyline/`, `privacy/`, `review/`, `video/`, `banner/`, `css/`, `tip/` — the matching site.
- `links/` — local SVG icons for the other link cards on john0ogletree.github.io/Link-in-bio: GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X, and Twitch.

Each site folder follows the same file names:

- `favicon.svg` — the tab icon.
- `favicon.ico` — one 32 × 32 fallback image.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — home-screen icons at 192 × 192, 512 × 512, and 180 × 180.

## The icon style

In light mode, each tab icon and home-screen icon shows the black **J** mark on white.
john0ogletree.github.io/Link-in-bio keeps the mark alone. For the other sites, the J ring frames one bold picture:
an ID badge for the resume, a calculator, a check mark, a moon and star, a shield with a keyhole, a dollar sign for the tip widget, a flag for the banner, curly braces for css, a picture frame for the media site, a laurel wreath around a sunny hill landscape for Storyline, a film strip with a play triangle for video, a gold star for reviews, a mine with sparks for Minesweeper, a snake for Snake, a grid of four tiles for 2048, and a Markdown badge with an M and a down arrow for Markdown Preview.

Each site also has a small `favicon.ico` fallback for old browsers, bookmarks, and crawlers. It is one 32 × 32 image made from the same art as `favicon.svg`.
Each `favicon.svg` follows the light or dark setting of the device. In dark mode the tile turns near-black (`#0a0a0a`) and the ring turns white. The coloured picture in the Storyline icon keeps its colours.
Chrome, Edge, and Firefox switch the tab icon with the device setting. Safari keeps the light version. The `favicon.ico` fallback and the home-screen icons stay light in both modes.

The `links/` icons use the same white tile, near-black dark tile, and dark-mode switch as the tab icons.
GitHub, Facebook, Bluesky, Instagram, Threads, TikTok, X, and Twitch show the J ring around their mark. GoFundMe and Chuffed keep their own pictures.

## How to use it

Load an icon by its address, for example:

- `https://john0ogletree.github.io/icon/jao/favicon.svg`
- `https://john0ogletree.github.io/icon/calc/icon-192.png`
- `https://john0ogletree.github.io/icon/links/github.svg`

Pages that load icons from `john0ogletree.github.io/icon` must allow that address in their content security policy `img-src` rule.

## The page

The home page shows every site favicon and every link card icon.
It loads the style sheets `kernel.css` and `media.css` from `john0ogletree.github.io/css` and the shared helper script `site.js?v=1` from `john0ogletree.github.io/js`.
It also loads the shared search box script `search.embed.js` from `john0ogletree.github.io/search`; the search box filters the icon cards as you type.
Its footer has an About this site note, an Updated December 31, 2026 date, a **Share this page** button, links to `john0ogletree.github.io/Link-in-bio`, `john0ogletree.github.io/media`, Updates, and the privacy policy, and the **Auto / Light / Dark** theme buttons.

`404.html` is the shared not-found page. The service worker keeps the page, the icons it shows, the shared style sheets, and `site.js` for offline use in the saved copy `icon-page-v8`.

The sites have no build step and no ready-made code packages.
