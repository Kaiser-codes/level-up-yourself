# LEVEL UP YOUR SELF

An interactive, pixel-art self-discovery and personal growth website created by **BSCS – 1B** for **Understanding the Self (GE 1)**.

Explore a living floating-island pixel town where every building opens a dedicated lesson, interactive quest, and personal reflection—100% static, privacy-first, and ready to run locally or on GitHub Pages.

---

## Pages & Town Map

| Stop | Building | Page | Focus & Interactive Activity |
| --- | --- | --- | --- |
| **Home** | Floating Town | `index.html` | Interactive pixel-art floating island with clickable buildings, live day/night cycle & draggable sun/moon clock, and the **Town Passport** quest tracker. |
| **Level 1** | The Observatory | `material-self.html` | **Discover Yourself – The Material Self:** Lesson concepts, **Adventurer's Inventory** (5-slot backpack with custom items, category breakdown meter, and **Dynamic Pixel Character Profiles**), and reflection prompts. |
| **Level 2** | The Chapel | `spiritual-self.html` | **Know Your Values – The Spiritual Self:** Lesson concepts, **The Moral Compass** (4-dilemma RPG dialogue deck lighting up core values), and conscience reflection. |
| **Level 3** | The Bahay Kubo | `filipino-identity.html` | **Embrace Your Roots – Filipino Identity:** Cultural strengths & markers, **Inside the Bahay Kubo Value Flip-Cards**, **Matchmaker** mini-game, and identity reflection. |
| **Level 4** | The Workshop | `meaning-of-life.html` | **Find Your Purpose – Meaning of Life:** Viktor Frankl's sources of meaning, guided reflection accordions, **Source of Meaning Quiz**, and **Forge Your Lantern** (4-pillar pixel lantern + copyable Life Motto card). |
| **Level 5** | The Castle Keep | `personal-development.html` | **Level Up – Personal Development:** Socrates' three questions, **Enchanted Meadow Portal** threshold gate, and **Adventurer Character Sheet & Quest Log** (quick-pick trait chips, XP mini-steps checklist, copy/print Character Card). |
| **Credits** | The Guild Hall | `credits.html` | **Meet the Developers:** Core Development Guild, Content/Design/Documentation Guilds, BSCS – 1B Class Contributors, and Special Thanks. |

---

## Key Features

* **Living Pixel-Art Sky & Ambient World:**
  * Live day/night sky engine with draggable sun & moon, timezone switcher, time presets (`DAWN`, `NOON`, `DUSK`, `NIGHT`), and a night flashlight hover effect.
  * **Ambient Sky Life across every page:** Daytime flocks of animated pixel birds, a drifting hot-air balloon, and wind petals that smoothly crossfade at dusk and night into glowing fireflies, rising sky lanterns, and subtle night aurora.
  * Crisp glowing silhouette outlines when hovering over each building on the island.
* **60fps Canvas Pixel-Dither Page Transition:** Diagonal gold-to-indigo pixel tile wipe with centered `"NOW ENTERING"` building title cards between pages (automatically skipped when `prefers-reduced-motion` is enabled).
* **Cross-Page Town Passport:** Tracks `0 / 5 Quests Completed` across all five levels, stamps cleared section cards on the homepage, and highlights completed journey dots—with a one-click reset.
* **100% Static & Browser-Private Storage:**
  * Zero backend, zero accounts, zero external frameworks.
  * Quest progress, backpacks, lanterns, and Character Cards save locally in the visitor's browser (`localStorage`), with clear reset controls.
  * Typed reflection boxes persist across page navigation and refreshes within the same browser tab (`sessionStorage`) and clear automatically when the tab is closed.
* **Responsive & Accessible:** Adapts cleanly across phones, tablets, laptops, and desktop displays with semantic HTML landmarks, keyboard navigation, visible focus states, and `prefers-reduced-motion` support.

---

## Technologies Used

* **HTML5** (semantic markup across 7 static pages)
* **CSS3** (shared design tokens, responsive grids, pixel-art styling)
* **Vanilla JavaScript** (HTML5 Canvas 2D engines, interactive quests, `localStorage` / `sessionStorage`)
* **Google Fonts:** `Silkscreen`, `Geist`, and `Geist Mono`

---

## Folder Structure

```text
level-up-your-self/
├── index.html                  # Homepage — Floating Town & Town Passport
├── material-self.html          # Level 1 — The Observatory (Material Self)
├── spiritual-self.html         # Level 2 — The Chapel (Spiritual Self)
├── filipino-identity.html      # Level 3 — The Bahay Kubo (Filipino Identity)
├── meaning-of-life.html        # Level 4 — The Workshop (Meaning of Life)
├── personal-development.html   # Level 5 — The Castle Keep (Personal Development)
├── credits.html                # Guild Hall — Developers, Guilds & Class Contributors
├── assets/
│   ├── css/
│   │   └── style.css           # Shared design system, layout, responsive & activity styles
│   ├── js/
│   │   ├── main.js             # Sky engine, floating island, ambient life, nav & transitions
│   │   └── activities.js       # All 5 interactive quests, dynamic portraits, portal & passport
│   └── images/
│       ├── logo.png            # Site emblem & favicon
│       ├── portal.png          # Enchanted Castle Keep portal artwork
│       └── pixel _characters/  # Dynamic pixel character portraits for Level 1
└── README.md
```

---

## Running Locally & Deployment

No installation, build step, or server is required:

1. **Open directly:** Double-click `index.html` to open it in any modern browser.
2. **Local dev server (recommended):** Use VS Code **Live Server**, or run `python -m http.server` in this folder and visit `http://localhost:8000`.
3. **GitHub Pages:** Ready out of the box—every asset uses relative static paths.

---

## Team Credits — BSCS – 1B

* **Core Development Guild:** Ramon James Bartilet (`Kaiser-codes`), Glaze Khirsten Lavapie (`cerisedev`), Schyd Anciado (`kaydooo0`), Xedric Angelo Pentecostes (`nmtcreamo`)
* **Guild 01 – Content & Research:** Shanine Romero, Trisha Mae Francisco
* **Guild 02 – Visual Design & Pixel Art:** Brian Celeste
* **Guild 03 – Documentation & Presentation:** Kristine Mae Cuadro, Paul Gabriel Adan, Mcroy Alvaro, Hanz Andrei Bellista
* **Class Contributors:** BSCS – 1B (full list in `credits.html`)
* **Instructor:** Ma'am Luzviminda Hosana — *Understanding the Self (GE 1)*

---

## Music & Audio Credits

Full credit goes to the original creators of the background music used across the day/night cycle and pages:

* https://youtu.be/8Rw_D4IRu6g?si=SjSKWmRUoUO4OlST
* https://youtu.be/hP94uULbhUs?si=0RYP4tOyeV-3AvpP
* https://youtu.be/rj7sCptHdcQ?si=E0fXoQSF9qi1PpCv
* https://youtu.be/POMNynMVTk0?si=x9qx1WmE2E23-m4j
