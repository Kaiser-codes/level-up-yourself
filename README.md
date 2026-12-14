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
