# karmir-arev site notes

Personal site of marita (karmirarev). Live at https://կարմիրարեւ.հայ (punycode
https://xn--y9aamws5a2fcbv.xn--y9a3aq). Static files, no build step. Pushing to
`main` on GitHub publishes it within a minute or two.

## Look and feel (keep it exactly like this)

- Beige paper `rgb(212,211,200)` with the light-blue dot grid, fixed behind the page.
- Font: `'Courier New', monospace` everywhere. All text lowercase, including dates and small labels (no `text-transform: uppercase`
  anywhere, marita does not want capitals). Titles are the same
  font, bold, in purple.
- Armenian letters use FreeMono (`fonts/FreeMono-armenian.woff2`, GNU FreeFont, GPL with font
  exception, credit in `fonts/CREDITS.txt`), cut down to only the Armenian letters (20KB
  instead of the 584KB full font, made with fontTools `pyftsubset`). It is first in the `body` font stack with a
  `unicode-range`, so any Armenian text picks it up and everything else stays Courier.
  Do not use the Antique font: its license forbids hosting it.
- Colours are CSS variables in `site.css`:
  - `--maroon: #52222b` deep wine. Titles, borders, chips, the `+`/`-` squares. (Palette changed sep 2026: before it was purple `#911254`, green `#129150`,
    lime `#E4F882`, lilac `#C1BCD7`. Marita also tried darker plums, an ATNN palette and a
    matcha/velvet one; she kept the beige paper, the blue dots and ink text and took only
    these four colours.)
  - `--green: #b3ae5a` olive. Current page pill, green buttons, happy pill; text on it is
    ink `#1b1b1b`, not white (white is unreadable on it).
  - `--lime: #c4bab5` warm grey. Hover fill on menu links and buttons. Picked from a row of
    swatches after trying lime, light blue, dusty pink, peaches and a paler grey `#d7d0cd`
    (too close to the paper, invisible) and orange `#c56e3b` (too harsh). Orange stays
    only as the menu's notebook margin line (`rgba(197,110,59,0.6)`).
  - `--lilac: #C1BCD7` the soft lilac-blue marita calls "the light blue". Box shadows
    `4px 4px 0 #C1BCD7`, tag pills, plant drops, essay quote background.
  - `--orange: #c56e3b`. Every dashed separation line (between sections, events,
    drawing types, fact sheet rows, the games groups, above "elsewhere") and the menu's
    notebook line. Also the update log's dashed timeline line. The menu tree lines and
    the essay quote connector lines stay deep wine.
  - Organisms (`toys.js`): `PLUM` is `#52222b`, `PLUM2` `#9a5a66`.
  - Text is `#1b1b1b` (`--ink`). Links are ink with a thin purple underline. Never bright blue.
- Dark mode (sep 2026; it was the default until nov 2026, now light is): `:root[data-theme="dark"]` in
  `site.css` swaps the variables (paper `#221d1f`, ink `#e2dfd3`, `--maroon` becomes pink
  silk `#d6a6b1`, hover `#3d3538`, lilac `#4a4562`, dots `#2c6470`); green and orange
  stay. So new colours must be variables, never hard-coded (text on the green pill stays
  `#1b1b1b`). The switch is `.theme-notch` from `nav.js`: the left box's top right corner
  is cut inward and holds a sun and a moon in squares, the current one filled green.
  `nav.js` wraps `#wing` in `.wing-wrap` so the notch survives `show()` replacing the
  wing; pages without a left box (credits) get it on the menu instead (it was on the
  menu first, but it got in the guy's way). Dark only when `localStorage` `theme` is
  `dark` (the visitor picked the moon); a one-line script in every page's `<head>` sets it before the page draws, so
  there is no flash. `toys.js` draws the creatures on the dark paper in pink when dark.
- Boxes (left wing, menu, portfolio cards, game cards): 1px purple border,
  `border-radius: 14px`, the lilac shadow, solid paper background so dots do not show through.
- The left wing is a plain box (marita removed its notebook lines). The menu box has one
  orange notebook margin line 21px in from its left side (menu padding-left 34px), a background gradient on `.menu` and
  `.links-box` so the sticky elsewhere part keeps it too.
- Green outline on hover for gallery pictures and event photos. Lightbox on click.
- Icons: hollow purple squares for sections, green filled square for home and elsewhere,
  hollow circles for the elsewhere links. No emoji anywhere on the site.
- Things marita rejected, do not bring back: fading/opacity transitions, image tiles on
  the home page, a map in the menu, bright blue links, bold
  that switches to a different-looking font.

## Layout

Every main page is three parts: `.wing` (left box), `.content` (middle), `.side` on the
right which holds `.menu`, one box with the page tree and, at its bottom, `.links-box`
("elsewhere"), both rendered by `nav.js`. The links sit under a dashed line and are
`position: sticky; bottom: 21px` (the page padding plus the border, so they sit exactly
where they sit on a short page), so on long pages they ride along the bottom of the
screen and settle at the bottom of the menu box at the end (not sticky under 700px). Wing and menu are `min(400px, 28vw)` wide and stretch to the full page
height. Under 700px the order is menu, content, wing, and an empty wing is hidden.

Section pages (`projects`, `arts-and-crafts`, `thinking-out-loud`) keep every subsection
inline in one `index.html`: a `sections` object of template strings keyed by name, a
matching `wings` object for what goes in the left box, and `show(key)` swaps
`#content` and `#wing`. Every section has a plain address (`/projects/games/`,
`/projects/kami-hovani/`), no `#` anywhere (dec 2026: linkedin cuts the `#...` off a link).
`route.js` (`siteRoute(base, ...)`, loaded before the page script) picks the section from the
address, sets the tab title and fires a `route` event that `nav.js` listens to. Clicks inside
the same section page swap in place with `history.pushState` (`goRoute()`, called from the
click handler in `nav.js`), and old `#` links are rewritten to the plain address.
The plain section address shows the landing view: `showLanding()` puts the page's first view
back (the landing nodes are kept in `landing` at load).

Each address is a real file: `tools/pages.py` copies the section's `index.html` to
`SECTION/KEY/index.html` for every `/SECTION/KEY/` link in `nav.js`, with its own title and
share preview tags (name, blurb and cover from `GAMES`; the cover as jpg in
`projects/covers/share/`). Never edit those copies by hand. After ANY change to a section's
`index.html` or the menu, and after every `?v=N` bump, run
`uv run --no-project --with pillow python tools/pages.py` and commit what it made. It skips
hand-made pages and deletes copies whose menu entry is gone. The section pages have a
`<base href="/SECTION/">` so `./` paths work from every address; because of it, never
write `href="#..."` links in them.

The landing view of each section page shows its subpages as folder cards
(`<div class="folders" data-folders="/projects/">`): `folders()` in `nav.js` fills
them from that page's `NAV` children, so a new menu entry gets a folder by itself.
The home page has the same (`data-folders="/"`), made from the top-level entries
except home and credits (`noFolder: true`, it is a footnote, not a section), behind a dashed orange line (`.home-folders`).
They are plain file-explorer folders in a grid: paper fill, wine outline, a small
tab on top (`::before`), the lilac shadow, warm grey on hover. Each shows only the
name and how many items are inside: the number of children, or for a section on its
own page the gallery pictures (else 3d models, else events) in `sections`; an empty
gallery says "empty". Entries that are texts, not folders (essays), have
`doc: true` in `NAV` and show as a small document icon instead (`DOC` svg in
`nav.js`: page with a folded lilac corner, solid fake text lines (marita asked for continuous, not dotted), shadow that follows
the cut corner), with the name underneath like a file name, small and not bold.
The thinking-out-loud landing uses a file-explorer "content view" instead
(`.folders.content-view`, `fileRow()` in `nav.js`): one row per essay between dashed
orange lines, a small document icon, the name, and on the right the word count and the
reading time (200 words a minute), worked out from `sections`. No text preview and no
"essay" label (marita removed them). Rows fill warm grey on hover. On arts-and-crafts the animal parade sits in the flow under
them (`.content` is a flex column there) so they never overlap.
Marita tried and dropped (sep 2026): a stack of coloured library index cards with
stepped tabs, old prints and fabric scraps as pictures (kept in
`~/Documents/folder-pictures`), and a dashed line to an item count and last update
date. Do not bring those back.

## Menu

`nav.js` holds the whole tree in `NAV` and the outside links in `LINKS`. Buy me a coffee is
separate, in `SUPPORT`, under its own "support me here" title below the elsewhere links.
The last menu entry is "credits" (`/credits/`, its own page with a small table
`table.credits`: what / where on the site / from). It has no children in the menu (marita removed them) but always shows a `+` in its
square (`plus: true`, `.nav > li.plus::before`). Add a table row when
something new is borrowed.
On the home page only, that whole title cycles through, one colour at a time, matcha, velvet, monarch, pink silk, moss and
cornflower (`#b4a64b #591e2a #d2682b #d6a6b1 #464719 #98a8d9`) (CSS `rainbow`
keyframes with `steps(1)`, half a second each, switching without fading). Its square
follows along (`background: currentColor`). Adding a page
means adding an entry there. Links with `newTab: true` open in a new tab (used for all
outside links). The current page gets the green pill, its
parents are unfolded.

## Click sound

Clicking anything clickable (links, buttons, toggles, cards, gallery pictures, organism
covers, the lightbox, the 3D model; the list is `CLICKABLE` in `nav.js`) plays
`click-hard.mp3`: the first click of Mixkit's "mouse hard clicking" (mixkit-mouse-hard-
clicking-1111, free Mixkit licence), trimmed to 0.13s with a short fade. Marita picked it
after trying a creamy pitched-down keyboard click, a synthesized "bloop", a clear mouse
click and a light switch tap. Each click is pitched a few percent up or down at random
so repeats do not sound robotic. Empty space stays silent. Played through Web Audio so quick clicks overlap;
fetched when the page loads, and links that load a page (including a reload) wait until
the pop has finished, plus the speaker delay, before leaving (at most 500ms). Hash links,
new-tab links and outside links are left alone.

## The guy in the menu

`guy.gif` (a walking beet, see-through, trimmed from her download) sits at the right edge
of the menu box, level with the current page's green pill. `placeGuy()` in `nav.js`
positions him inside `.side` with his body (63% down the image, below the leaf) on the
row's vertical middle, and he stays anchored to that row: on section changes he jumps
straight to the new one (marita did not want him walking up and down), and he hides when
the current page is folded away. She asked for him, so the old "no animated character" rule does not apply
to him. The menu tree keeps 30px free on the right for him, and its links are
`display: inline` with `box-decoration-break: clone`, so a long label that wraps gets a
pill hugging each line instead of one box stretched to the full width.

## Adding a game

Every game has its own page at `/projects/KEY/`, built from one entry in the `GAMES`
list in `projects/index.html`. The games grid, the game page (content) and the
"at a glance" fact sheet (wing) are all made from that entry, so there is no html
to copy.

1. Add an entry to `GAMES`:
   ```js
   {
     key: 'my-game',                 // address and toys.js key
     jam: true,                      // only for game jam games, listed under "game jams"
     name: 'my game',
     tag: 'mobile game',             // or 'video game'
     blurb: 'one line for the card',
     about: ['paragraph', 'paragraph'],
     did: ['thing i did', 'another'],
     facts: { genre: 'top-down puzzle', platform: '', engine: '', status: '', year: '', role: '' },
     tools: ['aseprite', 'blender'],
     links: { play: '', itch: '', store: '', github: '', gdd: '' },
     shots: ['./shots/my-game-1.png']
   }
   ```
   The fact sheet always shows every fact and "additional tools", with `-` for empty
   ones, so marita can see what is left to fill in. `genre` is what kind of game it
   is (not "mobile game", that is what `tag` and `platform` are for). `tools` is only
   for extra tools beyond the engine; never repeat the
   engine there.
   Empty fields, links and lists are simply not shown. The way to play is always the green button: `play` if there is one, otherwise `itch`,
   then `store`, then `appstore`.
   Other link keys: `appstore`, `trailer` (names in `LINK_NAMES`).
   `github` and `gdd` show as "codebase" and "gdd" pills at the end of the link row on every
   game page; when empty they still show, as a plain pill with `-` ("codebase -"). Design docs and
   screenshots go in `projects/` as files with new names.
2. Either a picture cover: `cover: './covers/KEY.webp'` (16:9, 1280x720 webp in
   `projects/covers/`, original colours, no filter), shown at the top of the game page. For an animated cover also add
   `video: './covers/KEY.mp4'` (1280x720 h264, no sound, short loop; the webp stays as its
   poster): it autoplays muted and looping on the game page and plays on card hover. The games grid cards
   show the live organism cover and swap to the picture while hovered (instantly, no
   fade), so every game also needs a `TOYS[KEY]` entry.
   Or a live cover: in `toys.js`, add a `TOYS[KEY]` entry. Covers are live GPU cellular automata
   (WebGL2, ported from snek-git/quickshell-toys). Existing regimes: Gray-Scott with
   `u_F`/`u_k` (mode 4) and Lenia species (mode 0). Keep them purple: `ink: PLUM,
   ink2: PLUM2`. They pause off-screen and reseed on click.
3. Add `{ label, href: '/projects/KEY/' }` to the `games` children in `nav.js`, in the
   order the grid shows them: personal projects first, then game jams.
4. Bump `toys.js?v=N` in `projects/index.html` and `nav.js?v=N` in all pages.

Studio work (nov 2026): the games grid has three groups, "studio work" first (hiring
leads look there first), then personal projects, then game jams. A `GAMES` entry with a
`work` list is studio work: one card per studio (`rockbite`, creature `TOYS.rockbite`,
LTL), and `studioPage()` draws one page with a block per game (`{ name, tag, text,
did, links, clips }`) between dashed orange lines. Order: stake killer, cubic quest,
root rush, repop. The text is resume style (no leading "i"): one lead line ending in a
colon, then a `did` list in the square-bullet `.did` style. `clips` are short muted looping mp4s in
`projects/rockbite/`, autoplaying in a grid; an empty list shows a "clips soon" box.
`links.store` is the green google play button. `doc: { name, file }` adds a download pill
after it (`download` attribute, which `nav.js` leaves alone); with no `file` yet it shows
as a plain "name -" pill.
Root rush has `compare` instead of clips (`compare()`): the base camp before and after
videos side by side, right under the list (its last point ends in "(see below)") (390px wide portrait mp4s, labelled above).
Repop has `map` instead of clips (`subMap()`): the see-through submarine
(`rockbite/repop-submarine.webp`, cut from page 3 of her narrative design doc) sticky on
the left, a dashed orange route through numbered pins on it, and the 17 story beats by
act on the right. Above it, one plain sentence (`map.intro`) ends with the doc pill
(`docPill()`), which then leaves the top link row. Pin spots are percent of the picture, read from the doc. Hovering a pin
or a beat lights both. Beat 16 (the reveal) is green, 17 (the ending) has no pin. The
route line uses plain user-unit widths: `vector-effect: non-scaling-stroke` did not draw.
Only show work that is already live.

The elden ring study (dec 2026, a personal project) has its own map (`noteMap()`):
marita's own drawing straight on the page (no frame, no fill, dots show through, no route
line, she removed it). Hovering, tapping or
focusing a number shows its text in one box in the blank lower right of the map (under
the map below 700px); the last one stays open. She dropped the list of points and its
section titles. Pin spots are percent of `elden-ring-study/stormfoot-map.webp`.
Later parts go in `steps` (`{ name, text }`); "what i learned" (`learned`) is always the last
thing on the page, keep its text as it is.

Unity web builds play inside the game page instead of a new tab: give the entry
`embed: { build: './games/NAME/Build/FILEPREFIX', width, height }`. The page then loads the game
straight away (no play button, no cover) in a portrait player box on the left with the
links and about text on its right (stacked under 700px) and a green loading bar while it
loads. It loads `FILEPREFIX.loader.js` and calls
`createUnityInstance` itself, so the export's own `index.html` is never touched. The
separate "play in browser" link is hidden for embedded games, and `show()` quits the game
when you leave the page. A plain web page plays the same way with `embed: { page: './games/NAME/', width, height }`:
it shows in an iframe in the same player box. Pingala uses the Unity build (marita's own; an ascii web version was tried
in oct 2026 and she went back to the Unity one).

`/projects/other/` uses the same card grid as games, built from the `OTHER` list in
`projects/index.html` (`{ key, name, tag, blurb, href, cover }`); like the game cards they show a live
creature (`TOYS[key]` in `toys.js`) and swap to the picture while hovered. Mini me and u
has two Lenia Orbium gliders (her and felix). Craft mall is the second card (see "Craft mall"). Mini me and u links to its own page `/projects/other/mini-me-and-you/`; its
cover `covers/mini-me-and-you-v7.webp` is felix alone in the middle, falling (frame 4)
in the piplup hat (`felix2.png`). Tried and dropped: standing sprites, the drawn heads on
black, and marita and felix at different heights.

The portfolio cards (gif, name, email with copy button, bio, find me on, resume) live in
`wings.games` in `projects/index.html`. The "other" section and the projects landing page show the same left box
(`wings.other = wings.games`, and the landing wing is filled with it on load), so the
projects landing has no creature any more. The resume is `projects/marita-movsisyan-cv.pdf`; bump `?v=N` on its link when it changes (the host caches for hours).
The arts-and-crafts landing has its own version in its `#wing` html (oct 2026): the same
gif, name and email, her art bio instead of the work one, "find me on" instagram, no
resume. Subsections there swap it for their own wing. The card styles (`.card`, `.copy`)
live in `site.css` so both pages share them.

## Adding drawings, events, essays

- Drawings: `arts-and-crafts/index.html`, `sections.drawings`. Eight type blocks
  (game assets, digital, traditional, fanarts, sketches, animated, zines, postcards) as
  `.event` divs, with matching `.story` titles in `wings.drawings`. Put a
  gallery item into the right block. Empty blocks show "nothing here yet". Marita sorted
  them herself (oct 2026, mixed media dropped). Full files live in `arts-and-crafts/drawings/`.
  Digital ones are named `digital-N` and sketches `sketch-N`, numbered in page order;
  the rest keep their own names. The byob pictures in "animated" reuse the event files.
  Videos become gifs (no ffmpeg on the mac: `uv run --no-project --with imageio-ffmpeg`
  gives one), kept small (characterconcept: 480px, 10 fps, 4.7MB).
- Zine fold: the zines block holds only `<div class="zine-fold" data-outside="./drawings/zine-2.webp" data-poster="./drawings/zine-1.webp">`
  (marita removed the two flat sheet pictures), a CSS 3D model of her one-sheet zine
  (`arts-and-crafts/zine.js`) stepped with `<` `>` square arrows on its left and right
  (`.zine-arrow`, styled like the home carousel `>`). No autoplay and no motion between frames:
  each click jumps straight to the next still frame (marita removed the fold animation). 8 frames. Closed, it sits on the castle panel with the menu as a cover
  flap folded down over it. The cover lifts up to show the tarot-reading panel with the
  tower card under it, then one flap opens per click along the poster story (castle,
  swords, phone, monster, dog, house, game over; every flap rolled over the top). Each
  card on the stack predicts the next panel it uncovers (tower, 10 of swords, 3 of swords,
  devil, queen of wands, death), and with this fold her print makes every card upright
  with no tricks. Game over is the last flap. `>` on the last frame folds it back to the
  cover. In each frame the newest opened page stays lifted a little (`LIFT`), as if still
  opening. `show()` calls `window.zineFold()` after swapping sections in.
  `?zine=3` opens on that frame. Her fold reel: instagram.com/karmirarev__/reel/DafPxhTteDZ.
- Previews: every drawing and event photo shows a small preview, never the full file.
  Run `python3 tools/thumb.py arts-and-crafts/drawings/x.webp` (any number of
  paths). It writes a 560px-wide webp into `arts-and-crafts/thumbs/` (event photos into
  `thumbs/events/`, animated gifs stay animated) and prints the tag to paste, e.g.
  `<div class="gallery-item"><img src="./thumbs/x.webp" data-full="./drawings/x.webp" width="560" height="700" loading="lazy" alt="x"></div>`.
  The lightbox opens `data-full`, the full picture. Save full drawings as webp (quality 90),
  not png: the pngs were up to 11MB each, 45MB in total, the webps 6.5MB. Keep `width`/`height` (no layout jump)
  and `loading="lazy"` on gallery items (not on event `.shot`s, they sit at the top).
  This took the drawings page from 49MB to about 1MB.
- Events: `sections['events-markets-exhibits']` holds the photo groups (`.event` with a
  `.shots` grid), `wings['events-markets-exhibits']` holds the date, place and story.
  `alignEvents()` lines each story up with its photos. Photo columns are sized from
  the images' real proportions so nothing is cropped.
- 3D models: `sections['3d-model-painting']` shows `<model-viewer class="model">`
  (Google model-viewer 4.1.0 from jsdelivr, loaded by `show()` only when the section
  has one). Shrink scans before adding: textures to 2048 webp (occlusion and
  metallicRoughness 1024), Draco geometry (model-viewer decodes it natively; meshopt
  failed to load reliably), smooth normals if the scan has none. The figurine went
  from 16.7MB to 538KB. The scan's table sheet was cut off: model leveled (the scan was
  tilted 18 degrees), everything below 3.5% height dropped, only the biggest piece
  kept, and the open bottom closed with a flat cap. New versions get new file names
  (`figurine-v3.glb`). The wing holds a `.story` with the name and a
  `dl.credit`: franchise (elden ring) and source (the printables link).
  The model sits in `.event > .model-wrap` (centered, max 460px, overflow hidden) so it
  pairs with the wing story like other sections. The viewer's own framing leaves empty
  space above, so `.model` has negative margins to trim it, and the tilt is locked
  (`min/max-camera-orbit="auto 75deg auto"`) so dragging only spins it and never clips.
  `disable-pan disable-tap` stop a click from moving the model off its spot.
  `camera-orbit="180deg 75deg auto"` makes it start (and begin spinning) from her front.
  Until it has loaded, `.model-loading` shows "loading" with a green
  bar fed by model-viewer's `progress` event, so a slow load never looks empty.
- Papercraft: laid out like the 3d model section. Each piece is an `.event.keep-line`
  with a `.piece` (centered, max 460px, the photo itself, lightbox on click) and a
  matching `.story.keep-line` in `wings.papercraft` with the name and a `dl.credit`:
  "franchise" (where the character is from, just the name) and "source" (link to
  the pattern, saber: mypapercraft.net). A 3d model of saber may replace
  the photo later.
- Essays: `thinking-out-loud/index.html`, `sections`, plus a `nav.js` entry.
  Quotes from other authors go between paragraphs as
  `<div class="cite-spot"><blockquote class="cite">"quote"<cite>author</cite></blockquote></div>`.
  On desktop `show()` copies them into the left box, `alignCites()` lines each one up with
  its spot and draws a straight dashed purple line with a dot to the gap (quotes are square, kept
  inside the box). Under 700px they
  show inline instead. Quote background is the tag colour `#C1BCD7`.

## Creatures in the left box

Only the main pages `projects`, `arts-and-crafts` and `thinking-out-loud` (landing view) show `<canvas class="wing-toy" data-toy="wing-PAGE">`, sized to the box. Each page has
its own, picked by marita from a numbered grid of every option (`pick-N` in
`toys.js`; the picker page `lab/creatures.html` was deleted, it is in git history): projects is 11 (pale ripples, Gray-Scott F 0.014 k 0.054),
though its landing now shows the portfolio box instead. Arts had 9 (rings and curls), replaced
by its portfolio box in oct 2026, so the arts page no longer loads `toys.js`. Thinking-out-loud has no creature (sep
2026): its landing box shows lowercase Armenian letters (FreeMono) popping in and out
on an invisible 34px grid, about 5% of the cells at once, each for 5 to 10 seconds (some already showing when the page opens), no
fading (`.letters` and its script in `thinking-out-loud/index.html`). Keep them small (`cols: 220`) and never reuse a game banner's creature. She
disliked the spinning Gyrorbium in the wings. Subpages never
show creatures: `show()` sets the wing to `wings[key]` or empty and drops `.only-toy`
(which hides the landing box under 700px).

## Home wing

The update log in `index.html` is for new things visitors can look at: a new drawing,
clay piece, figurine, essay, game or event. Log it in the same change that adds it
in this exact plain form: `<li><time>mon d, yyyy</time>new 3d model added in <a
href="/arts-and-crafts/3d-model-painting/">3d-model-painting</a>: ranni the witch</li>`
Every line must say what was added and where it was
added, with a link to that page. No chatty sentences. Do not log site
work like layout, menus, fonts, colours, caching or the left-box creatures. It is drawn as a timeline: a dashed
orange line down the left with a square per entry, the newest one filled green, date
above the sentence. Only the newest 3 lines show (CSS hides the rest, no
"older" button, marita does not want one), so keep new lines at the top.

The hylics walking gif (`walkin.gif`) was removed from the home page (sep 2026). Tried
and dropped before that: in the menu above "elsewhere", and small next to the "last
consumed" title.

The home wing holds the update log (`ul.log` with `<time>` lines), the plant box and the
"last consumed" box (it was "last watched" before books were added) (latest Letterboxd film and latest completed AniList anime, user
karmirarev). Marita removed the guestbook, do not
add a message form back.

Last watched: Letterboxd's RSS has no CORS, so the browser cannot read it. A GitHub
Action (`.github/workflows/watched.yml`, every 3 hours, also runnable by hand)
runs `.github/scripts/letterboxd.py`, `.github/scripts/anilist.py` and `.github/scripts/goodreads.py`
(latest book on her goodreads "read" shelf, user 156882035, by read date then date added, RSS) (AniList GraphQL,
status COMPLETED sorted by finish date then last update, since she often marks several
done on one day), writes `letterboxd.json`, `anilist.json`, `anilist-manga.json` (latest completed manga, same query with type MANGA) and `goodreads.json`, and commits only when
they changed. Each fetch step has `continue-on-error`, so one dead feed never stops the others.
Goodreads shut its RSS feeds (nov 2026, 404 for every user, the shelf page wants a sign-in), so
`goodreads.json` stays on the last book until there is another source.
`index.html` fetches both and feeds them to the "last watched" carousel; an item whose
file is missing is skipped. The second line is her rating (stars for films,
score/10 for anime) and just `-` when she has not rated it. Do not log these bot commits in the update log.
The poster always gets marita's Canva "Sepia" duotone: an inline SVG filter `#sepia`
in `index.html` (greyscale, then darks to `rgb(37,20,41)` and lights to
`rgb(238,238,219)`), applied with `filter: url(#sepia)`.

## Plant tracker

The "plants i am taking care of" title has a small row of walking pikmin after it
(`pikmin.webp`, animated, white background removed from marita's download, 26px tall).

The home page left box, under the update log, has two carousel boxes (`.slides`, own
border and shadow, built by `carousel(key, items, card)`): first "plants i am taking care
of", then "last watched". Each shows one item; a small square `>` button sitting on the
middle of the box's right edge cycles through them in a loop. "last watched" holds the
latest film (Letterboxd) and anime (AniList), poster left, a small kind label ("film",
"anime"), title, rating and date; a tv show can be added the same way as another item.
Dashed dividers only separate different topics, never a plant from its own facts. The
fun fact and care lines are plain text ("fun fact: ...", "care: ..."). `plants.json` in the repo root lists each
plant `{ name, latin, img, size (picture height in px: marita's 30x30 pixel drawings, cropped to the plant and
shown at 4 screen pixels per drawing pixel, so size = drawing rows x 4), every (days between waterings), watered (yyyy-mm-dd),
fact, care }` and
`index.html` draws the current plant: pixel picture (`plants/`, centred in its cell,
`image-rendering: pixelated`), name, latin name, five water drops (filled in the light blue `#C1BCD7`) that empty as days pass,
"every N days" right next to the drops (the `every` value; marita did not want "watered N days ago / next drink in N days"). Layout (picked from a side by side test, option c): the picture centred on top in a fixed 124px area, then name, latin name and the drops row centred, then a `+ fun fact and care` toggle (`details.plant-more`, the same square +/- as the menu) that hides the fun fact and care until opened; it stays open while flipping plants. The `>` arrow is pinned level with the picture (`carousel()` sets its `top` from `.plant-pic`), so it never moves between plants (no mood tag: marita waters when all five drops are empty; the plant picture always stays still, she did not want it swaying), then a short fun fact and
care info, written as general facts about the plant, not as instructions to the reader. Marita always waters on schedule, so the page assumes it: `watered` is just a
starting date, and every `every` days a new cycle begins by itself. On the due day the
drops are empty, and from the next day it counts as
freshly watered again. Nobody needs to update `watered`; only change it if the schedule
itself shifts. The
intervals are rough guesses (peace lily 7, calathea 6, silvery ann 12); change `every` if
her plants disagree.

## Craft mall

`/projects/other/craft-mall/` is a mockup of marita's craft mall idea (repo
`karmirarev/craft-mall`): a virtual mall where picked artists show work for a week, then it
all moves down to the archive. It is a card in `/projects/other/` (`OTHER` entry, cover
`covers/craft-mall.webp` made from the scene itself, creature `TOYS['craft-mall']`: MNCA
discs, like pick-8) and sits under "other" in the menu; it is not a top-level page any more.
All of it is in its `index.html`, no images.

- The page is the mall only: the left box and the menu are hidden (`.side` is
  `display: none`, `#menu` stays so `nav.js` still runs for the click sound). One full-window
  box holds the scene, a top-left panel ("back" pill to `/projects/other/`, title), a
  top-right panel (`+`/`-` zoom squares and the sun/moon toggle, moved there from `nav.js`
  on load) and a bottom-left info card that folds with the square `-` (folded under 700px).
- Look: Floor796 pixel style, structure after marita's references (the isometric
  "welcome" building drawing): floors float at different heights and are joined by stairs
  like a net, every floor reachable more than one way, no two-branch look. The floors sit on a
  3x3 grid: column widths 22/14/10 and row depths 14/10/8 make them big and small, and each
  floor's height is the sum of the column and row rises, so every stair is 8px a step and
  loops always meet. `FLOORS` lists each floor (tile `x y`, height `z`, size `w d`, wall
  height `h`, `walls`, `point` for its sign arrow) and its `sections`; `STAIRS` is
  `[from, to, 'x' | 'y', offset]`, leaving through a gap in the lower floor's back wall and
  landing on the upper floor's open front edge.
- The gallery and the museum are one open room each, not split into sections: every piece
  carries its own tags instead (`tags` on the floor for the card, each piece in `PIECES` is
  named by its tag). Cinema has short films and animation, closet has fashion and jewelry,
  the roof pit has free format, topics and suggestions.
- Ground floor: the lobby and the gift shop in one room, split by a shoji (paper sliding
  wall, `shoji()`), the calendar hanging on the lobby wall, "welcome" stairs out the front
  and stairs in the floor down to the archive (bigger, 28x18, joined by dashed orange lines).
- Room names are pointer signs: arrow boards (`.board`, `clip-path`) on a post standing on
  the floor's back corner; the ground floor's post has two boards, gift shop and lobby.
  Sections get small lilac arrow tags, shown from 1.7x zoom up.
- The beet (`guy.gif`) starts in the lobby. Picking a room puts him at the top of the last
  stair into it (`route()` finds the stairs, breadth first) and he walks to the spot;
  `tick()` moves him and flips him to face where he walks.
- Clicking a room (on the scene, its sign or the card) zooms into it: the other rooms
  vanish at once (`mode = 'iso'`, the map drawn with only that floor), the camera flies in,
  then it cuts to the room drawn on its own at 3x detail (`mode = 'room'`, `drawRoom()`,
  `KD = 3`, `roomFrame()`), lined up so the cut looks like the room getting sharper. Inside,
  `DETAIL` turns on more: paintings in frames and screens (`art()`), wall lamps, a 1-tile
  floor grid, and `MORE[key]` per floor adds visitors (`person()`), a cat, rugs, glass
  cases (`wire()`), string lights and props. The stairs touching that room are drawn,
  leading off toward the edge signs.
- In a room, every other floor shows as an arrow sign on the screen edges, on the side
  where that floor sits on the map (`f.mc`). Clicking one cuts to that room with a
  short slide from that side, and the beet comes in at the top of the stairs from where he
  was (`moveBeet()`). The "map" pill, or zooming out past half the room view, goes back to
  the whole mall.
- Clickable things in a room have no visible label: hovering one draws a green outline
  round it and shows its name on an arrow board (`.tip`); clicking opens `.piece-view`.
  `PIECES[floor]` lists them (`k`, `name`, `sec`, `at` for the name board); the decor marks
  what belongs to each with `pc(f, k)` before drawing it, which gives those pixels the
  piece's own id (100 and up) in `ids`, so the outline follows the object. On the map the
  piece ids count as their section. One name per thing: the ground floor has "calendar",
  "artist shops" (shelves, table, postcard stand) and "commissions" (counter and wall board).
  The lobby's mall map was removed (oct 2026, marita did not want it).
- The calendar piece opens a real calendar in `.piece-view` (wide): month grid (monday
  first, today ringed green, days with events get an orange dot), the picked day's events,
  and an "add an event" form (title, date, from, to, location, short description, free or
  paid with price, link). Each event shows "add to google calendar" (a calendar.google.com
  template link, 2 hours when no end time) and "remove". For now events live in the
  viewer's own `localStorage` (`craft-mall-events`); a shared store comes later.
- Zoom is smooth and only scales the scene: the canvases sit in `.mall-layer` scaled with a
  transform, labels are moved by hand at their own size, panels never move. Drag or
  two-finger scroll to move, pinch or ctrl + scroll zooms at the cursor, a mouse wheel zooms
  with easing, `+`/`-` ease 1.5x. Picking from the card flies the view there at 2x.
- The scene is drawn by hand into an `ImageData` (own polygon fill and Bresenham lines,
  so edges stay hard pixels). Colours are mixed from the CSS variables, so it redraws on the
  theme switch. Floors and stairs are drawn back to front by x + y + z/4; inside a floor
  `DECOR[key]` has `back()` (wall art, holes), `stuff()` (objects, sorted by `put(key, fn)`),
  `under()` (hanging plants) and `front()`. Every pixel stores its section id (`ids`) for
  clicks and the green outline. `?room=` picks a floor or section (`?room=gallery/photography`).
- Never name a global `top`, `screenX`, `screenY` or `find`: they clash with `window` and
  kill the whole script. Keep `data-zoom` only on the zoom buttons (clicks look for it).

## Train game

`/projects/games/train-game/` plays marita's train game (the web version of her Unity
project, source `~/Projects/train-game/WebPrototype/`) in an iframe from `game/`. Laid out
like craft mall: no left box or menu, a top panel (back pill, title, controls hint, sun/moon)
and the game in a 16:9 box. It is a personal project in `GAMES` (moved from `OTHER` dec 2026): its game page `/projects/train-game/` has a "play in browser" button to this page (no `embed`, the player box is portrait and the game is 16:9). Creature `TOYS['train-game']` (Life spaceships).
Never edit `game/` by hand. When she updates the game, run `python3 tools/train-game.py`:
it rebuilds `game/` from her folder (index.html, the art in her `ART` map, `sfx/`, and root
files, `art/` files like `lvl2-video.mp4` and `art/` folders like `dragon/` the page names), turns art over 300KB into webp q90 and rewrites `ART` to match
(36MB down to 12MB), and swaps her `Date.now()` cache busting for the copy time so
browsers can cache it. In the game M toggles sound and F goes full screen (her T tweaks panel was removed nov 2026).

## Cache

The home page data files (`letterboxd.json` and the rest, `plants.json`) are fetched with
`?h=<hour number>`, so they are fresh within the hour but not downloaded again on
every visit.


The host caches files for four hours and ignores `_headers` (so there is none). Every page loads
`site.css?v=N`, `nav.js?v=N`, `toys.js?v=N`. Bump the number in all
pages whenever that file changes (a one-line sed across `**/index.html`, skipping the
game folders). New images get new file names rather than reusing one.

## Local preview

`python3 -m http.server 8765` from the repo root. `.claude/launch.json` runs the same
for the app's preview button, but with `autoPort`, so it takes a free port when 8765 is
already busy (e.g. a server started in the terminal). The browser pane reports itself hidden, so the cover
simulations pause there; `?toys=force` in the URL overrides that, and each canvas has
`.advance(n)` and `.readState()` hooks for checking.

## Not part of the site

Anything no page shows gets deleted (sep 2026: `lab/`, `deco.js`, `click.mp3`, old
sub-pages, unused pictures), git history keeps it. `projects/games/pingala/` and `bebe-heist/` are built game
exports, leave their files alone.
