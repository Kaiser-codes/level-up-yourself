/* ==========================================================================
   LEVEL UP YOUR SELF — Credits Presentation Modes (Pokédex & Pokémon Center)
   Pure Vanilla JS, zero external image assets, procedural pixel-art sprites.
   ========================================================================== */

(function () {
  "use strict";

  var explorerEl = document.getElementById("credits-explorer");
  if (!explorerEl) return;

  /* ------------------------------------------------------------------------
     CONTRIBUTOR ROSTER (All 28 contributors preserved from credits.html)
     ------------------------------------------------------------------------ */
  var BOXES = [
    { id: "dev", num: "Box 1", name: "Core Development Guild", short: "Core Dev", wallpaper: "indigo", typeClass: "poke-type--dev", typeLabel: "CORE DEV" },
    { id: "content", num: "Box 2", name: "Content & Research", short: "Content", wallpaper: "meadow", typeClass: "poke-type--content", typeLabel: "RESEARCH" },
    { id: "art", num: "Box 3", name: "Visual Design & Pixel Art", short: "Visual Art", wallpaper: "sunset", typeClass: "poke-type--art", typeLabel: "PIXEL ART" },
    { id: "docs", num: "Box 4", name: "Documentation & Presentation", short: "Docs & QA", wallpaper: "sky", typeClass: "poke-type--docs", typeLabel: "DOCS & QA" },
    { id: "class", num: "Box 5", name: "Class Contributors (BSCS - 1B)", short: "BSCS - 1B", wallpaper: "royal", typeClass: "poke-type--class", typeLabel: "BSCS - 1B" }
  ];

  var CONTRIBUTORS = [
    /* Box 1: Core Development Guild */
    {
      dex: "001",
      id: "kaiser-codes",
      name: "Ramon James Bartilet",
      handle: "@Kaiser-codes",
      box: "dev",
      role: "Town Architect · Lead Dev",
      specialty: "World & Canvas Engine",
      bio: "Built the interactive pixel-art floating island town, house navigation, day/night sky engine, and core page architecture.",
      moves: ["Pixel Island & Canvas", "Navigation & UI", "Activities Integration"],
      sprite: { hair: "#2b2538", skin: "#f0be96", outfit: "#4965d6", accent: "#f2c94c", style: "spiky", accessory: "crown" }
    },
    {
      dex: "002",
      id: "cerisedev",
      name: "Glaze Khirsten Lavapie",
      handle: "@cerisedev",
      box: "dev",
      role: "Code Crafter · Frontend Dev",
      specialty: "Responsive Layout & CSS",
      bio: "Contributed to frontend implementation, layout structure, and responsive styling across the project pages.",
      moves: ["Frontend Dev", "Layout & Styling", "Collaboration"],
      sprite: { hair: "#3d2534", skin: "#f4c5a0", outfit: "#c74b7a", accent: "#ffd4e5", style: "buns", accessory: "ribbon", item: "paintbrush" }
    },
    {
      dex: "003",
      id: "kaydooo0",
      name: "Schyd Anciado",
      handle: "@kaydooo0",
      box: "dev",
      role: "Quest Builder · Developer",
      specialty: "Interactive Features & QA",
      bio: "Contributed to feature development, testing, and refining the interactive self-discovery experience.",
      moves: ["Web Development", "Feature Support", "Testing"],
      sprite: { hair: "#3b2c20", skin: "#e6af84", outfit: "#2c8a7b", accent: "#88f0db", style: "cap", accessory: "glasses", item: "shield" }
    },
    {
      dex: "004",
      id: "nmtcreamo",
      name: "Xedric Angelo Pentecostes",
      handle: "@nmtcreamo",
      box: "dev",
      role: "Pixel Artisan · Developer",
      specialty: "Visual Polish & Avatars",
      bio: "Contributed to visual details, content integration, and polishing the user experience.",
      moves: ["Visual Polish", "Content & UI", "QA Support"],
      sprite: { hair: "#523622", skin: "#f0bd92", outfit: "#6c52b8", accent: "#e7c34c", style: "fluffy", accessory: "headphones", item: "stylus" }
    },

    /* Box 2: Content & Research */
    {
      dex: "005",
      id: "shanine-romero",
      name: "Shanine Romero",
      handle: "Guild 01 · Writer",
      box: "content",
      role: "Content & Research",
      specialty: "GE 1 Lesson Design",
      bio: "Authored and verified the Understanding the Self (GE 1) lesson concepts, situational questions, and reflection prompts across Levels 1–5.",
      moves: ["Lesson Concepts", "Reflection Prompts", "GE 1 Research"],
      sprite: { hair: "#261f2c", skin: "#f2c39e", outfit: "#2e8f64", accent: "#a8f0c8", style: "long", accessory: "glasses", item: "tome" }
    },
    {
      dex: "006",
      id: "trisha-mae-francisco",
      name: "Trisha Mae Francisco",
      handle: "Guild 01 · Researcher",
      box: "content",
      role: "Content & Research",
      specialty: "Prompts & Scenarios",
      bio: "Authored and verified the Understanding the Self (GE 1) lesson concepts, situational questions, and reflection prompts across Levels 1–5.",
      moves: ["Lesson Concepts", "Situational Questions", "GE 1 Research"],
      sprite: { hair: "#472d22", skin: "#f5c7a3", outfit: "#3a9e74", accent: "#ffe48f", style: "bob", accessory: "ribbon", item: "quill" }
    },

    /* Box 3: Visual Design & Pixel Art */
    {
      dex: "007",
      id: "brian-celeste",
      name: "Brian Celeste",
      handle: "Guild 02 · Artist",
      box: "art",
      role: "Visual Design & Pixel Art",
      specialty: "Emblem & Palette Craft",
      bio: "Shaped the cozy floating-island aesthetic, custom site emblem, enchanted Castle Keep portal, and color tokens across all five buildings.",
      moves: ["Pixel Art", "Visual Identity", "Color Tokens"],
      sprite: { hair: "#2a2836", skin: "#e8b38a", outfit: "#d65279", accent: "#ffe082", style: "beanie", accessory: "scarf", item: "palette" }
    },

    /* Box 4: Documentation & Presentation */
    {
      dex: "008",
      id: "kristine-mae-cuadro",
      name: "Kristine Mae Cuadro",
      handle: "Guild 03 · Docs",
      box: "docs",
      role: "Documentation & Presentation",
      specialty: "Guidelines & Demo",
      bio: "Prepared project guidelines, feature documentation, cross-device QA testing, and the live class demonstration.",
      moves: ["Documentation", "QA Testing", "Live Presentation"],
      sprite: { hair: "#241d29", skin: "#f2c29d", outfit: "#d1842e", accent: "#fff0b3", style: "ponytail", accessory: "glasses", item: "clipboard" }
    },
    {
      dex: "009",
      id: "paul-gabriel-adan",
      name: "Paul Gabriel Adan",
      handle: "Guild 03 · QA",
      box: "docs",
      role: "Documentation & Presentation",
      specialty: "Cross-Device QA",
      bio: "Prepared project guidelines, feature documentation, cross-device QA testing, and the live class demonstration.",
      moves: ["Documentation", "QA Testing", "Live Presentation"],
      sprite: { hair: "#33261d", skin: "#e4ad82", outfit: "#c97a26", accent: "#9ae3ff", style: "spiky", accessory: "none", item: "magnifier" }
    },
    {
      dex: "010",
      id: "mcroy-alvaro",
      name: "Mcroy Alvaro",
      handle: "Guild 03 · Presenter",
      box: "docs",
      role: "Documentation & Presentation",
      specialty: "Feature Walkthrough",
      bio: "Prepared project guidelines, feature documentation, cross-device QA testing, and the live class demonstration.",
      moves: ["Documentation", "QA Testing", "Live Presentation"],
      sprite: { hair: "#211f2b", skin: "#e0a579", outfit: "#b86b24", accent: "#ffe382", style: "cap", accessory: "headphones", item: "megaphone" }
    },
    {
      dex: "011",
      id: "hanz-andrei-bellista",
      name: "Hanz Andrei Bellista",
      handle: "Guild 03 · Docs",
      box: "docs",
      role: "Documentation & Presentation",
      specialty: "QA & Class Demo",
      bio: "Prepared project guidelines, feature documentation, cross-device QA testing, and the live class demonstration.",
      moves: ["Documentation", "QA Testing", "Live Presentation"],
      sprite: { hair: "#4a3321", skin: "#efbc93", outfit: "#d68c32", accent: "#ffffff", style: "fluffy", accessory: "scarf", item: "lantern" }
    }
  ];

  /* Box 5: Class Contributors (27 BSCS - 1B classmates) */
  var CLASSMATES = [
    { name: "Wentworth Jay Basagre", style: "spiky", acc: "glasses", item: "trophy" },
    { name: "Angel Borromeo", style: "long", acc: "ribbon", item: "halo" },
    { name: "Gian Cabaltera", style: "cap", acc: "none", item: "sword" },
    { name: "Ramil Casero", style: "fluffy", acc: "scarf", item: "tophat" },
    { name: "Rehuel Javez Cilo-Cilo", style: "beanie", acc: "headphones", item: "guitar" },
    { name: "John Re Dollaga", style: "spiky", acc: "none", item: "camera" },
    { name: "John Patrick Angelo Dorosan", style: "fluffy", acc: "glasses", item: "compass" },
    { name: "Jebb Espion", style: "cap", acc: "scarf", item: "coffee" },
    { name: "Maryella Gamba", style: "buns", acc: "ribbon", item: "flower" },
    { name: "Schenly Gwyneth Garcia", style: "bob", acc: "glasses", item: "starwand" },
    { name: "Aedonna Junio", style: "ponytail", acc: "ribbon", item: "umbrella" },
    { name: "Kurt Jared Macasaya", style: "spiky", acc: "headphones", item: "gamepad" },
    { name: "Janen Malto", style: "long", acc: "scarf", item: "crystal" },
    { name: "Alexis Molina", style: "bob", acc: "headphones", item: "bow" },
    { name: "Robert Parpan", style: "beanie", acc: "none", item: "wrench" },
    { name: "Francklin Sablayan", style: "fluffy", acc: "none", item: "torch" },
    { name: "Lowie Jay Soliman", style: "cap", acc: "glasses", item: "hourglass" },
    { name: "James Jairus Babila", style: "spiky", acc: "scarf", item: "mic", specialty: "Presentation & Support" },
    { name: "Rex Bolina", style: "cap", acc: "none", item: "axe" },
    { name: "Ian Mavic Cedo", style: "fluffy", acc: "glasses", item: "key" },
    { name: "Marc James Daza", style: "spiky", acc: "headphones", item: "flag" },
    { name: "John Ron Dimaunahan", style: "beanie", acc: "none", item: "binoculars" },
    { name: "Louie Elisan", style: "cap", acc: "headphones", item: "skateboard" },
    { name: "Zofia Mae Raquel Flores", style: "long", acc: "ribbon", item: "butterfly" },
    { name: "Erick Ankie Napagal", style: "fluffy", acc: "none", item: "dice" },
    { name: "Michaella Rabina", style: "buns", acc: "ribbon", item: "lollipop" },
    { name: "Cyril Segarra", style: "bob", acc: "glasses", item: "lightning" }
  ];

  var CLASS_HAIRS = ["#231f2e", "#4d3221", "#6b482e", "#2d2236", "#3d281c", "#1c2233"];
  var CLASS_SKINS = ["#f3c39b", "#e8b187", "#f6caa6", "#dea478", "#efbc92"];
  var CLASS_OUTFITS = ["#6b4ec4", "#4778c9", "#378f7c", "#b8507d", "#5c6bc0", "#7c52a8"];
  var CLASS_ACCENTS = ["#ffe082", "#8ee7ff", "#a8f0c8", "#ffd4e5", "#ffffff"];

  CLASSMATES.forEach(function (cm, idx) {
    var num = String(12 + idx).padStart(3, "0");
    CONTRIBUTORS.push({
      dex: num,
      id: "classmate-" + num,
      name: cm.name,
      handle: "BSCS - 1B Guild",
      box: "class",
      role: "Class Contributor",
      specialty: cm.specialty || "Feedback & Playtesting",
      bio: "BSCS – 1B classmate who supported, tested, and contributed to LEVEL UP YOUR SELF.",
      moves: ["BSCS - 1B Support", "Playtesting", "Community Ideas"],
      sprite: {
        hair: CLASS_HAIRS[idx % CLASS_HAIRS.length],
        skin: CLASS_SKINS[idx % CLASS_SKINS.length],
        outfit: CLASS_OUTFITS[idx % CLASS_OUTFITS.length],
        accent: CLASS_ACCENTS[idx % CLASS_ACCENTS.length],
        style: cm.style,
        accessory: cm.acc,
        item: cm.item
      }
    });
  });

  function getBoxMeta(boxId) {
    return BOXES.find(function (b) { return b.id === boxId; }) || BOXES[0];
  }

  /* ------------------------------------------------------------------------
     PROCEDURAL 24x24 PIXEL-ART CONTRIBUTOR SPRITE RENDERER
     ------------------------------------------------------------------------ */
  function drawContributorSprite(canvas, member) {
    if (!canvas || !member) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    var S = Math.max(1, Math.floor(canvas.width / 24));
    var ox = Math.floor((canvas.width - 24 * S) / 2);
    var oy = Math.floor((canvas.height - 24 * S) / 2);

    function px(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(ox + x * S, oy + y * S, w * S, h * S);
    }

    var sp = member.sprite;
    var dark = "#171422";

    /* Soft ground shadow */
    px(6, 22, 12, 1, "rgba(0,0,0,0.32)");

    /* Back hair for longer styles */
    if (sp.style === "long") {
      px(5, 6, 14, 12, sp.hair);
      px(6, 5, 12, 1, sp.hair);
    } else if (sp.style === "buns") {
      px(4, 3, 4, 4, sp.hair);
      px(16, 3, 4, 4, sp.hair);
      px(6, 5, 12, 9, sp.hair);
    } else if (sp.style === "ponytail") {
      px(17, 7, 3, 7, sp.hair);
      px(18, 9, 2, 6, sp.hair);
      px(6, 5, 12, 8, sp.hair);
    } else if (sp.style === "bob") {
      px(5, 6, 14, 9, sp.hair);
    } else {
      px(6, 5, 12, 7, sp.hair);
    }

    /* Body / Outfit */
    px(7, 15, 10, 6, sp.outfit);
    px(6, 16, 12, 4, sp.outfit);
    /* Collar / Accent stripe */
    px(9, 15, 6, 2, sp.accent);
    px(10, 17, 4, 4, sp.accent);
    /* Arms & tiny hands */
    px(5, 16, 2, 3, sp.outfit);
    px(17, 16, 2, 3, sp.outfit);
    px(5, 19, 2, 1, sp.skin);
    px(17, 19, 2, 1, sp.skin);
    /* Boots */
    px(8, 21, 3, 1, dark);
    px(13, 21, 3, 1, dark);

    /* Neck & Face */
    px(10, 14, 4, 2, sp.skin);
    px(7, 7, 10, 7, sp.skin);
    px(8, 14, 8, 1, sp.skin);

    /* Front Hair / Hat */
    if (sp.style === "spiky") {
      px(7, 4, 2, 3, sp.hair);
      px(10, 3, 3, 4, sp.hair);
      px(14, 4, 3, 3, sp.hair);
      px(7, 6, 10, 2, sp.hair);
    } else if (sp.style === "cap") {
      px(6, 4, 12, 3, sp.outfit);
      px(7, 3, 10, 1, sp.outfit);
      px(5, 6, 14, 2, sp.accent);
      px(7, 7, 10, 1, sp.hair);
    } else if (sp.style === "beanie") {
      px(6, 4, 12, 4, sp.outfit);
      px(8, 3, 8, 1, sp.accent);
      px(6, 6, 12, 2, sp.accent);
    } else if (sp.style === "fluffy") {
      px(6, 4, 12, 4, sp.hair);
      px(7, 7, 4, 1, sp.hair);
      px(13, 7, 4, 1, sp.hair);
    } else {
      px(7, 6, 10, 2, sp.hair);
      px(7, 7, 2, 4, sp.hair);
      px(15, 7, 2, 4, sp.hair);
    }

    /* Eyes & Smile */
    px(9, 10, 2, 2, dark);
    px(13, 10, 2, 2, dark);
    px(9, 10, 1, 1, "#ffffff");
    px(13, 10, 1, 1, "#ffffff");
    px(11, 13, 2, 1, "#b86754");

    /* Accessories */
    if (sp.accessory === "glasses") {
      px(8, 10, 4, 2, "rgba(255,255,255,0.22)");
      px(12, 10, 4, 2, "rgba(255,255,255,0.22)");
      px(8, 9, 4, 1, dark);
      px(12, 9, 4, 1, dark);
      px(11, 10, 2, 1, dark);
    } else if (sp.accessory === "headphones") {
      px(6, 4, 12, 1, "#eef2f7");
      px(5, 5, 1, 6, "#c8d0dc");
      px(18, 5, 1, 6, "#c8d0dc");
      px(5, 9, 2, 4, "#4cc9f0");
      px(17, 9, 2, 4, "#4cc9f0");
    } else if (sp.accessory === "crown") {
      px(8, 2, 8, 2, "#f5c542");
      px(8, 1, 2, 1, "#ffe885");
      px(11, 1, 2, 1, "#ffe885");
      px(14, 1, 2, 1, "#ffe885");
      px(11, 2, 2, 1, "#ef4444");
    } else if (sp.accessory === "ribbon") {
      px(14, 5, 3, 2, "#ff6b9d");
      px(15, 6, 1, 1, "#fff0f5");
    } else if (sp.accessory === "scarf") {
      px(7, 14, 10, 2, sp.accent);
      px(14, 16, 2, 3, sp.accent);
    }

    /* Unique Signature Items (Ramon retains exclusive "crown" above) */
    var item = sp.item;
    if (item === "paintbrush") {
      px(19, 16, 1, 5, "#8c5830");
      px(19, 15, 2, 1, "#cfd8e3");
      px(19, 13, 2, 2, "#ff6b9d");
      px(20, 12, 1, 1, "#6fe3ff");
    } else if (item === "shield") {
      px(1, 14, 5, 5, "#236b61");
      px(2, 19, 3, 2, "#236b61");
      px(1, 14, 5, 1, "#f2c94c");
      px(1, 14, 1, 5, "#f2c94c");
      px(5, 14, 1, 5, "#f2c94c");
      px(3, 16, 1, 3, "#88f0db");
      px(2, 17, 3, 1, "#88f0db");
    } else if (item === "stylus") {
      px(19, 14, 1, 7, "#4d366e");
      px(18, 11, 3, 3, "#a875ff");
      px(19, 10, 1, 1, "#ffe885");
      px(19, 12, 1, 1, "#ffffff");
    } else if (item === "tome") {
      px(17, 15, 5, 6, "#1f6b48");
      px(18, 16, 3, 4, "#35a872");
      px(18, 15, 3, 1, "#faf3df");
      px(20, 16, 1, 3, "#f2c94c");
    } else if (item === "quill") {
      px(18, 17, 4, 4, "#f5ecd8");
      px(19, 18, 2, 1, "#c4a878");
      px(20, 13, 1, 5, "#f2c94c");
      px(21, 12, 1, 3, "#ffffff");
      px(19, 14, 1, 2, "#ffe885");
    } else if (item === "palette") {
      px(1, 15, 5, 5, "#b87a44");
      px(2, 16, 1, 1, "#ef5350");
      px(4, 16, 1, 1, "#ffd44d");
      px(2, 18, 1, 1, "#4cc9f0");
      px(4, 18, 1, 1, "#5ee68a");
    } else if (item === "clipboard") {
      px(18, 14, 5, 7, "#8c5830");
      px(19, 15, 3, 5, "#f4f6fa");
      px(19, 14, 3, 1, "#cfd8e3");
      px(20, 16, 2, 1, "#5b6ee1");
      px(20, 18, 2, 1, "#5b6ee1");
    } else if (item === "magnifier") {
      px(19, 18, 1, 3, "#8c5830");
      px(18, 14, 4, 4, "#d4a43b");
      px(19, 15, 2, 2, "#8ee7ff");
      px(19, 15, 1, 1, "#ffffff");
    } else if (item === "megaphone") {
      px(18, 16, 2, 3, "#d94a4a");
      px(20, 15, 2, 5, "#f5f7fa");
      px(22, 14, 1, 7, "#d94a4a");
      px(19, 19, 1, 2, "#2b2938");
    } else if (item === "lantern") {
      px(19, 14, 3, 1, "#d4a43b");
      px(18, 15, 5, 5, "#4a3c2c");
      px(19, 16, 3, 3, "#ffd44d");
      px(20, 17, 1, 1, "#ffffff");
      px(18, 20, 5, 1, "#d4a43b");
    } else if (item === "trophy") {
      px(18, 14, 5, 3, "#f2c94c");
      px(17, 15, 1, 1, "#d4a43b");
      px(23, 15, 1, 1, "#d4a43b");
      px(19, 15, 1, 1, "#fff4b8");
      px(20, 17, 1, 2, "#d4a43b");
      px(19, 19, 3, 2, "#6e4b30");
    } else if (item === "halo") {
      px(9, 1, 6, 1, "#ffe885");
      px(8, 2, 8, 1, "#f2c94c");
      px(10, 2, 4, 1, "rgba(255,255,255,0.65)");
    } else if (item === "sword") {
      px(20, 9, 1, 8, "#d5dce6");
      px(20, 9, 1, 3, "#ffffff");
      px(18, 17, 5, 1, "#f2c94c");
      px(20, 18, 1, 3, "#7a4924");
    } else if (item === "tophat") {
      px(6, 4, 12, 1, "#1a1824");
      px(8, 0, 8, 4, "#232030");
      px(8, 3, 8, 1, "#f2c94c");
      px(9, 1, 2, 2, "#3a354d");
    } else if (item === "guitar") {
      px(20, 11, 1, 5, "#7a4924");
      px(19, 11, 2, 1, "#d4a43b");
      px(18, 16, 5, 5, "#c97a3a");
      px(19, 17, 3, 3, "#e39b56");
      px(20, 18, 1, 1, "#2b2018");
    } else if (item === "camera") {
      px(17, 16, 6, 4, "#262938");
      px(19, 15, 2, 1, "#4a4f66");
      px(19, 17, 2, 2, "#4cc9f0");
      px(19, 17, 1, 1, "#ffffff");
      px(22, 16, 1, 1, "#ef5350");
    } else if (item === "compass") {
      px(18, 15, 5, 5, "#d4a43b");
      px(19, 16, 3, 3, "#f5ecd8");
      px(20, 16, 1, 2, "#ef5350");
      px(20, 18, 1, 1, "#3b5998");
    } else if (item === "coffee") {
      px(18, 16, 4, 4, "#f4f4f8");
      px(22, 17, 1, 2, "#cfd8e3");
      px(19, 16, 2, 1, "#6e472b");
      px(19, 14, 1, 1, "rgba(255,255,255,0.75)");
      px(21, 13, 1, 2, "rgba(255,255,255,0.65)");
    } else if (item === "flower") {
      px(20, 17, 1, 4, "#4ca66b");
      px(19, 18, 1, 1, "#5ee68a");
      px(19, 14, 3, 3, "#ff7eb3");
      px(20, 13, 1, 5, "#ff7eb3");
      px(18, 15, 5, 1, "#ff7eb3");
      px(20, 15, 1, 1, "#ffe885");
    } else if (item === "starwand") {
      px(20, 15, 1, 6, "#8c5830");
      px(19, 12, 3, 3, "#ffd44d");
      px(20, 11, 1, 5, "#ffe885");
      px(18, 13, 5, 1, "#ffe885");
      px(20, 13, 1, 1, "#ffffff");
    } else if (item === "umbrella") {
      px(20, 14, 1, 7, "#6e4b30");
      px(17, 12, 7, 2, "#ff8fb1");
      px(18, 11, 5, 1, "#ffc2d4");
      px(20, 10, 1, 1, "#ffffff");
      px(19, 12, 1, 2, "#ffffff");
      px(22, 12, 1, 2, "#ffffff");
    } else if (item === "gamepad") {
      px(17, 16, 6, 4, "#35394a");
      px(18, 17, 1, 2, "#d5dce6");
      px(21, 17, 1, 1, "#ef5350");
      px(22, 18, 1, 1, "#4cc9f0");
    } else if (item === "crystal") {
      px(19, 14, 3, 1, "#b87a44");
      px(19, 15, 3, 1, "#d5dce6");
      px(18, 16, 5, 5, "#38c6ff");
      px(19, 17, 2, 2, "#b5f8ff");
      px(19, 17, 1, 1, "#ffffff");
    } else if (item === "bow") {
      px(20, 12, 2, 1, "#9c6234");
      px(21, 13, 1, 6, "#9c6234");
      px(20, 19, 2, 1, "#9c6234");
      px(19, 13, 1, 6, "#e8e2d5");
      px(18, 16, 4, 1, "#f2c94c");
    } else if (item === "wrench") {
      px(20, 15, 1, 6, "#b8c4d4");
      px(19, 13, 3, 2, "#d5dce6");
      px(20, 13, 1, 1, "#171422");
    } else if (item === "torch") {
      px(20, 15, 1, 6, "#7a4924");
      px(19, 15, 3, 1, "#4a3828");
      px(19, 12, 3, 3, "#ff7b29");
      px(20, 11, 1, 3, "#ffe885");
      px(20, 13, 1, 1, "#ffffff");
    } else if (item === "hourglass") {
      px(18, 14, 5, 1, "#d4a43b");
      px(18, 20, 5, 1, "#d4a43b");
      px(19, 15, 3, 2, "#8ee7ff");
      px(20, 17, 1, 1, "#ffe885");
      px(19, 18, 3, 2, "#f2c94c");
    } else if (item === "mic") {
      px(20, 16, 1, 5, "#2b2938");
      px(19, 13, 3, 3, "#cfd8e3");
      px(20, 13, 1, 2, "#ffffff");
      px(19, 15, 3, 1, "#6b7280");
    } else if (item === "axe") {
      px(20, 12, 1, 9, "#7a4924");
      px(18, 12, 2, 4, "#d5dce6");
      px(18, 12, 1, 4, "#ffffff");
      px(21, 13, 2, 3, "#b8c4d4");
    } else if (item === "key") {
      px(19, 13, 3, 3, "#f2c94c");
      px(20, 14, 1, 1, "#171422");
      px(20, 16, 1, 5, "#f2c94c");
      px(21, 18, 2, 1, "#ffe885");
      px(21, 20, 1, 1, "#ffe885");
    } else if (item === "flag") {
      px(19, 11, 1, 10, "#d5dce6");
      px(20, 11, 4, 4, "#e04855");
      px(20, 12, 3, 2, "#f2c94c");
    } else if (item === "binoculars") {
      px(17, 16, 2, 4, "#35394a");
      px(21, 16, 2, 4, "#35394a");
      px(19, 17, 2, 2, "#232533");
      px(17, 16, 2, 1, "#4cc9f0");
      px(21, 16, 2, 1, "#4cc9f0");
    } else if (item === "skateboard") {
      px(19, 12, 3, 9, "#4cc9f0");
      px(20, 13, 1, 7, "#ffe885");
      px(18, 14, 1, 2, "#2b2938");
      px(22, 14, 1, 2, "#2b2938");
      px(18, 18, 1, 2, "#2b2938");
      px(22, 18, 1, 2, "#2b2938");
    } else if (item === "butterfly") {
      px(18, 13, 2, 3, "#5ce1e6");
      px(21, 13, 2, 3, "#5ce1e6");
      px(19, 15, 1, 2, "#ffe885");
      px(21, 15, 1, 2, "#ffe885");
      px(20, 13, 1, 4, "#232030");
    } else if (item === "dice") {
      px(18, 15, 5, 5, "#f5f7fa");
      px(19, 16, 1, 1, "#ef4444");
      px(21, 16, 1, 1, "#ef4444");
      px(20, 17, 1, 1, "#ef4444");
      px(19, 18, 1, 1, "#ef4444");
      px(21, 18, 1, 1, "#ef4444");
    } else if (item === "lollipop") {
      px(20, 16, 1, 5, "#f5f7fa");
      px(18, 12, 5, 4, "#ff7eb3");
      px(19, 13, 3, 2, "#ffffff");
      px(20, 13, 1, 1, "#ff7eb3");
    } else if (item === "lightning") {
      px(20, 11, 2, 3, "#ffe885");
      px(19, 13, 3, 2, "#ffd44d");
      px(20, 15, 3, 2, "#ffe885");
      px(19, 17, 2, 3, "#f2c94c");
      px(20, 14, 1, 1, "#ffffff");
    }
  }

  /* ------------------------------------------------------------------------
     MODE SELECTION PREVIEW ILLUSTRATIONS
     ------------------------------------------------------------------------ */
  function drawPokedexPreview(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    function r(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

    /* Shell */
    r(0, 0, 240, 136, "#18101c");
    r(4, 4, 232, 128, "#8f1d28");
    r(6, 6, 228, 20, "#c73440");
    /* Cyan lens & LEDs */
    r(12, 10, 12, 12, "#eef6ff");
    r(14, 12, 8, 8, "#38c6ff");
    r(28, 12, 5, 5, "#ff5c66");
    r(36, 12, 5, 5, "#ffd44d");
    r(44, 12, 5, 5, "#5ee68a");
    r(176, 12, 50, 8, "#29101a");

    /* Left: Directory Grid */
    r(10, 32, 122, 94, "#121020");
    var colors = ["#4965d6", "#c74b7a", "#2c8a7b", "#6c52b8", "#2e8f64", "#d65279", "#d1842e", "#5c6bc0", "#3a9e74"];
    for (var i = 0; i < 9; i++) {
      var col = i % 3;
      var row = Math.floor(i / 3);
      var gx = 16 + col * 38;
      var gy = 38 + row * 28;
      r(gx, gy, 32, 22, i === 0 ? "#3c2330" : "#1d1a30");
      if (i === 0) {
        r(gx - 1, gy - 1, 34, 1, "#ffe066");
        r(gx - 1, gy + 22, 34, 1, "#ffe066");
      }
      r(gx + 11, gy + 4, 10, 7, "#f0be96");
      r(gx + 10, gy + 11, 12, 7, colors[i]);
    }

    /* Right: Side Profile Screen */
    r(138, 32, 92, 94, "#141c33");
    r(140, 34, 88, 90, "#1c2847");
    r(146, 40, 32, 32, "#0f1526");
    r(155, 46, 14, 10, "#f0be96");
    r(153, 56, 18, 12, "#4965d6");
    r(184, 44, 38, 6, "#6fe3ff");
    r(184, 54, 32, 5, "#ffe066");
    r(184, 63, 28, 5, "#5b6ee1");
    r(146, 80, 76, 8, "#5950b5");
    r(146, 92, 76, 8, "#c75852");
    r(146, 104, 76, 8, "#3394ad");
  }

  function drawCenterPreview(canvas) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    function r(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }

    /* Shell */
    r(0, 0, 240, 136, "#0d1629");
    r(4, 4, 232, 128, "#1b4580");
    r(6, 6, 228, 18, "#2973bf");
    /* Pokéball dot */
    r(12, 10, 10, 5, "#ef5350");
    r(12, 15, 10, 5, "#ffffff");
    r(16, 14, 2, 2, "#1a1a26");

    /* Left: PC Box Wallpaper + Sprites + Party Bar */
    r(10, 28, 124, 12, "#4692e6");
    r(10, 42, 124, 62, "#2447a3");
    for (var py = 0; py < 4; py++) {
      for (var px = 0; px < 8; px++) {
        if ((px + py) % 2 === 0) r(10 + px * 15, 42 + py * 15, 15, 15, "#2d55b8");
      }
    }
    var sprites = ["#4965d6", "#c74b7a", "#2c8a7b", "#6c52b8", "#2e8f64", "#d1842e", "#d65279", "#5c6bc0"];
    for (var s = 0; s < 8; s++) {
      var sc = s % 4;
      var sr = Math.floor(s / 4);
      var sx = 18 + sc * 28;
      var sy = 50 + sr * 26;
      if (s === 1) {
        /* Red selection pointer */
        r(sx + 6, sy - 6, 6, 3, "#ef4444");
        r(sx + 8, sy - 3, 2, 2, "#ef4444");
        r(sx - 2, sy - 1, 22, 20, "rgba(255,232,133,0.35)");
      }
      r(sx + 4, sy + 2, 10, 7, "#f2c39e");
      r(sx + 3, sy + 9, 12, 8, sprites[s]);
    }
    /* Green Party Strip */
    r(10, 108, 124, 18, "#257d44");
    for (var p = 0; p < 4; p++) {
      r(14 + p * 30, 112, 24, 10, "#e6faed");
    }

    /* Right: Side Summary Panel (NOT on top!) */
    r(140, 28, 90, 98, "#162447");
    r(142, 30, 86, 14, "#31498c");
    r(146, 48, 78, 30, "#9be0ff");
    r(146, 68, 78, 10, "#76c790");
    r(156, 54, 14, 10, "#f4c5a0");
    r(154, 64, 18, 11, "#c74b7a");
    r(176, 54, 42, 6, "#162447");
    r(176, 63, 30, 5, "#2b5280");
    r(146, 84, 78, 10, "#4b479e");
    r(146, 97, 78, 10, "#b84a48");
    r(146, 110, 78, 10, "#2d879e");
  }

  /* ------------------------------------------------------------------------
     DOM REFERENCES & SHARED STATE
     ------------------------------------------------------------------------ */
  var modeSelectEl = document.getElementById("credits-mode-select");
  var pokedexViewEl = document.getElementById("credits-pokedex-view");
  var centerViewEl = document.getElementById("credits-center-view");

  var pokedexCatsEl = document.getElementById("pokedex-categories");
  var pokedexSearchEl = document.getElementById("pokedex-search-input");
  var pokedexViewportEl = document.getElementById("pokedex-grid-viewport");
  var pokedexGridEl = document.getElementById("pokedex-grid");
  var pokedexProfileEl = document.getElementById("pokedex-profile");
  var pokedexCounterEl = document.getElementById("pokedex-counter");
  var pokedexPrevBtn = document.getElementById("pokedex-prev");
  var pokedexNextBtn = document.getElementById("pokedex-next");

  var pcenterBoxNumEl = document.getElementById("pcenter-box-num");
  var pcenterBoxNameEl = document.getElementById("pcenter-box-name");
  var pcenterBoxStageEl = document.getElementById("pcenter-box-stage");
  var pcenterBoxGridEl = document.getElementById("pcenter-box-grid");
  var pcenterPartyEl = document.getElementById("pcenter-party-slots");
  var pcenterSummaryEl = document.getElementById("pcenter-summary");
  var pcenterPrevBtn = document.getElementById("pcenter-box-prev");
  var pcenterNextBtn = document.getElementById("pcenter-box-next");

  var state = {
    mode: "select", /* "select" | "pokedex" | "center" */
    pokedexCategory: "all",
    pokedexQuery: "",
    selectedId: CONTRIBUTORS[0].id,
    centerBoxIndex: 0
  };

  function getSelectedContributor() {
    return CONTRIBUTORS.find(function (c) { return c.id === state.selectedId; }) || CONTRIBUTORS[0];
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    modeSelectEl.hidden = nextMode !== "select";
    pokedexViewEl.hidden = nextMode !== "pokedex";
    centerViewEl.hidden = nextMode !== "center";

    if (nextMode === "pokedex") {
      renderPokedex();
    } else if (nextMode === "center") {
      /* Sync box to currently selected contributor */
      var cur = getSelectedContributor();
      var bIdx = BOXES.findIndex(function (b) { return b.id === cur.box; });
      if (bIdx !== -1) state.centerBoxIndex = bIdx;
      renderCenter();
    }
  }

  /* ------------------------------------------------------------------------
     OPTION A: POKÉDEX MODE RENDERING & DRAG-TO-BROWSE
     ------------------------------------------------------------------------ */
  function getFilteredPokedexList() {
    var q = state.pokedexQuery.trim().toLowerCase();
    return CONTRIBUTORS.filter(function (c) {
      if (state.pokedexCategory !== "all" && c.box !== state.pokedexCategory) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().indexOf(q) !== -1 ||
        c.handle.toLowerCase().indexOf(q) !== -1 ||
        c.role.toLowerCase().indexOf(q) !== -1 ||
        c.moves.some(function (m) { return m.toLowerCase().indexOf(q) !== -1; })
      );
    });
  }

  function renderPokedexCategories() {
    if (!pokedexCatsEl) return;
    pokedexCatsEl.replaceChildren();

    var tabs = [{ id: "all", label: "All (" + CONTRIBUTORS.length + ")" }];
    BOXES.forEach(function (box) {
      var count = CONTRIBUTORS.filter(function (c) { return c.box === box.id; }).length;
      tabs.push({ id: box.id, label: box.short + " (" + count + ")" });
    });

    tabs.forEach(function (tab) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      var active = state.pokedexCategory === tab.id;
      btn.className = "pokedex-cat-btn" + (active ? " is-active" : "");
      btn.setAttribute("aria-selected", String(active));
      btn.textContent = tab.label;
      btn.addEventListener("click", function () {
        state.pokedexCategory = tab.id;
        var filtered = getFilteredPokedexList();
        if (filtered.length && !filtered.some(function (c) { return c.id === state.selectedId; })) {
          state.selectedId = filtered[0].id;
        }
        renderPokedex();
      });
      pokedexCatsEl.appendChild(btn);
    });
  }

  function renderPokedexProfile(member) {
    if (!pokedexProfileEl) return;
    pokedexProfileEl.replaceChildren();
    if (!member) {
      var empty = document.createElement("p");
      empty.className = "pokedex-empty";
      empty.textContent = "No contributor selected.";
      pokedexProfileEl.appendChild(empty);
      return;
    }

    var boxMeta = getBoxMeta(member.box);

    /* Retrigger subtle swap animation */
    pokedexProfileEl.style.animation = "none";
    void pokedexProfileEl.offsetWidth;
    pokedexProfileEl.style.animation = "";

    var head = document.createElement("div");
    head.className = "poke-profile__head";

    var headLeft = document.createElement("div");
    var dex = document.createElement("p");
    dex.className = "poke-profile__dex";
    dex.textContent = "1B-DEX NO. " + member.dex;

    var name = document.createElement("h3");
    name.className = "poke-profile__name";
    name.textContent = member.name;

    var handle = document.createElement("p");
    handle.className = "poke-profile__handle";
    handle.textContent = member.handle;

    headLeft.appendChild(dex);
    headLeft.appendChild(name);
    headLeft.appendChild(handle);
    head.appendChild(headLeft);

    var stage = document.createElement("div");
    stage.className = "poke-profile__stage";

    var portrait = document.createElement("canvas");
    portrait.width = 96;
    portrait.height = 96;
    portrait.setAttribute("aria-hidden", "true");
    drawContributorSprite(portrait, member);

    var meta = document.createElement("div");
    meta.className = "poke-profile__meta";

    var role = document.createElement("p");
    role.className = "poke-profile__role";
    role.textContent = member.role;

    var types = document.createElement("div");
    types.className = "poke-type-row";

    var t1 = document.createElement("span");
    t1.className = "poke-type-badge " + boxMeta.typeClass;
    t1.textContent = boxMeta.typeLabel;

    var t2 = document.createElement("span");
    t2.className = "poke-type-badge poke-type--guild";
    t2.textContent = member.specialty;

    types.appendChild(t1);
    types.appendChild(t2);
    meta.appendChild(role);
    meta.appendChild(types);
    stage.appendChild(portrait);
    stage.appendChild(meta);

    var bio = document.createElement("p");
    bio.className = "poke-profile__bio";
    bio.textContent = member.bio;

    var movesWrap = document.createElement("div");
    var movesTitle = document.createElement("p");
    movesTitle.className = "poke-moves__title";
    movesTitle.textContent = "Signature Contributions";

    var movesList = document.createElement("ul");
    movesList.className = "poke-moves-list";
    member.moves.forEach(function (mv, idx) {
      var li = document.createElement("li");
      li.className = "poke-move-bar poke-move-bar--" + (idx % 4);
      var lbl = document.createElement("span");
      lbl.textContent = mv;
      var tag = document.createElement("span");
      tag.textContent = "★";
      li.appendChild(lbl);
      li.appendChild(tag);
      movesList.appendChild(li);
    });
    movesWrap.appendChild(movesTitle);
    movesWrap.appendChild(movesList);

    pokedexProfileEl.appendChild(head);
    pokedexProfileEl.appendChild(stage);
    pokedexProfileEl.appendChild(bio);
    pokedexProfileEl.appendChild(movesWrap);
  }

  function renderPokedex() {
    renderPokedexCategories();
    if (!pokedexGridEl) return;
    pokedexGridEl.replaceChildren();

    var list = getFilteredPokedexList();
    if (!list.length) {
      var empty = document.createElement("p");
      empty.className = "pokedex-empty";
      empty.textContent = "No contributors matched your search. Try another name or category.";
      pokedexGridEl.appendChild(empty);
      if (pokedexCounterEl) pokedexCounterEl.textContent = "0 / " + String(CONTRIBUTORS.length).padStart(3, "0");
      renderPokedexProfile(null);
      return;
    }

    if (!list.some(function (c) { return c.id === state.selectedId; })) {
      state.selectedId = list[0].id;
    }

    var selected = getSelectedContributor();
    if (pokedexCounterEl) {
      pokedexCounterEl.textContent = "No. " + selected.dex + " / " + String(CONTRIBUTORS.length).padStart(3, "0");
    }

    list.forEach(function (member) {
      var isSel = member.id === state.selectedId;
      var cell = document.createElement("button");
      cell.type = "button";
      cell.role = "option";
      cell.className = "pokedex-cell" + (isSel ? " is-selected" : "");
      cell.setAttribute("aria-selected", String(isSel));
      cell.setAttribute("data-member-id", member.id);

      var num = document.createElement("span");
      num.className = "pokedex-cell__num";
      num.textContent = "#" + member.dex;

      var sprite = document.createElement("canvas");
      sprite.width = 48;
      sprite.height = 48;
      sprite.setAttribute("aria-hidden", "true");
      drawContributorSprite(sprite, member);

      var name = document.createElement("span");
      name.className = "pokedex-cell__name";
      name.textContent = member.name;

      cell.appendChild(num);
      cell.appendChild(sprite);
      cell.appendChild(name);

      cell.addEventListener("click", function () {
        if (pokedexWasDragging) return;
        state.selectedId = member.id;
        renderPokedex();
      });

      pokedexGridEl.appendChild(cell);
    });

    renderPokedexProfile(selected);
  }

  /* Drag-to-browse inside Pokédex grid viewport */
  var pokedexDragActive = false;
  var pokedexWasDragging = false;
  var pokedexDragStartY = 0;
  var pokedexDragStartScroll = 0;

  if (pokedexViewportEl) {
    pokedexViewportEl.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      pokedexDragActive = true;
      pokedexWasDragging = false;
      pokedexDragStartY = e.clientY;
      pokedexDragStartScroll = pokedexViewportEl.scrollTop;
      pokedexViewportEl.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (e) {
      if (!pokedexDragActive) return;
      var dy = e.clientY - pokedexDragStartY;
      if (Math.abs(dy) > 6) {
        pokedexWasDragging = true;
      }
      if (pokedexWasDragging) {
        pokedexViewportEl.scrollTop = pokedexDragStartScroll - dy;
      }
    });

    window.addEventListener("pointerup", function () {
      if (!pokedexDragActive) return;
      pokedexDragActive = false;
      pokedexViewportEl.classList.remove("is-dragging");
      setTimeout(function () { pokedexWasDragging = false; }, 30);
    });
  }

  function stepPokedex(delta) {
    var list = getFilteredPokedexList();
    if (!list.length) return;
    var idx = list.findIndex(function (c) { return c.id === state.selectedId; });
    if (idx === -1) idx = 0;
    var nextIdx = (idx + delta + list.length) % list.length;
    state.selectedId = list[nextIdx].id;
    renderPokedex();
    var activeCell = pokedexGridEl && pokedexGridEl.querySelector(".pokedex-cell.is-selected");
    if (activeCell) activeCell.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  if (pokedexPrevBtn) pokedexPrevBtn.addEventListener("click", function () { stepPokedex(-1); });
  if (pokedexNextBtn) pokedexNextBtn.addEventListener("click", function () { stepPokedex(1); });
  if (pokedexSearchEl) {
    pokedexSearchEl.addEventListener("input", function () {
      state.pokedexQuery = pokedexSearchEl.value;
      renderPokedex();
    });
  }

  /* ------------------------------------------------------------------------
     OPTION B: POKÉMON CENTER MODE (PC BOX ENVIRONMENT + SIDE SUMMARY)
     ------------------------------------------------------------------------ */
  function renderCenterSummary(member) {
    if (!pcenterSummaryEl || !member) return;
    pcenterSummaryEl.replaceChildren();
    var boxMeta = getBoxMeta(member.box);

    /* Smooth swap animation */
    pcenterSummaryEl.style.animation = "none";
    void pcenterSummaryEl.offsetWidth;
    pcenterSummaryEl.style.animation = "";

    var banner = document.createElement("div");
    banner.className = "pcenter-summary__banner";

    var bLeft = document.createElement("div");
    bLeft.className = "pcenter-summary__banner-left";

    var ball = document.createElement("span");
    ball.className = "pcenter-pokeball";
    ball.setAttribute("aria-hidden", "true");

    var title = document.createElement("h3");
    title.className = "pcenter-summary__title";
    title.textContent = member.name;

    bLeft.appendChild(ball);
    bLeft.appendChild(title);

    var lv = document.createElement("span");
    lv.className = "pcenter-summary__lv";
    lv.textContent = "Lv. 100";

    banner.appendChild(bLeft);
    banner.appendChild(lv);

    var body = document.createElement("div");
    body.className = "pcenter-summary__body";

    var hero = document.createElement("div");
    hero.className = "pcenter-summary__hero";

    var canvas = document.createElement("canvas");
    canvas.width = 96;
    canvas.height = 96;
    canvas.setAttribute("aria-hidden", "true");
    drawContributorSprite(canvas, member);

    var heroMeta = document.createElement("div");
    heroMeta.className = "pcenter-summary__hero-meta";

    var heroName = document.createElement("div");
    heroName.className = "pcenter-summary__hero-name";
    heroName.textContent = member.role;

    var heroBox = document.createElement("div");
    heroBox.className = "pcenter-summary__hero-box";
    heroBox.textContent = boxMeta.num + " · " + boxMeta.name;

    var typeRow = document.createElement("div");
    typeRow.className = "poke-type-row";
    var badge = document.createElement("span");
    badge.className = "poke-type-badge " + boxMeta.typeClass;
    badge.textContent = boxMeta.typeLabel;
    typeRow.appendChild(badge);

    heroMeta.appendChild(heroName);
    heroMeta.appendChild(heroBox);
    heroMeta.appendChild(typeRow);
    hero.appendChild(canvas);
    hero.appendChild(heroMeta);

    var stats = document.createElement("dl");
    stats.className = "pcenter-stat-table";
    var rows = [
      ["1B-Dex No.", "#" + member.dex],
      ["Name", member.name],
      ["OT / Handle", member.handle],
      ["Specialty", member.specialty]
    ];
    rows.forEach(function (pair) {
      var dt = document.createElement("dt");
      dt.textContent = pair[0];
      var dd = document.createElement("dd");
      dd.textContent = pair[1];
      stats.appendChild(dt);
      stats.appendChild(dd);
    });

    var bio = document.createElement("p");
    bio.className = "poke-profile__bio";
    bio.textContent = member.bio;

    var movesWrap = document.createElement("div");
    var movesTitle = document.createElement("p");
    movesTitle.className = "poke-moves__title";
    movesTitle.textContent = "Moves Learned (Contributions)";

    var movesList = document.createElement("ul");
    movesList.className = "poke-moves-list";
    member.moves.forEach(function (mv, idx) {
      var li = document.createElement("li");
      li.className = "poke-move-bar poke-move-bar--" + (idx % 4);
      var lbl = document.createElement("span");
      lbl.textContent = mv;
      var pp = document.createElement("span");
      pp.textContent = "MAX";
      li.appendChild(lbl);
      li.appendChild(pp);
      movesList.appendChild(li);
    });
    movesWrap.appendChild(movesTitle);
    movesWrap.appendChild(movesList);

    body.appendChild(hero);
    body.appendChild(stats);
    body.appendChild(bio);
    body.appendChild(movesWrap);

    pcenterSummaryEl.appendChild(banner);
    pcenterSummaryEl.appendChild(body);
  }

  function renderCenterParty() {
    if (!pcenterPartyEl) return;
    pcenterPartyEl.replaceChildren();
    var leads = CONTRIBUTORS.filter(function (c) { return c.box === "dev"; });
    leads.forEach(function (member) {
      var btn = document.createElement("button");
      btn.type = "button";
      var isSel = member.id === state.selectedId;
      btn.className = "pcenter-party-btn" + (isSel ? " is-selected" : "");
      btn.setAttribute("aria-pressed", String(isSel));

      var cv = document.createElement("canvas");
      cv.width = 48;
      cv.height = 48;
      cv.setAttribute("aria-hidden", "true");
      drawContributorSprite(cv, member);

      var info = document.createElement("span");
      info.className = "pcenter-party-btn__info";

      var nm = document.createElement("span");
      nm.className = "pcenter-party-btn__name";
      nm.textContent = member.handle.replace(/^@/, "");

      var rl = document.createElement("span");
      rl.className = "pcenter-party-btn__role";
      rl.textContent = member.role.split("·")[0].trim();

      info.appendChild(nm);
      info.appendChild(rl);
      btn.appendChild(cv);
      btn.appendChild(info);

      btn.addEventListener("click", function () {
        state.centerBoxIndex = 0;
        state.selectedId = member.id;
        renderCenter();
      });

      pcenterPartyEl.appendChild(btn);
    });
  }

  function renderCenter() {
    var box = BOXES[state.centerBoxIndex] || BOXES[0];
    var boxMembers = CONTRIBUTORS.filter(function (c) { return c.box === box.id; });

    if (pcenterBoxNumEl) pcenterBoxNumEl.textContent = box.num;
    if (pcenterBoxNameEl) pcenterBoxNameEl.textContent = box.name + " (" + boxMembers.length + ")";
    if (pcenterBoxStageEl) pcenterBoxStageEl.setAttribute("data-wallpaper", box.wallpaper);

    if (boxMembers.length && !boxMembers.some(function (c) { return c.id === state.selectedId; })) {
      state.selectedId = boxMembers[0].id;
    }

    if (pcenterBoxGridEl) {
      pcenterBoxGridEl.replaceChildren();
      boxMembers.forEach(function (member) {
        var isSel = member.id === state.selectedId;
        var slot = document.createElement("button");
        slot.type = "button";
        slot.role = "option";
        slot.className = "pcenter-slot" + (isSel ? " is-selected" : "");
        slot.setAttribute("aria-selected", String(isSel));
        slot.setAttribute("data-member-id", member.id);

        var cv = document.createElement("canvas");
        cv.width = 48;
        cv.height = 48;
        cv.setAttribute("aria-hidden", "true");
        drawContributorSprite(cv, member);

        var lbl = document.createElement("span");
        lbl.className = "pcenter-slot__label";
        lbl.textContent = member.name.split(" ")[0];

        slot.appendChild(cv);
        slot.appendChild(lbl);

        slot.addEventListener("click", function () {
          selectCenterMember(member.id);
        });

        pcenterBoxGridEl.appendChild(slot);
      });
    }

    renderCenterParty();
    renderCenterSummary(getSelectedContributor());
  }

  function selectCenterMember(memberId) {
    if (state.selectedId === memberId) return;
    state.selectedId = memberId;
    if (pcenterBoxGridEl) {
      var slots = pcenterBoxGridEl.querySelectorAll(".pcenter-slot");
      slots.forEach(function (el) {
        var sel = el.getAttribute("data-member-id") === memberId;
        el.classList.toggle("is-selected", sel);
        el.setAttribute("aria-selected", String(sel));
      });
    }
    renderCenterParty();
    renderCenterSummary(getSelectedContributor());
  }

  function switchCenterBox(delta) {
    state.centerBoxIndex = (state.centerBoxIndex + delta + BOXES.length) % BOXES.length;
    var nextBox = BOXES[state.centerBoxIndex];
    var first = CONTRIBUTORS.find(function (c) { return c.box === nextBox.id; });
    if (first) state.selectedId = first.id;
    renderCenter();
  }

  if (pcenterPrevBtn) pcenterPrevBtn.addEventListener("click", function () { switchCenterBox(-1); });
  if (pcenterNextBtn) pcenterNextBtn.addEventListener("click", function () { switchCenterBox(1); });

  /* Drag across sprites in Pokémon Center box to scrub selection + horizontal swipe to switch boxes */
  var centerDragging = false;
  var centerDragStartX = 0;
  var centerHitSlotDuringDrag = false;

  if (pcenterBoxStageEl) {
    pcenterBoxStageEl.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      centerDragging = true;
      centerDragStartX = e.clientX;
      centerHitSlotDuringDrag = false;
      pcenterBoxStageEl.classList.add("is-dragging");

      var slot = e.target.closest(".pcenter-slot");
      if (slot) {
        centerHitSlotDuringDrag = true;
        selectCenterMember(slot.getAttribute("data-member-id"));
      }
    });

    window.addEventListener("pointermove", function (e) {
      if (!centerDragging) return;
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var slot = el && el.closest ? el.closest(".pcenter-slot") : null;
      if (slot && pcenterBoxStageEl.contains(slot)) {
        centerHitSlotDuringDrag = true;
        selectCenterMember(slot.getAttribute("data-member-id"));
      }
    });

    window.addEventListener("pointerup", function (e) {
      if (!centerDragging) return;
      centerDragging = false;
      pcenterBoxStageEl.classList.remove("is-dragging");
      var dx = e.clientX - centerDragStartX;
      if (!centerHitSlotDuringDrag && Math.abs(dx) > 55) {
        switchCenterBox(dx < 0 ? 1 : -1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     MODE BUTTONS & KEYBOARD NAVIGATION
     ------------------------------------------------------------------------ */
  var pokedexBtn = document.getElementById("select-pokedex-mode");
  var centerBtn = document.getElementById("select-center-mode");

  if (pokedexBtn) pokedexBtn.addEventListener("click", function () { setMode("pokedex"); });
  if (centerBtn) centerBtn.addEventListener("click", function () { setMode("center"); });

  explorerEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-credits-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-credits-action");
    if (action === "back") setMode("select");
    else if (action === "switch-center") setMode("center");
    else if (action === "switch-pokedex") setMode("pokedex");
  });

  document.addEventListener("keydown", function (e) {
    if (state.mode === "pokedex" && document.activeElement !== pokedexSearchEl) {
      if (e.key === "ArrowRight") { e.preventDefault(); stepPokedex(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); stepPokedex(-1); }
    } else if (state.mode === "center") {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        var box = BOXES[state.centerBoxIndex];
        var list = CONTRIBUTORS.filter(function (c) { return c.box === box.id; });
        var i = list.findIndex(function (c) { return c.id === state.selectedId; });
        if (i + 1 < list.length) selectCenterMember(list[i + 1].id);
        else switchCenterBox(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        var boxL = BOXES[state.centerBoxIndex];
        var listL = CONTRIBUTORS.filter(function (c) { return c.box === boxL.id; });
        var iL = listL.findIndex(function (c) { return c.id === state.selectedId; });
        if (iL - 1 >= 0) selectCenterMember(listL[iL - 1].id);
        else switchCenterBox(-1);
      }
    }
  });

  /* Draw initial mode selection preview canvases */
  drawPokedexPreview(document.getElementById("preview-pokedex-canvas"));
  drawCenterPreview(document.getElementById("preview-center-canvas"));
})();
