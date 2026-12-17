/* ==========================================================================
   LEVEL UP YOUR SELF — Interactive Activities & Town Passport
   Pure Vanilla JS, 100% static / GitHub Pages ready, browser-private storage.

   Content team: edit ACTIVITY_CONTENT below to customize items, dilemmas,
   cultural flip-cards, Workshop sparks, or Castle Keep trait chips.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     EDITABLE CONTENT DATA
     ------------------------------------------------------------------------ */
  var ACTIVITY_CONTENT = {
    /* Section 1 — The Observatory (Material Self) */
    materialCategories: [
      { id: "need", label: "Need / Utility", color: "#5FA8D3" },
      { id: "memory", label: "Memory / Sentimental", color: "#E7C34C" },
      { id: "identity", label: "Self-Expression", color: "#99D4AD" }
    ],
    materialItems: [
      { id: "phone", icon: "📱", name: "Smartphone", defaultCat: "need" },
      { id: "photo", icon: "🖼️", name: "Family Photo", defaultCat: "memory" },
      { id: "hoodie", icon: "🧥", name: "Favorite Jacket", defaultCat: "identity" },
      { id: "journal", icon: "📓", name: "Personal Journal", defaultCat: "memory" },
      { id: "headphones", icon: "🎧", name: "Headphones", defaultCat: "identity" },
      { id: "shoes", icon: "👟", name: "Everyday Shoes", defaultCat: "need" },
      { id: "charm", icon: "🧿", name: "Lucky Charm", defaultCat: "memory" },
      { id: "watch", icon: "⌚", name: "Wristwatch", defaultCat: "need" },
      { id: "book", icon: "📚", name: "Favorite Book", defaultCat: "identity" }
    ],

    /* Section 2 — The Chapel (Spiritual Self — Sample Dilemmas) */
    spiritualValues: [
      { id: "integrity", label: "Integrity", icon: "⚖️" },
      { id: "compassion", label: "Compassion", icon: "💛" },
      { id: "courage", label: "Courage", icon: "🛡️" },
      { id: "loyalty", label: "Loyalty", icon: "🤝" }
    ],
    spiritualDilemmas: [
      {
        id: "d1",
        speaker: "Chapel Lantern · Dilemma 1 of 4 — Standing Up for Your Values",
        prompt: "You are working on a group project, and one of your classmates suggests copying information from another group's work and presenting it as your own to finish the task faster. You know that this is dishonest, but your other group members agree with the suggestion.",
        choices: [
          { label: "A. Agree with the group because finishing the project is more important.", value: "loyalty", note: "You prioritized keeping pace with the group—reflect on whether convenience outweighed your conscience here." },
          { label: "B. Respectfully explain why copying is wrong and suggest doing the work honestly.", value: "integrity", note: "You listened to your conscience and stood up for honesty even when the group leaned the other way." },
          { label: "C. Stay silent and let the group decide what to do.", value: "compassion", note: "You avoided direct conflict—consider how your personal values can still guide the team gently." }
        ]
      },
      {
        id: "d2",
        speaker: "Chapel Lantern · Dilemma 2 of 4",
        prompt: "A close friend who had a rough week asks to copy your answers minutes before a major quiz.",
        choices: [
          { label: "Decline copying, but offer to do a fast 5-minute review together before the quiz starts.", value: "integrity", note: "You held your personal standard while still finding an honest way to help." },
          { label: "Check in on how they are doing and help them ask the instructor if they need support.", value: "compassion", note: "You looked past the quiz to care for your friend's real wellbeing." },
          { label: "Be honest that copying could get you both in trouble, and promise to study together for the next one.", value: "loyalty", note: "You protected the friendship through candid, long-term care." }
        ]
      },
      {
        id: "d3",
        speaker: "Chapel Lantern · Dilemma 3 of 4",
        prompt: "In a group chat, classmates start making fun of a quieter student who isn't in the chat.",
        choices: [
          { label: "Speak up directly in the chat and ask everyone to stop.", value: "courage", note: "You chose to stand up openly even when it might feel awkward." },
          { label: "Change the subject firmly and reach out privately to the quieter student to include them.", value: "compassion", note: "You protected their dignity and made sure they felt welcomed." },
          { label: "Refuse to join in and remind your closest friend in the chat that it isn't fair.", value: "integrity", note: "You stayed true to your conscience instead of following the crowd." }
        ]
      },
      {
        id: "d4",
        speaker: "Chapel Lantern · Dilemma 4 of 4",
        prompt: "Your group project receives full credit, even though you notice one teammate did almost double the work while another barely contributed.",
        choices: [
          { label: "Publicly credit the teammate who carried the load so their effort is genuinely seen.", value: "integrity", note: "You valued fairness and honest recognition of people's work." },
          { label: "Talk privately with the quiet teammate to ask if something personal got in the way.", value: "compassion", note: "You chose curiosity and empathy before jumping to judgment." },
          { label: "Suggest a clearer task split to the group so next time everyone shares the load fairly.", value: "courage", note: "You took initiative to fix an uncomfortable team habit." }
        ]
      }
    ],

    /* Section 3 — The Bahay Kubo (Filipino Identity Character Analysis) */
    filipinoPillars: [
      { id: "community", label: "Kapwa & Community", color: "#5FA8D3" },
      { id: "heritage", label: "Family & Respect", color: "#F5C962" },
      { id: "resilience", label: "Grit & Joy", color: "#99D4AD" }
    ],
    filipinoCards: [
      {
        id: "bayanihan",
        title: "Bayanihan",
        tag: "Community Spirit",
        pillar: "community",
        desc: "Working together to carry a shared burden—from moving a neighbor's house to helping classmates finish a tough project."
      },
      {
        id: "hospitality",
        title: "Hospitality",
        tag: "Warm Welcome",
        pillar: "community",
        desc: "Making guests feel genuinely at home, often offering the best food and care even with simple means."
      },
      {
        id: "paggalang",
        title: "Paggalang",
        tag: "Mano Po & Opo",
        pillar: "heritage",
        desc: "Showing deep respect for elders and others through gestures like pagmamano and polite language (po and opo)."
      },
      {
        id: "family",
        title: "Close Family Ties",
        tag: "Pamilya",
        pillar: "heritage",
        desc: "Staying connected across generations, turning to family for strength, celebration, and support during hard times."
      },
      {
        id: "bahala-na",
        title: "Bahala Na",
        tag: "Resilient Courage",
        pillar: "resilience",
        desc: "Originally 'Bathala na'—stepping forward with determination and faith even when the outcome is uncertain."
      },
      {
        id: "cheerfulness",
        title: "Cheerfulness",
        tag: "Joy in Hardship",
        pillar: "resilience",
        desc: "Finding humor, warmth, and hope even through storms, while remembering it's also okay to ask for real help."
      }
    ],
    filipinoScenarios: [
      {
        id: "s1",
        title: "Scenario 1 · Neighbor in Need",
        prompt: "A classmate's family is affected by a strong typhoon and falls behind on schoolwork. What is your first instinct?",
        choices: [
          { label: "Organize classmates to share notes and pool help together.", pillar: "community", trait: "Bayanihan" },
          { label: "Check in personally and ask your family how you can share supplies.", pillar: "heritage", trait: "Malasakit" },
          { label: "Encourage them warmly and help break their catch-up tasks into small steps.", pillar: "resilience", trait: "Steadfast Hope" }
        ]
      },
      {
        id: "s2",
        title: "Scenario 2 · Generations at the Table",
        prompt: "At a family gathering, older relatives share traditional sayings and superstitions (pamahiin) you don't fully agree with.",
        choices: [
          { label: "Listen respectfully with po and opo, valuing the care behind their words.", pillar: "heritage", trait: "Paggalang" },
          { label: "Share a warm laugh and ask for the story behind the tradition.", pillar: "resilience", trait: "Cheerfulness" },
          { label: "Bridge the conversation gently so both elders and younger cousins feel heard.", pillar: "community", trait: "Kapwa" }
        ]
      },
      {
        id: "s3",
        title: "Scenario 3 · Representing Your Roots",
        prompt: "You're collaborating with a diverse team on a project that suddenly runs into a setback. How do you show up?",
        choices: [
          { label: "Make sure every teammate feels welcomed, included, and backed up.", pillar: "community", trait: "Hospitality" },
          { label: "Draw inspiration from stories, proverbs, or values you grew up with.", pillar: "heritage", trait: "Cultural Pride" },
          { label: "Stay adaptable, calm, and resourceful until the team finds a way through.", pillar: "resilience", trait: "Diskarte" }
        ]
      }
    ],
    filipinoGrowthHabits: [
      { id: "manana", label: "Mañana Habit", pledge: "Replace 'mamaya na' with a 5-minute first step today." },
      { id: "ningas", label: "Ningas Kugon", pledge: "Trade short bursts of hype for small, steady follow-through." },
      { id: "filipino-time", label: "Filipino Time", pledge: "Honor others' time by preparing and arriving early." },
      { id: "colonial", label: "Colonial Mentality", pledge: "Take pride in local craft, language, stories, and Filipino talent." },
      { id: "crab", label: "Crab Mentality", pledge: "Celebrate others' wins genuinely and lift peers as you climb." }
    ],
    filipinoArchetypes: {
      community: {
        title: "The Bayanihan Builder",
        subtitle: "Kapwa-Driven Connector",
        summary: "Your Filipino identity shines brightest in how you bring people together. You instinctively look out for the group, welcome others with warmth, and believe no one should carry a heavy load alone.",
        proverbTl: "“Ang sakit ng kalingkingan, damdam ng buong katawan.”",
        proverbEn: "The pain of the little finger is felt by the whole body."
      },
      heritage: {
        title: "The Hearth Keeper",
        subtitle: "Rooted in Pamilya & Paggalang",
        summary: "Your character is anchored in deep respect, gratitude, and loyalty to the people who shaped you. You carry family traditions with care and honor the elders and stories that came before you.",
        proverbTl: "“Ang hindi marunong lumingon sa pinanggalingan ay hindi makararating sa paroroonan.”",
        proverbEn: "One who does not look back at where they came from will never reach their destination."
      },
      resilience: {
        title: "The Steadfast Optimist",
        subtitle: "Guided by Diskarte & Joy",
        summary: "You embody Filipino grit and warmth under pressure. Even when plans shift or storms arrive, you stay resourceful, lift spirits with humor, and step forward with quiet courage.",
        proverbTl: "“Kung may tiyaga, may nilaga.”",
        proverbEn: "With patience and perseverance, you will reap the reward."
      },
      balanced: {
        title: "The Balanced Kababayan",
        subtitle: "Bridge of Heritage, Heart & Grit",
        summary: "You weave community spirit, respect for roots, and everyday resilience into a well-rounded Filipino identity. You know when to honor tradition, when to rally others, and when to adapt with courage.",
        proverbTl: "“Matibay ang walis, palibhasa'y magkabigkis.”",
        proverbEn: "A broom is sturdy because its strands are tightly bound together."
      }
    },

    /* Section 4 — The Workshop (Meaning of Life — 4 Lantern Pillars) */
    meaningPillars: [
      {
        id: "purpose",
        num: "01",
        title: "Purpose",
        prompt: "What goal or work gives your days direction?",
        placeholder: "e.g., Becoming a nurse who listens with patience",
        sparks: ["Finishing my degree", "Helping my family", "Creating art or tech", "Serving my community"]
      },
      {
        id: "love",
        num: "02",
        title: "Love",
        prompt: "Who or what do you love enough to keep going for?",
        placeholder: "e.g., My family, close friends, and future self",
        sparks: ["My family", "Friends who stay", "People I want to help", "Learning to love myself"]
      },
      {
        id: "courage",
        num: "03",
        title: "Courage",
        prompt: "What is one fear or hard step you are choosing to face?",
        placeholder: "e.g., Speaking up even when my voice shakes",
        sparks: ["Fear of failing", "Speaking up more", "Starting over", "Asking for help"]
      },
      {
        id: "challenges",
        num: "04",
        title: "Overcoming Challenges",
        prompt: "How will you respond when things get tough?",
        placeholder: "e.g., Take one honest step at a time",
        sparks: ["Rest, then try again", "Learn from setbacks", "Focus on what I control", "Stay kind under pressure"]
      }
    ],

    /* Section 5 — The Castle Keep (Personal Development Quick Chips) */
    strengthChips: [
      "Good listener",
      "Fast learner",
      "Creative thinker",
      "Dependable teammate",
      "Patient under pressure",
      "Empathetic"
    ],
    improvementChips: [
      "Time management",
      "Beating procrastination",
      "Public speaking",
      "Setting boundaries",
      "Consistent sleep & study habits",
      "Self-confidence"
    ]
  };

  /* ------------------------------------------------------------------------
     SAFE LOCALSTORAGE HELPERS
     ------------------------------------------------------------------------ */
  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* Storage unavailable */
    }
  }

  function removeStore(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      /* Storage unavailable */
    }
  }

  /* ------------------------------------------------------------------------
     TOWN PASSPORT (Cross-Page Quest Progress)
     ------------------------------------------------------------------------ */
  var PASSPORT_KEY = "levelUpYourSelf.passport";
  var QUEST_SECTIONS = [
    { key: "material", href: "material-self.html", cardClass: "section-card--material" },
    { key: "spiritual", href: "spiritual-self.html", cardClass: "section-card--spiritual" },
    { key: "filipino", href: "filipino-identity.html", cardClass: "section-card--filipino" },
    { key: "meaning", href: "meaning-of-life.html", cardClass: "section-card--meaning" },
    { key: "personal", href: "personal-development.html", cardClass: "section-card--castle" }
  ];

  var TownPassport = {
    getState: function () {
      return readStore(PASSPORT_KEY, {});
    },
    setComplete: function (sectionKey, isDone) {
      var state = this.getState();
      if (isDone) {
        state[sectionKey] = true;
      } else {
        delete state[sectionKey];
      }
      writeStore(PASSPORT_KEY, state);
      this.render();
    },
    resetAll: function () {
      removeStore(PASSPORT_KEY);
      this.render();
    },
    render: function () {
      var state = this.getState();
      var doneCount = QUEST_SECTIONS.filter(function (s) {
        return Boolean(state[s.key]);
      }).length;

      // Update homepage passport bar & section card badges
      var countEl = document.getElementById("passport-count");
      var fillEl = document.getElementById("passport-fill");
      if (countEl) {
        countEl.textContent = doneCount + " / 5 Quests Completed" + (doneCount === 5 ? " ★ TOWN MASTER!" : "");
      }
      if (fillEl) {
        fillEl.style.width = (doneCount / 5) * 100 + "%";
      }

      QUEST_SECTIONS.forEach(function (sec) {
        var isDone = Boolean(state[sec.key]);

        // Homepage section card stamp
        var card = document.querySelector("." + sec.cardClass);
        if (card) {
          card.classList.toggle("is-quest-complete", isDone);
          var existingStamp = card.querySelector(".passport-stamp");
          if (isDone && !existingStamp) {
            var meta = card.querySelector(".section-card__meta");
            if (meta) {
              var stamp = document.createElement("span");
              stamp.className = "passport-stamp";
              stamp.textContent = "★ Cleared";
              meta.appendChild(stamp);
            }
          } else if (!isDone && existingStamp) {
            existingStamp.remove();
          }
        }

        // Inner page journey step dots
        var dot = document.querySelector('.journey-steps__dot[href="' + sec.href + '"]');
        if (dot) {
          dot.classList.toggle("is-quest-stamped", isDone);
          if (isDone) {
            dot.setAttribute("title", "Quest completed!");
          } else {
            dot.removeAttribute("title");
          }
        }
      });
    }
  };

  function initPassportUI() {
    TownPassport.render();
    var resetBtn = document.getElementById("passport-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        TownPassport.resetAll();
      });
    }
  }

  /* ------------------------------------------------------------------------
     1. OBSERVATORY — PACK YOUR ADVENTURER'S INVENTORY (Material Self)
     ------------------------------------------------------------------------ */
  function initMaterialActivity() {
    var root = document.getElementById("material-activity");
    if (!root) return;

    var STORAGE_KEY = "levelUpYourSelf.materialPack";
    var GENDER_KEY = "levelUpYourSelf.materialGender";
    var MAX_SLOTS = 5;

    var genderToggleEl = document.getElementById("material-gender-toggle");
    var avatarStageEl = document.getElementById("material-avatar-stage");
    var avatarCanvas = document.getElementById("material-avatar-canvas");
    var avatarDownloadBtn = document.getElementById("material-avatar-download");
    var avatarGenderBadgeEl = document.getElementById("material-avatar-gender-badge");
    var avatarStatusEl = document.getElementById("material-avatar-status");
    var avatarEquippedEl = document.getElementById("material-avatar-equipped");
    var avatarNoteEl = document.getElementById("material-avatar-note");

    var shelfEl = document.getElementById("material-item-shelf");
    var backpackEl = document.getElementById("material-backpack");
    var slotCountEl = document.getElementById("material-slot-count");
    var meterBarEl = document.getElementById("material-meter-bar");
    var meterLegendEl = document.getElementById("material-meter-legend");
    var meterInsightEl = document.getElementById("material-meter-insight");
    var customForm = document.getElementById("material-custom-form");
    var customInput = document.getElementById("material-custom-name");
    var customFeedback = document.getElementById("material-custom-feedback");
    var resetBtn = document.getElementById("material-reset");
    var badgeEl = document.querySelector('[data-quest-badge="material"]');

    var presetLookup = {};
    ACTIVITY_CONTENT.materialItems.forEach(function (item) {
      presetLookup[item.id] = item;
    });

    var packed = readStore(STORAGE_KEY, []);
    if (!Array.isArray(packed)) packed = [];

    var selectedGender = readStore(GENDER_KEY, "boy");
    if (selectedGender !== "boy" && selectedGender !== "girl") {
      selectedGender = "boy";
    }

    var lastAvatarKey = "";

    function save() {
      writeStore(STORAGE_KEY, packed);
    }

    function saveGender() {
      writeStore(GENDER_KEY, selectedGender);
    }

    function isPredefinedItem(item) {
      return Boolean(item && typeof item.id === "string" && Object.prototype.hasOwnProperty.call(presetLookup, item.id));
    }

    function getEquippedPresets() {
      var seen = {};
      var list = [];
      packed.forEach(function (item) {
        if (isPredefinedItem(item) && !seen[item.id]) {
          seen[item.id] = true;
          list.push(presetLookup[item.id]);
        }
      });
      return list;
    }

    function getCustomItemCount() {
      return packed.filter(function (item) {
        return !isPredefinedItem(item);
      }).length;
    }

    /* ----------------------------------------------------------------------
       PROCEDURAL 48x48 PIXEL-ART AVATAR GENERATOR (Zero external assets)
       ---------------------------------------------------------------------- */
    function drawProceduralAvatar(canvas, gender, presetIds) {
      if (!canvas) return;
      var ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;

      var S = 4; /* 48x48 logical pixel grid scaled 4x to 192x192 */
      function px(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * S, y * S, w * S, h * S);
      }

      var equipped = {};
      presetIds.forEach(function (id) {
        equipped[id] = true;
      });

      /* 1. Outer ink border & warm parchment portrait background */
      px(0, 0, 48, 48, "#14131c");
      px(2, 2, 44, 44, "#f4ebd0");
      px(2, 2, 44, 1, "#e8dcba");
      px(2, 45, 44, 1, "#e8dcba");

      /* 2. Back hair layer */
      if (gender === "girl") {
        /* Space buns + dark flowing back hair */
        px(9, 7, 7, 7, "#201d28");
        px(10, 6, 5, 1, "#201d28");
        px(11, 8, 2, 2, "#3d374a");
        px(32, 7, 7, 7, "#201d28");
        px(33, 6, 5, 1, "#201d28");
        px(34, 8, 2, 2, "#3d374a");

        px(13, 9, 22, 10, "#201d28");
        px(12, 12, 24, 18, "#201d28");
        px(11, 18, 26, 12, "#181520");
        px(16, 10, 6, 2, "#3d374a");
        px(27, 11, 5, 1, "#3d374a");
      } else {
        /* Tousled warm-brown boy hair */
        px(14, 8, 20, 6, "#6b472b");
        px(12, 10, 24, 11, "#6b472b");
        px(13, 18, 22, 6, "#52341e");
        px(16, 9, 6, 2, "#8f633e");
        px(25, 10, 5, 2, "#8f633e");
        px(18, 7, 11, 2, "#6b472b");
      }

      /* 3. Torso / Clothing layer (base outfit OR Favorite Jacket) */
      if (equipped.hoodie) {
        /* Favorite Jacket: warm tan adventurer jacket over crisp cream tee */
        px(10, 34, 28, 12, "#a87948");
        px(12, 32, 24, 4, "#b88754");
        px(9, 37, 30, 9, "#96683a");
        /* Shoulder highlights */
        px(12, 32, 6, 2, "#cf9f6b");
        px(30, 32, 6, 2, "#cf9f6b");
        /* Inner cream shirt V-neck */
        px(20, 32, 8, 14, "#eee8da");
        px(21, 32, 6, 2, "#d9d0be");
        /* Jacket lapels & collar */
        px(18, 31, 3, 15, "#82572e");
        px(27, 31, 3, 15, "#82572e");
        px(17, 31, 2, 5, "#cf9f6b");
        px(29, 31, 2, 5, "#cf9f6b");
        /* Chest pockets & seam details */
        px(13, 38, 4, 4, "#82572e");
        px(14, 39, 2, 2, "#b88754");
        px(31, 38, 4, 4, "#82572e");
        px(32, 39, 2, 2, "#b88754");
      } else if (gender === "girl") {
        /* Cozy striped teal sweater */
        px(10, 34, 28, 12, "#3a848c");
        px(12, 32, 24, 4, "#3a848c");
        px(9, 37, 30, 9, "#2d6b73");
        px(12, 35, 24, 2, "#56a4ad");
        px(10, 39, 28, 2, "#56a4ad");
        px(10, 43, 28, 2, "#56a4ad");
        /* Collar trim */
        px(19, 31, 10, 3, "#24555c");
        px(20, 32, 8, 1, "#56a4ad");
      } else {
        /* Cozy slate-navy crew tee with cream collar */
        px(10, 34, 28, 12, "#3a4d66");
        px(12, 32, 24, 4, "#465c78");
        px(9, 37, 30, 9, "#2d3c52");
        px(19, 31, 10, 3, "#232f42");
        px(20, 32, 8, 2, "#e8e2d5");
        px(21, 33, 6, 1, "#3a4d66");
      }

      /* 4. Neck, Head, Ears & Expressive Face */
      px(21, 28, 6, 5, "#e0a279");
      px(21, 28, 6, 2, "#c27e56");

      /* Ears */
      px(13, 20, 2, 4, "#e0a279");
      px(33, 20, 2, 4, "#e0a279");
      px(14, 21, 1, 2, "#f3c098");
      px(33, 21, 1, 2, "#f3c098");

      /* Face oval */
      px(15, 14, 18, 14, "#f3c098");
      px(16, 28, 16, 1, "#e0a279");
      px(18, 29, 12, 1, "#d49068");
      /* Subtle cheek/chin contour */
      px(15, 25, 1, 3, "#e0a279");
      px(32, 25, 1, 3, "#e0a279");

      /* Front hair & bangs */
      if (gender === "girl") {
        px(14, 12, 20, 4, "#201d28");
        px(15, 15, 4, 2, "#201d28");
        px(29, 15, 4, 2, "#201d28");
        px(14, 16, 2, 10, "#201d28");
        px(32, 16, 2, 10, "#201d28");
        px(18, 13, 4, 1, "#3d374a");
        /* Silver stud earrings */
        px(14, 24, 1, 2, "#d8dee9");
        px(33, 24, 1, 2, "#d8dee9");
      } else {
        px(14, 12, 20, 4, "#6b472b");
        px(15, 15, 6, 2, "#6b472b");
        px(24, 15, 9, 2, "#6b472b");
        px(27, 16, 4, 2, "#52341e");
        px(17, 13, 5, 1, "#8f633e");
      }

      /* Eyebrows */
      var browColor = gender === "girl" ? "#201d28" : "#4a2f1c";
      px(17, 18, 4, 1, browColor);
      px(27, 18, 4, 1, browColor);

      /* Eyes with crisp white sparkle */
      px(18, 20, 3, 3, "#1d1a24");
      px(27, 20, 3, 3, "#1d1a24");
      px(18, 20, 1, 1, "#ffffff");
      px(27, 20, 1, 1, "#ffffff");
      if (gender === "girl") {
        /* Subtle eyelashes */
        px(17, 20, 1, 1, "#1d1a24");
        px(30, 20, 1, 1, "#1d1a24");
      }

      /* Nose & warm cheeks */
      px(23, 23, 2, 1, "#d99872");
      px(16, 23, 2, 1, "#ebb09c");
      px(30, 23, 2, 1, "#ebb09c");

      /* Smile */
      var mouthColor = gender === "girl" ? "#c7685c" : "#b56950";
      px(21, 26, 6, 1, mouthColor);
      px(20, 25, 1, 1, "#e0a279");
      px(27, 25, 1, 1, "#e0a279");

      /* 5. WEARABLE & EQUIPPED ITEMS (Each in a dedicated non-overlapping zone) */

      /* 5a. Headphones (headband + earcups + floating pixel music note) */
      if (equipped.headphones) {
        /* Headband arch */
        px(14, 6, 20, 2, "#e8ecf2");
        px(16, 5, 16, 1, "#ffffff");
        px(13, 7, 2, 4, "#c5ccd6");
        px(33, 7, 2, 4, "#c5ccd6");
        px(12, 10, 2, 9, "#c5ccd6");
        px(34, 10, 2, 9, "#c5ccd6");
        /* Left & right over-ear cups */
        px(11, 18, 4, 7, "#2e313d");
        px(11, 19, 3, 5, "#eef1f6");
        px(12, 20, 1, 3, "#5fa8d3");
        px(33, 18, 4, 7, "#2e313d");
        px(34, 19, 3, 5, "#eef1f6");
        px(35, 20, 1, 3, "#5fa8d3");
        /* Floating music note in upper-left space */
        px(6, 12, 3, 1, "#2b2938");
        px(6, 12, 1, 5, "#2b2938");
        px(5, 16, 2, 2, "#2b2938");
        px(8, 13, 1, 1, "#2b2938");
      }

      /* 5b. Lucky Charm (evil-eye pendant necklace at center chest) */
      if (equipped.charm) {
        /* Chain cord */
        px(20, 31, 1, 2, "#d4a83b");
        px(27, 31, 1, 2, "#d4a83b");
        px(21, 32, 1, 2, "#d4a83b");
        px(26, 32, 1, 2, "#d4a83b");
        px(22, 33, 4, 1, "#f0c850");
        /* Evil-eye nazar pendant */
        px(22, 34, 4, 4, "#1a5fd0");
        px(21, 35, 6, 2, "#1a5fd0");
        px(22, 35, 4, 2, "#ffffff");
        px(23, 35, 2, 2, "#59b5ff");
        px(23, 35, 1, 1, "#14131c");
        px(24, 36, 1, 1, "#14131c");
      }

      /* 5c. Everyday Shoes (iconic purple-and-white sneaker slung upper-right) */
      if (equipped.shoes) {
        /* Tied white laces dangling from top */
        px(40, 10, 1, 4, "#f4f4f8");
        px(39, 10, 3, 1, "#d5dae3");
        /* Sneaker silhouette */
        px(37, 14, 7, 5, "#7452b5");
        px(36, 16, 9, 3, "#8b68cc");
        px(37, 15, 2, 2, "#a788e6");
        /* White laces & tongue */
        px(39, 14, 2, 2, "#ffffff");
        px(40, 16, 2, 1, "#ffffff");
        /* Crisp white rubber sole & toe cap */
        px(36, 19, 9, 2, "#f4f4f8");
        px(36, 20, 9, 1, "#c8ced9");
        px(43, 17, 2, 2, "#ffffff");
        /* Dark pixel outline accents */
        px(36, 21, 9, 1, "#2a2438");
      }

      /* 5d. Family Photo (warm wooden frame held mid-left) */
      if (equipped.photo) {
        /* Wooden frame */
        px(4, 24, 10, 9, "#7a4924");
        px(5, 25, 8, 7, "#b57a44");
        /* Photo sky & grass */
        px(6, 26, 6, 5, "#9ad1f5");
        px(6, 29, 6, 2, "#6ab372");
        /* Tiny pixel family silhouettes */
        px(7, 27, 1, 1, "#f3c098");
        px(7, 28, 1, 2, "#d95b5b");
        px(9, 27, 1, 1, "#f3c098");
        px(9, 28, 1, 2, "#3f6eb8");
        px(11, 28, 1, 1, "#f3c098");
        px(11, 29, 1, 1, "#e7c34c");
        /* Little hand holding bottom edge */
        px(7, 32, 4, 2, "#f3c098");
        px(7, 33, 4, 1, "#d99872");
      }

      /* 5e. Smartphone (glowing blue screen held mid-right) */
      if (equipped.phone) {
        /* Phone body & bezel */
        px(37, 25, 6, 10, "#1d2030");
        /* Glowing screen */
        px(38, 26, 4, 8, "#5d7bf7");
        px(38, 26, 4, 2, "#8ea6ff");
        px(39, 29, 2, 1, "#ffffff");
        px(39, 31, 2, 1, "#c7d4ff");
        /* Hand gripping phone */
        px(36, 31, 2, 3, "#f3c098");
        px(42, 30, 2, 3, "#f3c098");
        px(38, 34, 4, 2, "#e0a279");
      }

      /* 5f. Personal Journal (purple leather journal + gold clasp lower-left) */
      if (equipped.journal) {
        /* Cover & spine */
        px(4, 36, 11, 10, "#4f3278");
        px(5, 37, 9, 8, "#6f4ca3");
        px(5, 37, 2, 8, "#3e2461");
        /* Cream page edge */
        px(14, 37, 1, 8, "#f5ecd8");
        /* Gold bookmark clasp */
        px(11, 40, 3, 2, "#f0c44d");
        px(12, 40, 1, 2, "#fff0a6");
        /* Tiny pen tucked diagonally */
        px(7, 35, 1, 3, "#e7c34c");
        px(8, 36, 1, 2, "#2b2938");
      }

      /* 5g. Wristwatch (visible wrist with sleek silver & blue dial lower-center-left) */
      if (equipped.watch) {
        /* Forearm & hand */
        px(16, 40, 6, 6, "#f3c098");
        px(16, 40, 6, 1, "#e0a279");
        /* Watch strap */
        px(17, 39, 4, 6, "#252c40");
        /* Silver bezel & bright dial */
        px(16, 40, 6, 4, "#d5dce6");
        px(17, 41, 4, 2, "#5fa8d3");
        px(18, 41, 2, 2, "#ffffff");
        px(19, 41, 1, 1, "#14131c");
      }

      /* 5h. Favorite Book (green & magenta hardcover with pages lower-right) */
      if (equipped.book) {
        /* Book cover */
        px(30, 38, 13, 8, "#2e7850");
        px(31, 39, 11, 6, "#4ca66b");
        /* Magenta accent stripe */
        px(39, 39, 3, 6, "#c94c7a");
        px(40, 40, 1, 4, "#e6739c");
        /* Open cream top pages */
        px(31, 37, 11, 2, "#faf3df");
        px(32, 37, 9, 1, "#dfd3b4");
        /* Gold bookmark ribbon */
        px(35, 37, 2, 4, "#f0c44d");
        /* Tiny cover emblem */
        px(33, 41, 3, 2, "#c8e89e");
      }
    }

    function triggerAvatarPop() {
      if (!avatarStageEl) return;
      avatarStageEl.classList.remove("is-updating");
      void avatarStageEl.offsetWidth;
      avatarStageEl.classList.add("is-updating");
    }

    function renderGenderToggle() {
      if (!genderToggleEl) return;
      var buttons = genderToggleEl.querySelectorAll(".gender-btn");
      buttons.forEach(function (btn) {
        var isSel = btn.getAttribute("data-gender") === selectedGender;
        btn.classList.toggle("is-selected", isSel);
        btn.setAttribute("aria-pressed", String(isSel));
      });
    }

    function renderAvatar() {
      if (!avatarStageEl || !avatarCanvas) return;

      var genderLabel = selectedGender === "girl" ? "Girl" : "Boy";
      if (avatarGenderBadgeEl) {
        avatarGenderBadgeEl.textContent = genderLabel;
      }

      var presets = getEquippedPresets();
      var presetIds = presets.map(function (p) { return p.id; });
      var customCount = getCustomItemCount();

      drawProceduralAvatar(avatarCanvas, selectedGender, presetIds);

      var avatarKey = selectedGender + ":" + presetIds.slice().sort().join(",");
      if (avatarKey !== lastAvatarKey) {
        lastAvatarKey = avatarKey;
        triggerAvatarPop();
      }

      var ariaDesc = presets.length
        ? genderLabel + " pixel avatar equipped with " + presets.map(function (p) { return p.name; }).join(", ")
        : "Base " + genderLabel + " pixel avatar";
      avatarCanvas.setAttribute("aria-label", ariaDesc);

      if (avatarStatusEl) {
        if (presets.length === 0) {
          avatarStatusEl.textContent = "Base " + genderLabel + " avatar ready. Select predefined items on the left to watch your character update live.";
        } else {
          avatarStatusEl.textContent =
            genderLabel + " avatar equipped with " + presets.length + " predefined " + (presets.length === 1 ? "item" : "items") + ".";
        }
      }

      if (avatarEquippedEl) {
        avatarEquippedEl.replaceChildren();
        presets.forEach(function (preset) {
          var pill = document.createElement("span");
          pill.className = "avatar-equipped-pill";
          pill.textContent = preset.icon + " " + preset.name;
          avatarEquippedEl.appendChild(pill);
        });
      }

      if (avatarNoteEl) {
        if (customCount > 0) {
          avatarNoteEl.hidden = false;
          avatarNoteEl.textContent =
            customCount + " custom " + (customCount === 1 ? "possession is" : "possessions are") + " saved in your backpack as text only.";
        } else {
          avatarNoteEl.hidden = true;
          avatarNoteEl.textContent = "";
        }
      }
    }

    if (genderToggleEl) {
      genderToggleEl.addEventListener("click", function (e) {
        var btn = e.target.closest(".gender-btn");
        if (!btn) return;
        var nextGender = btn.getAttribute("data-gender");
        if (nextGender !== "boy" && nextGender !== "girl") return;
        if (nextGender === selectedGender) return;
        selectedGender = nextGender;
        saveGender();
        renderGenderToggle();
        renderAvatar();
      });
    }

    if (avatarDownloadBtn && avatarCanvas) {
      avatarDownloadBtn.addEventListener("click", function () {
        try {
          var link = document.createElement("a");
          link.download = "pixel-avatar-" + selectedGender + ".png";
          link.href = avatarCanvas.toDataURL("image/png");
          link.click();
        } catch (err) {
          /* Ignore download error if blocked */
        }
      });
    }

    function isEquipped(id) {
      return packed.some(function (item) {
        return item.id === id;
      });
    }

    function togglePreset(preset) {
      var idx = packed.findIndex(function (i) {
        return i.id === preset.id;
      });
      if (idx !== -1) {
        packed.splice(idx, 1);
      } else {
        if (packed.length >= MAX_SLOTS) {
          setCustomMsg("Backpack is full (5 / 5). Remove an item first to equip another.", "error");
          return;
        }
        packed.push({
          id: preset.id,
          icon: preset.icon,
          name: preset.name,
          category: preset.defaultCat,
          note: ""
        });
      }
      setCustomMsg("", "");
      save();
      render();
    }

    function setCustomMsg(text, type) {
      if (!customFeedback) return;
      customFeedback.textContent = text;
      customFeedback.classList.remove("feedback--error", "feedback--success");
      if (type) customFeedback.classList.add("feedback--" + type);
    }

    customForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = customInput.value.trim();
      if (!name) {
        setCustomMsg("Type the name of a meaningful possession first.", "error");
        customInput.focus();
        return;
      }
      if (packed.length >= MAX_SLOTS) {
        setCustomMsg("Your backpack is full (5 / 5). Remove one item to add yours.", "error");
        return;
      }
      packed.push({
        id: "custom-" + Date.now(),
        icon: "✨",
        name: name,
        category: "memory",
        note: ""
      });
      customInput.value = "";
      setCustomMsg("Added to your backpack!", "success");
      save();
      render();
    });

    resetBtn.addEventListener("click", function () {
      packed = [];
      removeStore(STORAGE_KEY);
      setCustomMsg("", "");
      TownPassport.setComplete("material", false);
      render();
    });

    function renderShelf() {
      shelfEl.replaceChildren();
      ACTIVITY_CONTENT.materialItems.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "item-tile" + (isEquipped(item.id) ? " is-equipped" : "");
        btn.setAttribute("aria-pressed", String(isEquipped(item.id)));

        var icon = document.createElement("span");
        icon.className = "item-tile__icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = item.icon;

        var label = document.createElement("span");
        label.className = "item-tile__name";
        label.textContent = item.name;

        btn.appendChild(icon);
        btn.appendChild(label);
        btn.addEventListener("click", function () {
          togglePreset(item);
        });
        shelfEl.appendChild(btn);
      });
    }

    function renderBackpack() {
      backpackEl.replaceChildren();
      slotCountEl.textContent = packed.length + " / " + MAX_SLOTS + " slots";

      if (packed.length === 0) {
        var empty = document.createElement("p");
        empty.className = "backpack-empty";
        empty.textContent = "Your backpack is empty. Pick items on the left or add your own meaningful possession.";
        backpackEl.appendChild(empty);
        return;
      }

      packed.forEach(function (item, index) {
        var slot = document.createElement("div");
        slot.className = "backpack-slot";

        var top = document.createElement("div");
        top.className = "backpack-slot__top";

        var title = document.createElement("strong");
        title.className = "backpack-slot__title";
        title.textContent = item.icon + " " + item.name;

        var removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "slot-remove";
        removeBtn.setAttribute("aria-label", "Remove " + item.name);
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
          packed.splice(index, 1);
          save();
          render();
        });

        top.appendChild(title);
        top.appendChild(removeBtn);

        var cats = document.createElement("div");
        cats.className = "slot-cats";
        cats.setAttribute("role", "group");
        cats.setAttribute("aria-label", "Category for " + item.name);

        ACTIVITY_CONTENT.materialCategories.forEach(function (cat) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "cat-chip" + (item.category === cat.id ? " is-active" : "");
          chip.setAttribute("aria-pressed", String(item.category === cat.id));
          chip.textContent = cat.label;
          chip.addEventListener("click", function () {
            item.category = cat.id;
            save();
            renderMeter();
            renderBackpack();
          });
          cats.appendChild(chip);
        });

        var noteInput = document.createElement("input");
        noteInput.type = "text";
        noteInput.className = "slot-note";
        noteInput.maxLength = 90;
        noteInput.value = item.note || "";
        noteInput.placeholder = "Item lore: why does this matter to you? (optional)";
        noteInput.setAttribute("aria-label", "Why " + item.name + " matters to you");
        noteInput.addEventListener("input", function () {
          item.note = noteInput.value;
          save();
        });

        slot.appendChild(top);
        slot.appendChild(cats);
        slot.appendChild(noteInput);
        backpackEl.appendChild(slot);
      });
    }

    function renderMeter() {
      meterBarEl.replaceChildren();
      meterLegendEl.replaceChildren();

      var counts = { need: 0, memory: 0, identity: 0 };
      packed.forEach(function (item) {
        if (counts[item.category] !== undefined) counts[item.category]++;
      });

      var total = packed.length;
      ACTIVITY_CONTENT.materialCategories.forEach(function (cat) {
        var count = counts[cat.id];
        var pct = total ? Math.round((count / total) * 100) : 0;

        if (count > 0) {
          var seg = document.createElement("span");
          seg.className = "meter-bar__seg";
          seg.style.width = pct + "%";
          seg.style.backgroundColor = cat.color;
          meterBarEl.appendChild(seg);
        }

        var li = document.createElement("li");
        var dot = document.createElement("span");
        dot.className = "meter-dot";
        dot.style.backgroundColor = cat.color;
        var text = document.createElement("span");
        text.textContent = cat.label + ": " + count + (total ? " (" + pct + "%)" : "");
        li.appendChild(dot);
        li.appendChild(text);
        meterLegendEl.appendChild(li);
      });

      var isComplete = total >= 3;
      if (badgeEl) {
        badgeEl.textContent = isComplete ? "★ Quest Complete (" + total + "/5 packed)" : "Quest: Pack 3+ items (" + total + "/3)";
        badgeEl.classList.toggle("is-complete", isComplete);
      }
      TownPassport.setComplete("material", isComplete);

      if (total < 3) {
        meterInsightEl.textContent = "Equip at least 3 items to unlock your Material Self reflection insight.";
      } else if (counts.memory >= counts.need && counts.memory >= counts.identity) {
        meterInsightEl.textContent = "Your backpack leans Sentimental — your possessions act like anchors for relationships and memories.";
      } else if (counts.identity >= counts.need && counts.identity >= counts.memory) {
        meterInsightEl.textContent = "Your backpack leans Self-Expressive — you use everyday objects to show your style, interests, and voice.";
      } else {
        meterInsightEl.textContent = "Your backpack leans Practical — you value tools that support your daily goals and independence.";
      }
    }

    function render() {
      renderGenderToggle();
      renderAvatar();
      renderShelf();
      renderBackpack();
      renderMeter();
    }

    render();
  }

  /* ------------------------------------------------------------------------
     2. CHAPEL — THE MORAL COMPASS (Spiritual Self)
     ------------------------------------------------------------------------ */
  function initSpiritualActivity() {
    var root = document.getElementById("spiritual-activity");
    if (!root) return;

    var STORAGE_KEY = "levelUpYourSelf.spiritualCompass";
    var dilemmas = ACTIVITY_CONTENT.spiritualDilemmas;
    var values = ACTIVITY_CONTENT.spiritualValues;

    var stepsEl = document.getElementById("spiritual-steps");
    var dialogueEl = document.getElementById("spiritual-dialogue");
    var candlesEl = document.getElementById("spiritual-candles");
    var summaryEl = document.getElementById("spiritual-summary");
    var resetBtn = document.getElementById("spiritual-reset");
    var badgeEl = document.querySelector('[data-quest-badge="spiritual"]');

    var state = readStore(STORAGE_KEY, { current: 0, answers: {} });
    if (!state || typeof state !== "object" || !state.answers) {
      state = { current: 0, answers: {} };
    }

    function save() {
      writeStore(STORAGE_KEY, state);
    }

    resetBtn.addEventListener("click", function () {
      state = { current: 0, answers: {} };
      removeStore(STORAGE_KEY);
      TownPassport.setComplete("spiritual", false);
      render();
    });

    function getValueMeta(id) {
      return values.find(function (v) { return v.id === id; }) || { label: id, icon: "✦" };
    }

    function renderSteps() {
      stepsEl.replaceChildren();
      dilemmas.forEach(function (d, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        var answered = Boolean(state.answers[d.id]);
        btn.className =
          "dialogue-step" +
          (idx === state.current ? " is-active" : "") +
          (answered ? " is-answered" : "");
        btn.textContent = (answered ? "★ " : "") + "0" + (idx + 1);
        btn.setAttribute("aria-label", "Go to dilemma " + (idx + 1));
        btn.addEventListener("click", function () {
          state.current = idx;
          save();
          renderDialogue();
          renderSteps();
        });
        stepsEl.appendChild(btn);
      });
    }

    function renderDialogue() {
      dialogueEl.replaceChildren();
      var d = dilemmas[state.current] || dilemmas[0];
      var chosen = state.answers[d.id];

      var speaker = document.createElement("p");
      speaker.className = "dialogue-box__speaker";
      speaker.textContent = d.speaker;

      var prompt = document.createElement("p");
      prompt.className = "dialogue-box__prompt";
      prompt.textContent = d.prompt;

      var choicesWrap = document.createElement("div");
      choicesWrap.className = "dialogue-choices";

      d.choices.forEach(function (ch, idx) {
        var isPicked = chosen && chosen.choiceIndex === idx;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dialogue-choice" + (isPicked ? " is-picked" : "");
        btn.setAttribute("aria-pressed", String(Boolean(isPicked)));

        var text = document.createElement("span");
        text.textContent = ch.label;

        var tag = document.createElement("span");
        tag.className = "dialogue-choice__tag";
        var vm = getValueMeta(ch.value);
        tag.textContent = isPicked ? vm.icon + " " + vm.label : "Choose";

        btn.appendChild(text);
        btn.appendChild(tag);

        btn.addEventListener("click", function () {
          state.answers[d.id] = {
            choiceIndex: idx,
            value: ch.value,
            note: ch.note
          };
          save();
          render();
        });

        choicesWrap.appendChild(btn);
      });

      dialogueEl.appendChild(speaker);
      dialogueEl.appendChild(prompt);
      dialogueEl.appendChild(choicesWrap);

      if (chosen) {
        var reveal = document.createElement("div");
        reveal.className = "dialogue-reveal";
        var vm = getValueMeta(chosen.value);

        var revealTitle = document.createElement("p");
        revealTitle.className = "dialogue-reveal__title";
        revealTitle.textContent = vm.icon + " Value lit up: " + vm.label;

        var revealNote = document.createElement("p");
        revealNote.textContent = chosen.note;

        reveal.appendChild(revealTitle);
        reveal.appendChild(revealNote);

        if (state.current < dilemmas.length - 1) {
          var nextBtn = document.createElement("button");
          nextBtn.type = "button";
          nextBtn.className = "button button--sm";
          nextBtn.textContent = "Next dilemma →";
          nextBtn.addEventListener("click", function () {
            state.current += 1;
            save();
            renderDialogue();
            renderSteps();
          });
          reveal.appendChild(nextBtn);
        }

        dialogueEl.appendChild(reveal);
      }
    }

    function renderCandles() {
      candlesEl.replaceChildren();
      var tally = {};
      values.forEach(function (v) { tally[v.id] = 0; });

      var answeredCount = 0;
      dilemmas.forEach(function (d) {
        var ans = state.answers[d.id];
        if (ans) {
          answeredCount++;
          if (tally[ans.value] !== undefined) tally[ans.value]++;
        }
      });

      values.forEach(function (v) {
        var count = tally[v.id];
        var item = document.createElement("div");
        item.className = "candle-item" + (count > 0 ? " is-lit" : "");

        var top = document.createElement("div");
        top.className = "candle-item__top";
        top.textContent = v.icon + " " + v.label;

        var pips = document.createElement("span");
        pips.className = "candle-item__count";
        pips.textContent = count > 0 ? "★".repeat(count) : "—";

        item.appendChild(top);
        item.appendChild(pips);
        candlesEl.appendChild(item);
      });

      var isDone = answeredCount === dilemmas.length;
      if (badgeEl) {
        badgeEl.textContent = isDone
          ? "★ Quest Complete (4 / 4)"
          : "Quest: " + answeredCount + " / " + dilemmas.length + " dilemmas";
        badgeEl.classList.toggle("is-complete", isDone);
      }
      TownPassport.setComplete("spiritual", isDone);

      if (answeredCount === 0) {
        summaryEl.textContent = "Make a choice in the dialogue box to light your first lantern.";
      } else {
        var topVals = values
          .filter(function (v) { return tally[v.id] > 0; })
          .sort(function (a, b) { return tally[b.id] - tally[a.id]; });
        var lead = topVals[0];
        summaryEl.textContent = isDone
          ? "All 4 dilemmas complete! Your compass leaned most toward " + lead.label + ". Carry this into your reflection below."
          : "So far, you've leaned toward " + lead.label + " (" + answeredCount + " of " + dilemmas.length + " answered).";
      }
    }

    function render() {
      renderSteps();
      renderDialogue();
      renderCandles();
    }

    render();
  }

  /* ------------------------------------------------------------------------
     3. BAHAY KUBO — FILIPINO ROOTS CHARACTER ANALYSIS
     ------------------------------------------------------------------------ */
  function initFilipinoActivity() {
    var root = document.getElementById("filipino-activity");
    var gridEl = document.getElementById("filipino-flip-grid");
    if (!root || !gridEl) return;

    var STORAGE_KEY = "levelUpYourSelf.filipinoRoots";
    var LEGACY_KEY = "levelUpYourSelf.filipinoCards";
    var MAX_GROWTH = 2;

    var scenariosEl = document.getElementById("filipino-scenarios");
    var growthChipsEl = document.getElementById("filipino-growth-chips");
    var ratedCountEl = document.getElementById("filipino-rated-count");
    var scenarioCountEl = document.getElementById("filipino-scenario-count");
    var growthCountEl = document.getElementById("filipino-growth-count");
    var crestEl = document.getElementById("filipino-crest");
    var crestStatusEl = document.getElementById("filipino-crest-status");
    var archetypeTitleEl = document.getElementById("filipino-archetype-title");
    var archetypeSubEl = document.getElementById("filipino-archetype-sub");
    var meterBarEl = document.getElementById("filipino-meter-bar");
    var meterLegendEl = document.getElementById("filipino-meter-legend");
    var analysisTextEl = document.getElementById("filipino-analysis-text");
    var pledgeBoxEl = document.getElementById("filipino-pledge");
    var pledgeListEl = document.getElementById("filipino-pledge-list");
    var proverbBoxEl = document.getElementById("filipino-proverb");
    var proverbTlEl = document.getElementById("filipino-proverb-tl");
    var proverbEnEl = document.getElementById("filipino-proverb-en");
    var copyBtn = document.getElementById("filipino-copy-profile");
    var resetBtn = document.getElementById("filipino-reset");
    var badgeEl = document.querySelector('[data-quest-badge="filipino"]');

    var legacyRatings = readStore(LEGACY_KEY, {});
    var state = readStore(STORAGE_KEY, null);
    if (!state || typeof state !== "object") {
      state = {
        ratings: legacyRatings && typeof legacyRatings === "object" ? legacyRatings : {},
        scenarios: {},
        growth: []
      };
    }
    if (!state.ratings || typeof state.ratings !== "object") state.ratings = {};
    if (!state.scenarios || typeof state.scenarios !== "object") state.scenarios = {};
    if (!Array.isArray(state.growth)) state.growth = [];

    var flipped = {};
    var lastPlainProfile = "";

    var LEVELS = [
      { id: "strong", label: "Strong in my life", shortLabel: "Strong", weight: 3 },
      { id: "sometimes", label: "Sometimes", shortLabel: "Sometimes", weight: 2 },
      { id: "exploring", label: "Still exploring", shortLabel: "Exploring", weight: 1 }
    ];

    function getLevelMeta(id) {
      return LEVELS.find(function (l) { return l.id === id; }) || null;
    }

    function save() {
      writeStore(STORAGE_KEY, state);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = { ratings: {}, scenarios: {}, growth: [] };
        flipped = {};
        removeStore(STORAGE_KEY);
        removeStore(LEGACY_KEY);
        TownPassport.setComplete("filipino", false);
        render();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastPlainProfile) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lastPlainProfile).then(function () {
            copyBtn.textContent = "Copied!";
            window.setTimeout(function () {
              copyBtn.textContent = "Copy profile";
            }, 1600);
          });
        }
      });
    }

    function computeProfile() {
      var scores = { community: 0, heritage: 0, resilience: 0 };
      var strongValues = [];
      var ratedCount = 0;

      ACTIVITY_CONTENT.filipinoCards.forEach(function (card) {
        var r = state.ratings[card.id];
        var meta = getLevelMeta(r);
        if (meta) {
          ratedCount++;
          scores[card.pillar] += meta.weight;
          if (r === "strong") {
            strongValues.push(card.title);
          }
        }
      });

      var scenarioCount = 0;
      var chosenTraits = [];
      ACTIVITY_CONTENT.filipinoScenarios.forEach(function (sc) {
        var idx = state.scenarios[sc.id];
        if (typeof idx === "number" && sc.choices[idx]) {
          scenarioCount++;
          var ch = sc.choices[idx];
          scores[ch.pillar] += 3;
          chosenTraits.push(ch.trait);
        }
      });

      var growthPicked = ACTIVITY_CONTENT.filipinoGrowthHabits.filter(function (h) {
        return state.growth.indexOf(h.id) !== -1;
      });

      var totalScore = scores.community + scores.heritage + scores.resilience;
      var sortedPillars = ACTIVITY_CONTENT.filipinoPillars.slice().sort(function (a, b) {
        return scores[b.id] - scores[a.id];
      });

      var archetypeKey = "balanced";
      if (totalScore > 0) {
        var topScore = scores[sortedPillars[0].id];
        var secondScore = scores[sortedPillars[1].id];
        var lowestScore = scores[sortedPillars[2].id];
        if (topScore - lowestScore <= 2 && topScore > 0) {
          archetypeKey = "balanced";
        } else if (topScore > secondScore) {
          archetypeKey = sortedPillars[0].id;
        } else {
          archetypeKey = "balanced";
        }
      }

      var step1Done = ratedCount >= 3;
      var step2Done = scenarioCount === ACTIVITY_CONTENT.filipinoScenarios.length;
      var step3Done = growthPicked.length >= 1;
      var stepsDone = (step1Done ? 1 : 0) + (step2Done ? 1 : 0) + (step3Done ? 1 : 0);
      var isComplete = step1Done && step2Done && step3Done;

      return {
        scores: scores,
        totalScore: totalScore,
        ratedCount: ratedCount,
        scenarioCount: scenarioCount,
        growthPicked: growthPicked,
        strongValues: strongValues,
        chosenTraits: chosenTraits,
        archetype: ACTIVITY_CONTENT.filipinoArchetypes[archetypeKey],
        stepsDone: stepsDone,
        isComplete: isComplete
      };
    }

    function renderFlipCards() {
      gridEl.replaceChildren();
      ACTIVITY_CONTENT.filipinoCards.forEach(function (card) {
        var isOpen = Boolean(flipped[card.id]);
        var currentRating = state.ratings[card.id] || "";
        var levelMeta = getLevelMeta(currentRating);

        var article = document.createElement("article");
        article.className = "flip-card" + (isOpen ? " is-flipped" : "") + (currentRating ? " is-rated" : "");
        article.setAttribute("role", "listitem");

        var toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "flip-card__toggle";
        toggle.setAttribute("aria-expanded", String(isOpen));

        var tag = document.createElement("span");
        tag.className = "flip-card__tag";
        tag.textContent = levelMeta ? "★ " + card.tag + " · " + levelMeta.shortLabel : card.tag;

        var title = document.createElement("strong");
        title.className = "flip-card__title";
        title.textContent = card.title;

        var hint = document.createElement("span");
        hint.className = "flip-card__hint";
        hint.textContent = isOpen ? "Hide details −" : "Tap to flip +";

        toggle.appendChild(tag);
        toggle.appendChild(title);
        toggle.appendChild(hint);

        toggle.addEventListener("click", function () {
          flipped[card.id] = !flipped[card.id];
          renderFlipCards();
        });

        article.appendChild(toggle);

        if (isOpen) {
          var body = document.createElement("div");
          body.className = "flip-card__body";

          var desc = document.createElement("p");
          desc.textContent = card.desc;

          var rateRow = document.createElement("div");
          rateRow.className = "flip-card__rates";
          rateRow.setAttribute("role", "group");
          rateRow.setAttribute("aria-label", "How strongly do you experience " + card.title);

          LEVELS.forEach(function (lvl) {
            var rBtn = document.createElement("button");
            rBtn.type = "button";
            rBtn.className = "cat-chip" + (currentRating === lvl.id ? " is-active" : "");
            rBtn.setAttribute("aria-pressed", String(currentRating === lvl.id));
            rBtn.textContent = lvl.label;
            rBtn.addEventListener("click", function () {
              state.ratings[card.id] = lvl.id;
              save();
              render();
            });
            rateRow.appendChild(rBtn);
          });

          body.appendChild(desc);
          body.appendChild(rateRow);
          article.appendChild(body);
        }

        gridEl.appendChild(article);
      });
    }

    function renderScenarios() {
      if (!scenariosEl) return;
      scenariosEl.replaceChildren();

      ACTIVITY_CONTENT.filipinoScenarios.forEach(function (sc) {
        var pickedIdx = state.scenarios[sc.id];
        var box = document.createElement("div");
        box.className = "roots-scenario" + (typeof pickedIdx === "number" ? " is-answered" : "");

        var heading = document.createElement("p");
        heading.className = "roots-scenario__title";
        heading.textContent = sc.title;

        var prompt = document.createElement("p");
        prompt.className = "roots-scenario__prompt";
        prompt.textContent = sc.prompt;

        var choicesWrap = document.createElement("div");
        choicesWrap.className = "roots-scenario__choices";

        sc.choices.forEach(function (ch, idx) {
          var isPicked = pickedIdx === idx;
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "dialogue-choice" + (isPicked ? " is-picked" : "");
          btn.setAttribute("aria-pressed", String(isPicked));

          var text = document.createElement("span");
          text.textContent = ch.label;

          var tag = document.createElement("span");
          tag.className = "dialogue-choice__tag";
          tag.textContent = isPicked ? "★ " + ch.trait : "Choose";

          btn.appendChild(text);
          btn.appendChild(tag);

          btn.addEventListener("click", function () {
            state.scenarios[sc.id] = idx;
            save();
            render();
          });

          choicesWrap.appendChild(btn);
        });

        box.appendChild(heading);
        box.appendChild(prompt);
        box.appendChild(choicesWrap);
        scenariosEl.appendChild(box);
      });
    }

    function renderGrowthChips() {
      if (!growthChipsEl) return;
      growthChipsEl.replaceChildren();

      ACTIVITY_CONTENT.filipinoGrowthHabits.forEach(function (habit) {
        var isPicked = state.growth.indexOf(habit.id) !== -1;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "trait-chip" + (isPicked ? " is-selected" : "");
        btn.setAttribute("aria-pressed", String(isPicked));
        btn.textContent = (isPicked ? "✓ " : "+ ") + habit.label;

        btn.addEventListener("click", function () {
          var idx = state.growth.indexOf(habit.id);
          if (idx !== -1) {
            state.growth.splice(idx, 1);
          } else {
            if (state.growth.length >= MAX_GROWTH) {
              state.growth.shift();
            }
            state.growth.push(habit.id);
          }
          save();
          render();
        });

        growthChipsEl.appendChild(btn);
      });
    }

    function renderProfile() {
      var p = computeProfile();

      if (ratedCountEl) {
        ratedCountEl.textContent = p.ratedCount + " / " + ACTIVITY_CONTENT.filipinoCards.length + " rated";
      }
      if (scenarioCountEl) {
        scenarioCountEl.textContent = p.scenarioCount + " / " + ACTIVITY_CONTENT.filipinoScenarios.length + " answered";
      }
      if (growthCountEl) {
        growthCountEl.textContent = p.growthPicked.length + " / " + MAX_GROWTH + " picked";
      }

      // Light up Bahay Kubo crest windows
      ACTIVITY_CONTENT.filipinoPillars.forEach(function (pillar) {
        var pane = root.querySelector('.roots-pillar-pane[data-root-pane="' + pillar.id + '"]');
        if (pane) {
          pane.classList.toggle("is-lit", p.scores[pillar.id] > 0);
        }
      });

      if (crestEl) {
        crestEl.classList.toggle("is-forged", p.isComplete);
      }
      if (crestStatusEl) {
        crestStatusEl.textContent = p.isComplete
          ? "★ ROOTS PROFILE UNLOCKED"
          : p.stepsDone + " / 3 STEPS COMPLETE";
      }

      // Meter bar & legend
      if (meterBarEl && meterLegendEl) {
        meterBarEl.replaceChildren();
        meterLegendEl.replaceChildren();

        ACTIVITY_CONTENT.filipinoPillars.forEach(function (pillar) {
          var score = p.scores[pillar.id];
          var pct = p.totalScore ? Math.round((score / p.totalScore) * 100) : 0;

          if (score > 0) {
            var seg = document.createElement("span");
            seg.className = "meter-bar__seg";
            seg.style.width = pct + "%";
            seg.style.backgroundColor = pillar.color;
            meterBarEl.appendChild(seg);
          }

          var li = document.createElement("li");
          var dot = document.createElement("span");
          dot.className = "meter-dot";
          dot.style.backgroundColor = pillar.color;
          var label = document.createElement("span");
          label.textContent = pillar.label + (p.totalScore ? ": " + pct + "%" : ": —");
          li.appendChild(dot);
          li.appendChild(label);
          meterLegendEl.appendChild(li);
        });
      }

      // Quest badge & Town Passport
      if (badgeEl) {
        if (p.isComplete) {
          badgeEl.textContent = "★ Quest Complete (Roots Profile Unlocked)";
        } else {
          badgeEl.textContent = "Quest: " + p.stepsDone + " / 3 steps complete";
        }
        badgeEl.classList.toggle("is-complete", p.isComplete);
      }
      TownPassport.setComplete("filipino", p.isComplete);

      // Character archetype & narrative output
      if (p.totalScore === 0) {
        if (archetypeTitleEl) archetypeTitleEl.textContent = "Exploring Your Roots…";
        if (archetypeSubEl) archetypeSubEl.textContent = "Rate at least 3 values, answer all 3 scenarios, and pick 1 growth focus to unlock your full character portrait.";
        if (analysisTextEl) analysisTextEl.textContent = "Start flipping value cards or answering the scenarios to watch your character portrait take shape.";
        if (proverbBoxEl) proverbBoxEl.hidden = true;
        if (copyBtn) copyBtn.hidden = true;
        lastPlainProfile = "";
      } else {
        if (archetypeTitleEl) {
          archetypeTitleEl.textContent = p.isComplete
            ? p.archetype.title
            : p.archetype.title + " (In Progress)";
        }
        if (archetypeSubEl) {
          archetypeSubEl.textContent = p.archetype.subtitle;
        }

        var detailParts = [p.archetype.summary];
        if (p.strongValues.length > 0) {
          detailParts.push("Values you carry most strongly: " + p.strongValues.join(", ") + ".");
        }
        if (p.chosenTraits.length > 0) {
          detailParts.push("In everyday situations, you leaned on " + p.chosenTraits.join(", ") + ".");
        }
        if (!p.isComplete) {
          var missing = [];
          if (p.ratedCount < 3) missing.push("rate " + (3 - p.ratedCount) + " more value" + (3 - p.ratedCount === 1 ? "" : "s"));
          if (p.scenarioCount < ACTIVITY_CONTENT.filipinoScenarios.length) {
            var leftSc = ACTIVITY_CONTENT.filipinoScenarios.length - p.scenarioCount;
            missing.push("answer " + leftSc + " more scenario" + (leftSc === 1 ? "" : "s"));
          }
          if (p.growthPicked.length < 1) missing.push("pick 1 habit to outgrow");
          detailParts.push("Next to complete your portrait: " + missing.join(", ") + ".");
        }

        if (analysisTextEl) {
          analysisTextEl.textContent = detailParts.join(" ");
        }

        if (proverbBoxEl && proverbTlEl && proverbEnEl) {
          proverbBoxEl.hidden = !p.isComplete;
          proverbTlEl.textContent = p.archetype.proverbTl;
          proverbEnEl.textContent = p.archetype.proverbEn;
        }

        if (copyBtn) {
          copyBtn.hidden = !p.isComplete;
        }

        if (p.isComplete) {
          var pledgeLines = p.growthPicked.map(function (h) {
            return "- Outgrowing " + h.label + ": " + h.pledge;
          });
          lastPlainProfile =
            "LEVEL UP YOUR SELF — Filipino Roots Character Profile\n" +
            "Archetype: " + p.archetype.title + " (" + p.archetype.subtitle + ")\n" +
            "Analysis: " + p.archetype.summary + "\n" +
            (p.strongValues.length ? "Strongest Values: " + p.strongValues.join(", ") + "\n" : "") +
            "Everyday Traits: " + p.chosenTraits.join(", ") + "\n" +
            "Growth Pledge:\n" + pledgeLines.join("\n") + "\n" +
            "Guiding Salawikain: " + p.archetype.proverbTl + " (" + p.archetype.proverbEn + ")";
        } else {
          lastPlainProfile = "";
        }
      }

      // Growth pledge block (show as soon as user picks at least 1 habit)
      if (pledgeBoxEl && pledgeListEl) {
        pledgeListEl.replaceChildren();
        if (p.growthPicked.length > 0) {
          pledgeBoxEl.hidden = false;
          p.growthPicked.forEach(function (h) {
            var li = document.createElement("li");
            var strong = document.createElement("strong");
            strong.textContent = h.label + ": ";
            li.appendChild(strong);
            li.appendChild(document.createTextNode(h.pledge));
            pledgeListEl.appendChild(li);
          });
        } else {
          pledgeBoxEl.hidden = true;
        }
      }
    }

    function render() {
      renderFlipCards();
      renderScenarios();
      renderGrowthChips();
      renderProfile();
    }

    render();
  }

  /* ------------------------------------------------------------------------
     4. WORKSHOP — FORGE YOUR LANTERN (Meaning of Life)
     ------------------------------------------------------------------------ */
  function initMeaningActivity() {
    var root = document.getElementById("meaning-activity");
    if (!root) return;

    var STORAGE_KEY = "levelUpYourSelf.meaningLantern";
    var stationsEl = document.getElementById("meaning-stations");
    var statusEl = document.getElementById("meaning-lantern-status");
    var mottoEl = document.getElementById("meaning-motto-text");
    var copyBtn = document.getElementById("meaning-copy-motto");
    var resetBtn = document.getElementById("meaning-reset");
    var badgeEl = document.querySelector('[data-quest-badge="meaning"]');
    var visualEl = document.getElementById("meaning-lantern-visual");

    var pillars = ACTIVITY_CONTENT.meaningPillars;
    var values = readStore(STORAGE_KEY, {});

    function save() {
      writeStore(STORAGE_KEY, values);
    }

    resetBtn.addEventListener("click", function () {
      values = {};
      removeStore(STORAGE_KEY);
      TownPassport.setComplete("meaning", false);
      renderStations();
      updateLantern();
    });

    copyBtn.addEventListener("click", function () {
      var text = mottoEl.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied!";
          window.setTimeout(function () {
            copyBtn.textContent = "Copy motto";
          }, 1600);
        });
      }
    });

    function renderStations() {
      stationsEl.replaceChildren();
      pillars.forEach(function (p) {
        var box = document.createElement("div");
        box.className = "workshop-station";

        var head = document.createElement("div");
        head.className = "workshop-station__head";

        var num = document.createElement("span");
        num.className = "workshop-station__num";
        num.textContent = p.num;

        var label = document.createElement("label");
        label.setAttribute("for", "pillar-" + p.id);
        label.textContent = p.title + " — " + p.prompt;

        head.appendChild(num);
        head.appendChild(label);

        var sparks = document.createElement("div");
        sparks.className = "trait-chips";

        var input = document.createElement("input");
        input.type = "text";
        input.id = "pillar-" + p.id;
        input.maxLength = 80;
        input.placeholder = p.placeholder;
        input.value = values[p.id] || "";

        p.sparks.forEach(function (sparkText) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "trait-chip";
          chip.textContent = "+ " + sparkText;
          chip.addEventListener("click", function () {
            input.value = sparkText;
            values[p.id] = sparkText;
            save();
            updateLantern();
          });
          sparks.appendChild(chip);
        });

        input.addEventListener("input", function () {
          values[p.id] = input.value.trim();
          save();
          updateLantern();
        });

        box.appendChild(head);
        box.appendChild(sparks);
        box.appendChild(input);
        stationsEl.appendChild(box);
      });
    }

    function updateLantern() {
      var litCount = 0;
      pillars.forEach(function (p) {
        var isLit = Boolean(values[p.id] && values[p.id].trim());
        if (isLit) litCount++;
        var pane = root.querySelector('.lantern-pane[data-pane="' + p.id + '"]');
        if (pane) {
          pane.classList.toggle("is-lit", isLit);
        }
      });

      var isComplete = litCount === pillars.length;
      if (visualEl) visualEl.classList.toggle("is-forged", isComplete);
      statusEl.textContent = isComplete
        ? "★ LANTERN FORGED (4 / 4)"
        : litCount + " / " + pillars.length + " PILLARS LIT";

      if (badgeEl) {
        badgeEl.textContent = isComplete
          ? "★ Quest Complete (Lantern Forged)"
          : "Quest: " + litCount + " / " + pillars.length + " pillars lit";
        badgeEl.classList.toggle("is-complete", isComplete);
      }
      TownPassport.setComplete("meaning", isComplete);

      if (isComplete) {
        mottoEl.textContent =
          "“I move forward with purpose through " +
          values.purpose +
          ", grounded in love for " +
          values.love +
          ". With courage to face " +
          values.courage +
          ", I will meet challenges by choosing to " +
          values.challenges.toLowerCase() +
          ".”";
        copyBtn.hidden = false;
      } else {
        mottoEl.textContent =
          "Fill in all four Workshop pillars (" +
          (pillars.length - litCount) +
          " left) to forge your personal motto card.";
        copyBtn.hidden = true;
      }
    }

    renderStations();
    updateLantern();
  }

  /* ------------------------------------------------------------------------
     5. CASTLE KEEP — CHARACTER SHEET & MINI-STEPS XP (Personal Development)
     ------------------------------------------------------------------------ */
  function initPersonalUpgrade() {
    var form = document.getElementById("planner-form");
    if (!form) return;

    var STEPS_KEY = "levelUpYourSelf.questSteps";
    var strengthsField = document.getElementById("planner-strengths");
    var improvementsField = document.getElementById("planner-improvements");
    var goalField = document.getElementById("planner-goal");
    var strengthChipsEl = document.getElementById("strength-chips");
    var improvementChipsEl = document.getElementById("improvement-chips");
    var stepInput = document.getElementById("quest-step-input");
    var stepAddBtn = document.getElementById("quest-step-add");
    var stepListEl = document.getElementById("quest-step-list");
    var xpBadgeEl = document.getElementById("quest-xp-badge");
    var xpFillEl = document.getElementById("quest-xp-fill");
    var summaryEl = document.getElementById("planner-summary");
    var clearBtn = document.getElementById("planner-clear");
    var badgeEl = document.querySelector('[data-quest-badge="personal"]');

    var steps = readStore(STEPS_KEY, [
      { text: "Write down my #1 goal for this week", done: false },
      { text: "Spend 15 minutes practicing it today", done: false }
    ]);
    if (!Array.isArray(steps)) steps = [];

    function saveSteps() {
      writeStore(STEPS_KEY, steps);
    }

    function appendChipToTextarea(textarea, text) {
      var lines = textarea.value
        .split(/\r?\n/)
        .map(function (l) { return l.trim(); })
        .filter(Boolean);
      if (lines.indexOf(text) === -1) {
        lines.push(text);
        textarea.value = lines.join("\n");
      }
    }

    function renderTraitChips(container, list, targetField) {
      if (!container) return;
      container.replaceChildren();
      list.forEach(function (trait) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "trait-chip";
        btn.textContent = "+ " + trait;
        btn.addEventListener("click", function () {
          appendChipToTextarea(targetField, trait);
          btn.classList.add("is-used");
        });
        container.appendChild(btn);
      });
    }

    function renderSteps() {
      if (!stepListEl) return;
      stepListEl.replaceChildren();

      var doneCount = steps.filter(function (s) { return s.done; }).length;
      var pct = steps.length ? Math.round((doneCount / steps.length) * 100) : 0;
      var level = 1 + doneCount;

      if (xpBadgeEl) {
        xpBadgeEl.textContent = "LVL " + level + " · " + pct + "% XP";
      }
      if (xpFillEl) {
        xpFillEl.style.width = pct + "%";
      }

      if (steps.length === 0) {
        var empty = document.createElement("li");
        empty.className = "quest-step-empty";
        empty.textContent = "No mini-steps yet. Add 2–3 small steps above to earn XP.";
        stepListEl.appendChild(empty);
        return;
      }

      steps.forEach(function (st, idx) {
        var li = document.createElement("li");
        li.className = "quest-step-item" + (st.done ? " is-done" : "");

        var label = document.createElement("label");
        label.className = "quest-step-label";

        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = Boolean(st.done);
        cb.addEventListener("change", function () {
          st.done = cb.checked;
          saveSteps();
          renderSteps();
          upgradeSummaryCard();
        });

        var span = document.createElement("span");
        span.textContent = st.text;

        label.appendChild(cb);
        label.appendChild(span);

        var del = document.createElement("button");
        del.type = "button";
        del.className = "slot-remove";
        del.setAttribute("aria-label", "Delete step " + st.text);
        del.textContent = "×";
        del.addEventListener("click", function () {
          steps.splice(idx, 1);
          saveSteps();
          renderSteps();
          upgradeSummaryCard();
        });

        li.appendChild(label);
        li.appendChild(del);
        stepListEl.appendChild(li);
      });
    }

    function addStep() {
      if (!stepInput) return;
      var text = stepInput.value.trim();
      if (!text) return;
      steps.push({ text: text, done: false });
      stepInput.value = "";
      saveSteps();
      renderSteps();
      upgradeSummaryCard();
    }

    if (stepAddBtn) {
      stepAddBtn.addEventListener("click", addStep);
    }
    if (stepInput) {
      stepInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          addStep();
        }
      });
    }

    function upgradeSummaryCard() {
      if (!summaryEl || !summaryEl.children.length) {
        if (badgeEl) {
          badgeEl.textContent = "Quest: Forge your card";
          badgeEl.classList.remove("is-complete");
        }
        return;
      }

      var strengths = strengthsField.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var improvements = improvementsField.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var goal = goalField.value.trim();
      if (!strengths.length || !improvements.length || !goal) return;

      var doneSteps = steps.filter(function (s) { return s.done; }).length;
      var level = 1 + doneSteps;

      summaryEl.replaceChildren();

      var cardHead = document.createElement("div");
      cardHead.className = "char-card__head";

      var titleWrap = document.createElement("div");
      var eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = "Castle Keep · Adventurer Character Sheet";
      var h3 = document.createElement("h3");
      h3.textContent = "Level " + level + " Self-Discovery Adventurer";
      titleWrap.appendChild(eyebrow);
      titleWrap.appendChild(h3);

      var actions = document.createElement("div");
      actions.className = "char-card__actions";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "button button--secondary button--sm";
      copyBtn.textContent = "Copy card";
      copyBtn.addEventListener("click", function () {
        var plain =
          "LEVEL UP YOUR SELF — Character Card (LVL " + level + ")\n" +
          "Strengths (Buffs): " + strengths.join(", ") + "\n" +
          "Training Quests: " + improvements.join(", ") + "\n" +
          "Main Quest: " + goal + "\n" +
          "Mini-Steps Completed: " + doneSteps + " / " + steps.length;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plain).then(function () {
            copyBtn.textContent = "Copied!";
            window.setTimeout(function () { copyBtn.textContent = "Copy card"; }, 1600);
          });
        }
      });

      var printBtn = document.createElement("button");
      printBtn.type = "button";
      printBtn.className = "button button--secondary button--sm";
      printBtn.textContent = "Print";
      printBtn.addEventListener("click", function () {
        window.print();
      });

      actions.appendChild(copyBtn);
      actions.appendChild(printBtn);
      cardHead.appendChild(titleWrap);
      cardHead.appendChild(actions);

      var grid = document.createElement("div");
      grid.className = "char-card__grid";

      function buildCol(title, items) {
        var col = document.createElement("div");
        col.className = "char-card__col";
        var h4 = document.createElement("h4");
        h4.textContent = title;
        var ul = document.createElement("ul");
        items.forEach(function (t) {
          var li = document.createElement("li");
          li.textContent = t;
          ul.appendChild(li);
        });
        col.appendChild(h4);
        col.appendChild(ul);
        return col;
      }

      grid.appendChild(buildCol("Active Buffs (Strengths)", strengths));
      grid.appendChild(buildCol("Training Quests (To Improve)", improvements));

      var mainQuest = document.createElement("div");
      mainQuest.className = "char-card__goal";
      var gHead = document.createElement("h4");
      gHead.textContent = "Main Quest · " + doneSteps + " / " + steps.length + " mini-steps cleared";
      var gText = document.createElement("p");
      gText.textContent = goal;
      mainQuest.appendChild(gHead);
      mainQuest.appendChild(gText);

      summaryEl.appendChild(cardHead);
      summaryEl.appendChild(grid);
      summaryEl.appendChild(mainQuest);

      if (badgeEl) {
        badgeEl.textContent = "★ Quest Complete (Card Forged)";
        badgeEl.classList.add("is-complete");
      }
      TownPassport.setComplete("personal", true);
    }

    renderTraitChips(strengthChipsEl, ACTIVITY_CONTENT.strengthChips, strengthsField);
    renderTraitChips(improvementChipsEl, ACTIVITY_CONTENT.improvementChips, improvementsField);
    renderSteps();

    // Run after main.js initPlanner restores or renders summary
    window.setTimeout(upgradeSummaryCard, 0);

    form.addEventListener("submit", function () {
      window.setTimeout(upgradeSummaryCard, 0);
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        steps = [];
        removeStore(STEPS_KEY);
        renderSteps();
        TownPassport.setComplete("personal", false);
        if (badgeEl) {
          badgeEl.textContent = "Quest: Forge your card";
          badgeEl.classList.remove("is-complete");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     5B. CASTLE KEEP — INTERACTIVE LEVEL UP PORTAL GATE
     Always hides the planner again on page load / refresh / re-entry without
     clearing the user's saved planner entries.
     ------------------------------------------------------------------------ */
  function initLevelUpPortal() {
    var gate = document.getElementById("portal-gate");
    var plannerBlock = document.getElementById("planner-block");
    var enterBtn = document.getElementById("portal-enter-btn");
    var imgTrigger = document.getElementById("portal-trigger-img");
    if (!gate || !plannerBlock || !enterBtn) return;

    // Clean up any legacy persistent portal flag so the gate always resets per visit
    removeStore("levelUpYourSelf.portalEntered");
    plannerBlock.classList.add("is-portal-locked");

    function openPortal() {
      gate.classList.add("is-entering");

      window.setTimeout(function () {
        gate.classList.remove("is-entering");
        gate.classList.add("is-opened");
        plannerBlock.classList.remove("is-portal-locked");
        plannerBlock.classList.add("is-portal-revealed");
        enterBtn.setAttribute("aria-expanded", "true");
        enterBtn.textContent = "ENTER THE PORTAL ★";
        plannerBlock.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 380);
    }

    function handleEnter() {
      if (gate.classList.contains("is-opened")) {
        plannerBlock.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      openPortal();
    }

    enterBtn.addEventListener("click", handleEnter);
    if (imgTrigger) {
      imgTrigger.addEventListener("click", handleEnter);
    }
  }

  /* ------------------------------------------------------------------------
     6. SESSION-SCOPED REFLECTION & DRAFT PERSISTENCE (No Server Needed)
     Uses sessionStorage so typed reflections survive page changes & refreshes
     within the same tab, and automatically clear when the user closes the site.
     ------------------------------------------------------------------------ */
  function initSessionReflections() {
    var PREFIX = "levelUpYourSelf.session.";
    var fields = document.querySelectorAll('textarea[id*="-reflection"], #planner-strengths, #planner-improvements, #planner-goal');
    if (!fields.length) return;

    fields.forEach(function (field) {
      var key = PREFIX + field.id;
      try {
        var saved = sessionStorage.getItem(key);
        if (saved !== null && !field.value) {
          field.value = saved;
        }
      } catch (err) {
        /* sessionStorage unavailable */
      }

      if (field.id.indexOf("-reflection") !== -1) {
        var hint = field.parentElement && field.parentElement.querySelector(".form-hint");
        if (hint) {
          hint.textContent = "Saved in this browser tab until you close the webpage (never sent to a server).";
        }
      }

      field.addEventListener("input", function () {
        try {
          if (field.value) {
            sessionStorage.setItem(key, field.value);
          } else {
            sessionStorage.removeItem(key);
          }
        } catch (err) {
          /* sessionStorage unavailable */
        }
      });
    });

    // When the Castle Keep planner is cleared, also clear its session drafts
    var clearBtn = document.getElementById("planner-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        ["planner-strengths", "planner-improvements", "planner-goal"].forEach(function (id) {
          try {
            sessionStorage.removeItem(PREFIX + id);
          } catch (err) {
            /* ignore */
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initPassportUI();
    initMaterialActivity();
    initSpiritualActivity();
    initFilipinoActivity();
    initMeaningActivity();
    initLevelUpPortal();
    initPersonalUpgrade();
    initSessionReflections();
  });
})();
