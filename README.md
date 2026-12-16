# LEVEL UP YOUR SELF

An interactive self-discovery website for **Understanding the Self (GE 1)**. It guides visitors through five sections on self-understanding and personal growth.

> **Status:** initial boilerplate. The lesson content and the final visual design are **placeholders** for the content team and the design team to replace.

## Pages

| Page | File |
| --- | --- |
| Homepage | `index.html` |
| Discover Yourself – The Material Self | `material-self.html` |
| Know Your Values – The Spiritual Self | `spiritual-self.html` |
| Embrace Your Roots – Filipino Identity | `filipino-identity.html` |
| Find Your Purpose – Meaning of Life | `meaning-of-life.html` |
| Level Up – Personal Development | `personal-development.html` |

Page order: `index` → `material-self` → `spiritual-self` → `filipino-identity` → `meaning-of-life` → `personal-development`.

## Technologies

HTML5, CSS3, and vanilla JavaScript. No frameworks, no build step, no backend, no dependencies.

## Folder structure

```text
level-up-your-self/
├── index.html
├── material-self.html
├── spiritual-self.html
├── filipino-identity.html
├── meaning-of-life.html
├── personal-development.html
├── assets/
│   ├── css/style.css     ← all shared styles
│   ├── js/main.js        ← all shared behavior
│   └── images/           ← approved images go here
└── README.md
```

## Design — island town house navigation

The homepage hero is a pixel-art floating island (procedural canvas sky + island, adapted from the `castle` concept branch). Each building is a real link to its section page — hover or tab to a house to see its name, click/tap/Enter to enter it:

| Building | Page |
| --- | --- |
| Cottage 1 (blue roof) | `material-self.html` — Discover Yourself |
| Cottage 2 (red roof) | `spiritual-self.html` — Know Your Values |
| Cottage 3 (gold roof) | `filipino-identity.html` — Embrace Your Roots |
| Cottage 4 (teal roof) | `meaning-of-life.html` — Find Your Purpose |
| Castle keep | `personal-development.html` — Level Up |

The day/night clock widget (bottom-right of the hero) scrubs or plays/pauses the island's time-of-day scene. The top navigation, hero buttons, building pills, and section cards all link to the same pages, so navigation works on mobile, by keyboard, and without JavaScript (the canvas is decorative; a CSS sky gradient shows instead). Topic pages keep the original boilerplate content and placeholders, restyled to the DESIGN.md night palette (indigo `#140F23`, cream `#FCF3CC`, gold `#F5E171`) scoped to inner pages via `body.inner-page` tokens in `assets/css/style.css`, so the landing page's pushed look is unchanged. Each topic page has its own arrangement of the same content blocks (side-by-side panels, numbered prompt/chapter cards, a two-column planner quest board), and internal navigation uses a gold checkerboard page transition (skipped for reduced-motion users). Below the hero, the landing page continues the same dusk-to-night scene (gradient background, small floating islands, decorative footer town), each framed house on a topic page is a live zoomed canvas of its island house (grass, chimney smoke, pause control), house/castle hover shows a gold outline, and at night the cursor becomes a flashlight that lights the island while the day/night clock runs at a slowed pace with tweened preset transitions.

Design guidance was adapted from the `taste-skill` skill (equal content edges, one token system, 44px targets, visible focus, hover step/press micro-motion, reduced-motion support). Because lesson content is still placeholder text for the content team, the skill's full commercial finish gate is not expected to pass yet.

## Run it locally

Either:

- Open `index.html` directly in a browser, or
- Use the **Live Server** extension in VS Code (right-click `index.html` → *Open with Live Server*), or run `python -m http.server` (`python3` on macOS/Linux) in this folder and visit `http://localhost:8000`.

Nothing needs to be installed. The site also works on any static host (for example GitHub Pages).

## Where to edit

- **Colors, fonts, spacing:** the variables at the top of `assets/css/style.css` (section 1). Changing them restyles the whole site.
- **Layout and components:** the rest of `assets/css/style.css`, grouped in numbered sections (header, buttons, cards, forms, footer, responsive rules).
- **Behavior:** `assets/js/main.js` has three parts: the mobile menu, the choice/response demo on the Spiritual Self page, and the personal development planner.
- **Content:** search the HTML files for `[Content team:` to find every placeholder. Items tagged "Sample content" or "Sample layout only" are examples of how a component works, not lesson material.

## Notes for contributors

- The header and footer are repeated in each HTML file, because there is no build step. If you change the navigation, update all six pages. Each page marks its own link with `aria-current="page"`, which is also what the CSS uses to highlight the current page.
- The planner stores entries only in the visitor's own browser (`localStorage`) and has a **Clear my entries** button. Nothing is sent to a server.
- Reflection boxes on the topic pages are not saved anywhere.
- Keep new styles in `assets/css/style.css` and new scripts in `assets/js/main.js` rather than adding inline styles or scripts.
