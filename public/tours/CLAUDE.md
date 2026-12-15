# Guided tours: the format for showing a project

A guided tour is how this portfolio shows one piece of work. It first gives the context in a few
chapters, then a 3D corridor of **playable** screens rebuilt from the real product. **Fashi
(`public/fashi/`) is the reference implementation.** Copy its shape for every new tour, and read
its files before building one.

Reading order for a new tour: this file → `public/fashi/fashi.js` (the definition) →
`public/fashi/play.js` and `admin.js` (the playable screens) → `engine/tour.js` (the player).

## What a tour is made of

```
public/tours/engine/     the shared player: never project-specific
  tour.js                intro chapters, corridor UI, dock, cue, Play/Auto, exit pill, language picker, i18n of the chrome
  corridor.js            Three.js + CSS3D corridor, camera, hit-test fallback, safe-area framing
  figure.js              the garment/object floating behind the intro and the corridor
  tour.css               chrome styles + responsive layouts (narrow, sideways phone, upright phone)
public/<project>/
  index.html             <div id="screens"> with one .screen[data-room] per room + screen CSS
  <project>.js           the definition (below), default export, passed to startTour()
  play.js, *.js          prepare()/play(): what makes each screen work
  img/, widget/, …       every asset, self-hosted
```

## How a tour opens: inside the portfolio, in a shadow root

Visitors never leave the app. A tour opens at `#/tour/<id>` (`src/components/Tour/Tour.tsx`),
full screen and outside the Layout, and its ✕ (or Escape on the intro) goes back where the
visitor came from.

- `Tour.tsx` reads the project's own `public/<project>/index.html` and mounts it into a **shadow
  root**: its stylesheets, its `<style>` (with `:root` rewritten to `:host`), `#screens`, and a
  `.tour-root` that plays the part of `body`. It finds the definition through
  `<meta name="tour-definition" content="./<project>.js">` and imports it and
  `tours/engine/tour.js` at runtime.
- The shadow root is what keeps both sides' CSS apart: the tour's global rules and the product
  CSS it carries cannot reach the portfolio, and the portfolio's cannot reach the screens.
- Fonts load on the document (`@font-face` does not work inside a shadow root).
- Three.js is resolved by the importmap in the app's `index.html`, because the engine is plain ES
  modules under `public/`, outside Vite's bundle.
- The step lives in the route's query (`#/tour/fashi?s=sala-2`) and is replaced in place, so the
  browser's Back leaves the tour in one press.
- `startTour(def, { root, screensRoot, lang, router, onExit, onLanguageChange })` returns
  `{ destroy }`. It stops both render loops, frees the WebGL contexts and removes every window
  listener. Anything new that the engine adds to `window` must go through its `on()` helper so
  `destroy()` removes it.
- Links to a tour go through the router: Home uses `<Link to="/tour/fashi">`, and project cards
  use `tourRoute()` from `src/components/Tour/tours.ts`.

**To add a tour,** add its folder to `TOURS` in `tours.ts` and the meta tag to its
`index.html`.

The same `public/<project>/index.html` still works on its own (hash routing, whole document),
and is the quickest way to iterate on a tour.

## The entrance, the exit, and the language picker

- **Entrance (portfolio side).** A project card does not jump straight to `#/tour/<id>`. The tour
  card's `onClick` in `src/components/Projects/ProjectItem.tsx` sets `data-leaving` on the AppShell
  (`src/components/Layout/Layout.tsx`); `Layout.styles.tsx` reads it to slide the sidebar out and
  fade `main`, then the navigate fires ~720ms later. `prefers-reduced-motion` skips the animation
  and navigates at once. `html`/`body` carry a dark background (`src/index.css`) and `.tour-host`
  fades in (`src/App.css`), so the swap is one dark cross-fade — no white/gray flash from the
  browser's own canvas.
- **Exit (engine side).** When `opts.onExit` is given (always, when embedded) the chrome offers two
  ways back: the `✕` top-right and an inviting "Back to the portfolio" pill in the lower-left
  (`.exit-home`); Escape on the intro exits too. All of them call `onExit`, which `Tour.tsx` points
  at wherever the visitor came from (or Home).
- **Language picker (engine side).** Whenever a tour ships more than one `language`, the engine
  renders a globe `<select>` in the lower-left, stacked just above the exit pill (`.langpick`),
  listing each language in its own name — **no flags** (a language is not a country, and flag emoji
  do not render on Windows). Choosing one:
  - **Embedded:** calls `opts.onLanguageChange(code)`. `Tour.tsx` hands it to `chooseLanguage()`
    from `src/i18n.ts` — the same path as the portfolio's own picker — which persists the choice to
    `localStorage['portfolio-language-choice']` and changes the app language. The Tour effect
    depends on `i18n.language`, so the tour re-mounts in the new language; the step survives because
    it lives in the hash.
  - **Standalone:** no callback, so the engine persists the same key and reloads with
    `?lang=<code>`.
  - The starting language comes from `pickLanguage()`: `opts.lang` (the app's language) wins, then
    `?lang`, then the stored key, then the browser's — clamped to the tour's `languages`.

## The definition (`<project>.js`)

Every user-facing string is a per-language object keyed by the tour's `languages` — today
`{ es, en, pt, fr, de }` — or a plain string when it reads the same in every language (product UI
copy, a `stack` tag). `t()` falls back to `en`, then to the first value present, so a missing key
degrades to English instead of breaking. Keep HTML tags, smart quotes and the product's own button
labels identical across languages; translate the narration around them, not the app's words.

- `languages` (the codes the tour ships — a subset of the portfolio's `es`/`en`/`pt`/`fr`/`de`;
  the language picker appears only when there is more than one), `brand` (`name`, `wordmarkHtml`,
  `markSvg`), `theme` (`css` vars + `three` colours).
- `intro`: the chapters before the corridor, in this order: `company` (what it is),
  `built` (what I built: one `piece` per room, plus the `stack`), `founders` (how I worked with
  them: asked / decided / result), `testimonials`.
- `overview` and `rooms`. Each room has an `id` matching a `.screen[data-room]` in `index.html`,
  plus `kicker`, `title`, `body` and `cue`. The cue is the one instruction shown in Play mode, and
  it must name the control the room expects ("Tap “Try it on”, then “Agree and continue”").
- `centerpiece`, `figure`: the 3D object at the end of the corridor and the pieces behind it.
- `prepare(screensRoot, ctx)` and `play(el, roomId, ctx)`, which make the screens playable.

## Playable screens: the contract

Screens are 980×680 HTML, cloned into CSS3D. `prepare()` draws every room's first state
**before** cloning. `play()` wires one clone and returns its trigger: the control the pulse
points at, or a function returning it, so the pulse can follow the flow.

`ctx` gives you:

| Member | Use |
|---|---|
| `lang`, `t` | The language and the translator |
| `repaint(el)` | Call after every DOM change: CSS3D layers do not re-raster on their own |
| `kick(ms)` | Keep re-rastering during an animation (progress bars, crossfades) |
| `screens` | Every room's clone |
| `next()`, `prev()` | Move the visitor to the next or previous room |
| `point(el)` | Move the Play-mode pulse to the control the flow expects next |

Rules:

- **A room is one step of a flow, and finishing the step moves to the next room.** In Fashi:
  the store ends on "Agree and continue", the photo room on "Try it on now", and the result room
  opens on the loading state and ends in the bag. Carry the visitor's choices across rooms (a
  shared state object) and restart a room's step when the visitor arrives (watch the
  `active-room` class).
- **Every control the visitor can see does something,** and the change is visible: real state,
  not a toast saying it worked. Where the real product cannot run here (AI, downloads, payments),
  stage it honestly ("Demo: nothing was downloaded") and say so in a code comment.
- **Mark the next control with `data-hot`** and call `ctx.point()` after each render.
- Only the room in front takes pointer events. Chrome's 3D hit-testing is unreliable, and
  `corridor.js` re-targets clicks and wheel scrolls from layout boxes. Do not fight it with
  per-room hacks.

## Fidelity: the rule every tour lives or dies on

**Rebuild the real product. Do not design a plausible one.** Every mistake in the Fashi tour was
something invented, and Eduardo caught every one.

- **Components come from the source or from the owner's screenshots.**
  - Port markup, class names, copy and CSS from the project's repo. Fashi's widget CSS is copied
    verbatim into `widget/`, and `tour-adapt.css` holds the few overrides the 3D screen needs.
  - Port the logic too: rates, period presets, tabs, page sizes, from the real routes.
  - When there is no source, ask Eduardo for screenshots and **recreate them as working
    components**. Never paste the screenshots in as images.
  - Sample colours from the screenshots instead of guessing them.
- **Never add UI the product does not have.** Examples from Fashi: settings that live elsewhere
  (button colour and shape belong to the theme editor, not the app), labels a real store would
  never show ("Added from Fashi"), and Before/After toggles that the widget lacks.
- **Real images only.**
  - Use real people and real products, downloaded into the project's `img/` and never hotlinked.
  - Credit them on the screen.
  - Frame each thumbnail on its subject, facing the front: crop a dedicated thumbnail rather than
    trusting `object-position`.
  - The shopper photo is a person wearing her own clothes, so the try-on visibly changes them.
- **Data: real numbers, said honestly.**
  - Use the owner's real counts when you have them, and keep every total adding up.
  - Anything filled in (rows that were not captured, products swapped for the tour store's) is
    stated in a code comment, and in the reply to Eduardo.
  - Never write a number you have not measured or been given.

## CSS traps (each one already broke a tour)

- **Prefix every class on a screen.** `tour.css` already owns `.tabs`, `.on` and others. Fashi's
  admin uses `fa-` for everything (`fa-tabs`, `fa-on`). A collision silently hides or restyles
  elements.
- **Never use `<em>` inside a screen.** `tour.css` turns every `em` into purple serif italic. Use a
  `span` with a class.
- **Keep screens light.** The page declares `<meta name="color-scheme" content="light dark">`
  (Chrome's automatic dark mode skips it) and `darkreader-lock`, and `.screen` sets
  `color-scheme: light`. Without these, the browser pane and dark-mode extensions invert the
  store and the admin.
- A `position: fixed` element from the real product becomes `position: absolute` inside the
  screen, and a closed panel gets `display: none`. Otherwise an invisible box swallows clicks.
- `zoom` scales lengths but not percentages: cap zoomed heights with `%`, not `calc(100% / k)`.
- A reset like `.x button { padding: 0 }` outranks `.x-sub`. Write resets as `:where(button)`.

## Layouts the tour must hold

Verify all of them:

| Layout | Viewport | What it does |
|---|---|---|
| Desktop | wide | Room text on the left, screen centred |
| Narrow | ≤900px wide | Room text above the dock, cue under the header. `tour.js` `safeArea()` frames the screen in the free band |
| Phone sideways | `max-height:500px` landscape | Slim room-text column on the left, cue in the top bar, slim dock. The screen fills the box between them |
| Phone upright | portrait, ≤700px | The tour asks to turn the phone (`.rotate`). Intro chapters still read upright |

If a new tour adds chrome over the corridor, update `safeArea()`, so the camera frames the screen
around it.

## Verify before saying it works

1. Load with the cache busted:
   `await fetch(url, { cache: 'reload' })` for each changed file, then `location.reload()`.
2. Use real mouse clicks through each room's whole flow, at desktop size and at 956×440.
   - A hidden browser pane throttles `requestAnimationFrame`, so the camera barely moves. Check
     `document.visibilityState`.
   - Script clicks (`el.click()`) prove logic only; say which kind of click you used.
3. For pixel-level layout, render the screen flat in headless Chrome. Load the tour CSS and the
   real fonts (Inter), or widths will lie.
4. Look at the screenshot before reporting.

## House rules for the copy

- Every language in the tour's `languages` for everything the visitor *reads* (today
  es/en/pt/fr/de). The product UI inside the rebuilt screens stays in the product's own language
  (English for Fashi) across all of them — translate the narration, never the app's own words.
  Code, comments and UI strings inside the rebuilt product stay in the product's language too.
- First person singular: "I built", never "we".
- Founders' quotes, names and photos only with their permission: leave them `null` until Eduardo
  fills them in.
