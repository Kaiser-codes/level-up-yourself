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

    /* Section 3 — The Bahay Kubo (Filipino Identity Flip-Cards) */
    filipinoCards: [
      {
        id: "bayanihan",
        title: "Bayanihan",
        tag: "Community Spirit",
        desc: "Working together to carry a shared burden—from moving a neighbor's house to helping classmates finish a tough project."
      },
      {
        id: "hospitality",
        title: "Hospitality",
        tag: "Warm Welcome",
        desc: "Making guests feel genuinely at home, often offering the best food and care even with simple means."
      },
      {
        id: "paggalang",
        title: "Paggalang",
        tag: "Mano Po & Opo",
        desc: "Showing deep respect for elders and others through gestures like pagmamano and polite language (po and opo)."
      },
      {
        id: "family",
        title: "Close Family Ties",
        tag: "Pamilya",
        desc: "Staying connected across generations, turning to family for strength, celebration, and support during hard times."
      },
      {
        id: "bahala-na",
        title: "Bahala Na",
        tag: "Resilient Courage",
        desc: "Originally 'Bathala na'—stepping forward with determination and faith even when the outcome is uncertain."
      },
      {
        id: "cheerfulness",
        title: "Cheerfulness",
        tag: "Joy in Hardship",
        desc: "Finding humor, warmth, and hope even through storms, while remembering it's also okay to ask for real help."
      }
    ],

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
    var MAX_SLOTS = 5;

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

    var packed = readStore(STORAGE_KEY, []);
    if (!Array.isArray(packed)) packed = [];

    function save() {
      writeStore(STORAGE_KEY, packed);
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
     3. BAHAY KUBO — FILIPINO VALUE FLIP-CARDS + MATCHMAKER PASSPORT LINK
     ------------------------------------------------------------------------ */
  function initFilipinoActivity() {
    var gridEl = document.getElementById("filipino-flip-grid");
    if (!gridEl) return;

    var STORAGE_KEY = "levelUpYourSelf.filipinoCards";
    var resetBtn = document.getElementById("filipino-reset");
    var badgeEl = document.querySelector('[data-quest-badge="filipino"]');

    var ratings = readStore(STORAGE_KEY, {});
    var flipped = {};
    var matchmakerDone = false;

    function save() {
      writeStore(STORAGE_KEY, ratings);
    }

    function updateQuestStatus() {
      var ratedCount = Object.keys(ratings).length;
      var isDone = ratedCount >= 3 || matchmakerDone;
      if (badgeEl) {
        if (isDone) {
          badgeEl.textContent = "★ Quest Complete";
        } else {
          badgeEl.textContent = "Quest: Rate 3+ cards (" + ratedCount + "/3) or finish Matchmaker";
        }
        badgeEl.classList.toggle("is-complete", isDone);
      }
      TownPassport.setComplete("filipino", isDone);
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        ratings = {};
        flipped = {};
        removeStore(STORAGE_KEY);
        updateQuestStatus();
        render();
      });
    }

    // Hook into the existing Matchmaker score so finishing 4/4 also completes the quest
    var scoreEl = document.querySelector("[data-match-score]");
    if (scoreEl && typeof MutationObserver !== "undefined") {
      var obs = new MutationObserver(function () {
        if (scoreEl.textContent.indexOf("4 / 4") !== -1) {
          matchmakerDone = true;
          updateQuestStatus();
        }
      });
      obs.observe(scoreEl, { childList: true, characterData: true, subtree: true });
    }

    var LEVELS = [
      { id: "strong", label: "Strong in my life" },
      { id: "sometimes", label: "Sometimes" },
      { id: "exploring", label: "Still exploring" }
    ];

    function render() {
      gridEl.replaceChildren();
      ACTIVITY_CONTENT.filipinoCards.forEach(function (card) {
        var isOpen = Boolean(flipped[card.id]);
        var currentRating = ratings[card.id] || "";

        var article = document.createElement("article");
        article.className = "flip-card" + (isOpen ? " is-flipped" : "") + (currentRating ? " is-rated" : "");
        article.setAttribute("role", "listitem");

        var toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "flip-card__toggle";
        toggle.setAttribute("aria-expanded", String(isOpen));

        var tag = document.createElement("span");
        tag.className = "flip-card__tag";
        tag.textContent = currentRating ? "★ " + card.tag : card.tag;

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
          render();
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
              ratings[card.id] = lvl.id;
              save();
              updateQuestStatus();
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

      updateQuestStatus();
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
