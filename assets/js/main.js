/* ==========================================================================
   LEVEL UP YOUR SELF — shared JavaScript
   Loaded on every page with <script src="assets/js/main.js" defer>.
   Each feature below only runs if its HTML is present on the page.

   1. Mobile navigation menu
   2. Choice / response scaffold (Spiritual Self page)
   3. Personal development planner (Level Up page)
   4. Island town + house navigation (homepage only)
   5. Gold checkerboard page transition
   ========================================================================== */

(function () {
  "use strict";

  // Lets the CSS know scripts are running, so the mobile menu can collapse.
  document.documentElement.classList.add("js");

  /* 1. Mobile navigation menu
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    var desktopQuery = window.matchMedia("(min-width: 861px)");

    function setOpen(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Selecting a link closes the menu (the browser then loads the page).
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when the window grows to the desktop layout.
    desktopQuery.addEventListener("change", function (event) {
      if (event.matches) setOpen(false);
    });
  }

  /* 2. Choice / response scaffold
     Frontend demonstration only: nothing is saved or sent anywhere.
     Markup: <form data-choice-form> with radio inputs and a
     .feedback element.
     ---------------------------------------------------------------------- */
  function initChoiceForms() {
    var forms = document.querySelectorAll("[data-choice-form]");

    forms.forEach(function (form) {
      var feedback = form.querySelector(".feedback");

      form.addEventListener("submit", function (event) {
        event.preventDefault(); // never reload the page

        var selected = form.querySelector("input[type='radio']:checked");
        if (!selected) {
          showFeedback(feedback, "Please choose one of the options first.", "error");
          return;
        }

        var label = form.querySelector("label[for='" + selected.id + "']");
        var reason = form.querySelector("textarea");
        var message = "You chose: " + (label ? label.textContent.trim() : selected.value) + ".";
        if (reason && reason.value.trim()) {
          message += " Your reasoning is shown only on this page and is not saved.";
        }
        showFeedback(feedback, message, "success");
      });
    });
  }

  function showFeedback(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.classList.remove("feedback--error", "feedback--success");
    element.classList.add("feedback--" + type);
  }

  /* 3. Personal development planner
     Entries are shown on the page and stored in this browser only
     (localStorage). Nothing is sent to a server.
     ---------------------------------------------------------------------- */
  var STORAGE_KEY = "levelUpYourSelf.planner";

  function initPlanner() {
    var form = document.getElementById("planner-form");
    if (!form) return;

    var fields = {
      strengths: document.getElementById("planner-strengths"),
      improvements: document.getElementById("planner-improvements"),
      goal: document.getElementById("planner-goal")
    };
    var feedback = document.getElementById("planner-feedback");
    var summary = document.getElementById("planner-summary");
    var clearButton = document.getElementById("planner-clear");

    // Restore entries saved earlier in this browser.
    var saved = readSaved();
    if (saved) {
      fields.strengths.value = saved.strengths || "";
      fields.improvements.value = saved.improvements || "";
      fields.goal.value = saved.goal || "";
      renderSummary(saved);
      showFeedback(feedback, "Loaded the entries you saved earlier in this browser.", "success");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // never reload the page

      var values = {
        strengths: fields.strengths.value.trim(),
        improvements: fields.improvements.value.trim(),
        goal: fields.goal.value.trim()
      };

      var firstInvalid = validate(values);
      if (firstInvalid) {
        showFeedback(feedback, "Please fill in the highlighted fields to see your summary.", "error");
        firstInvalid.focus();
        return;
      }

      writeSaved(values);
      renderSummary(values);
      showFeedback(feedback, "Summary ready. Your entries are saved in this browser only.", "success");
    });

    clearButton.addEventListener("click", function () {
      form.reset();
      clearErrors();
      summary.replaceChildren();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        /* Storage unavailable: nothing to clear. */
      }
      showFeedback(feedback, "Cleared. Your entries were removed from this page and this browser.", "success");
    });

    // Returns the first invalid field (or null) and shows an error beside each.
    function validate(values) {
      clearErrors();
      var firstInvalid = null;
      Object.keys(values).forEach(function (name) {
        if (values[name]) return;
        var field = fields[name];
        var error = document.getElementById("planner-" + name + "-error");
        field.setAttribute("aria-invalid", "true");
        error.textContent = "This field is required.";
        if (!firstInvalid) firstInvalid = field;
      });
      return firstInvalid;
    }

    function clearErrors() {
      Object.keys(fields).forEach(function (name) {
        fields[name].removeAttribute("aria-invalid");
        document.getElementById("planner-" + name + "-error").textContent = "";
      });
    }

    // Builds the summary with textContent so user text is never read as HTML.
    function renderSummary(values) {
      summary.replaceChildren();

      var heading = document.createElement("h3");
      heading.textContent = "Your summary";
      summary.appendChild(heading);

      appendListSection("Strengths", values.strengths);
      appendListSection("Areas for improvement", values.improvements);

      var goalHeading = document.createElement("h4");
      goalHeading.textContent = "Achievable goal";
      var goalText = document.createElement("p");
      goalText.textContent = values.goal;
      summary.appendChild(goalHeading);
      summary.appendChild(goalText);
    }

    function appendListSection(title, text) {
      var heading = document.createElement("h4");
      heading.textContent = title;
      var list = document.createElement("ul");
      text.split("\n").forEach(function (line) {
        var item = line.trim();
        if (!item) return;
        var li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      summary.appendChild(heading);
      summary.appendChild(list);
    }
  }

  function readSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function writeSaved(values) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch (error) {
      /* Private mode or storage disabled: the summary still displays. */
    }
  }

  var sharedHoveredBuilding = null;

  function drawHouse(ctx, cfg, sky) {
    const { id, x, y, w, h, wall, roof, roofDark, chimneyX, isTower } = cfg;
    const isHover = sharedHoveredBuilding === id;

    // Hover: gold outline tracing the house silhouette (not a filled box)
    if (isHover) {
      ctx.strokeStyle = '#FFE081';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - 2, y + 1);
      ctx.lineTo(x - 2, y - 4);
      ctx.lineTo(x + 1, y - 4);
      ctx.lineTo(x + 1, y - 7);
      ctx.lineTo(x + w - 3, y - 7);
      ctx.lineTo(x + w - 3, y - 4);
      ctx.lineTo(x + w + 2, y - 4);
      ctx.lineTo(x + w + 2, y + 1);
      ctx.lineTo(x + w + 2, y + h);
      ctx.lineTo(x - 2, y + h);
      ctx.closePath();
      ctx.stroke();
    }

    // Walls
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, h);

    // Roof
    ctx.fillStyle = roof;
    if (isTower) {
      ctx.fillRect(x - 2, y - 4, w + 4, 5);
      ctx.fillRect(x + 1, y - 8, w - 2, 4);
      ctx.fillStyle = '#FFE081';
      ctx.fillRect(x + Math.floor(w / 2), y - 10, 2, 2); // Tower beacon
    } else {
      ctx.fillRect(x - 2, y - 4, w + 4, 5);
      ctx.fillRect(x + 1, y - 7, w - 2, 3);
      ctx.fillStyle = roofDark;
      ctx.fillRect(x - 2, y, w + 4, 1);
    }

    // Chimney
    if (chimneyX) {
      ctx.fillStyle = '#5E557A';
      ctx.fillRect(chimneyX, y - 9, 4, 6);
    }

    // Glowing Windows & Door
    const winColor = (isHover || sky.glow > 0.25) ? '#FFE081' : '#8BA4C8';
    ctx.fillStyle = winColor;
    if (isTower) {
      ctx.fillRect(x + 5, y + 5, 4, 5);
      ctx.fillRect(x + 5, y + 14, 4, 4);
    } else {
      ctx.fillRect(x + 4, y + 5, 4, 4);
      ctx.fillRect(x + w - 8, y + 5, 4, 4);
      ctx.fillStyle = '#2B1F1A';
      ctx.fillRect(x + Math.floor(w / 2) - 2, y + h - 7, 5, 7);
    }
  }

  /* 4. Island town (homepage only)
     Procedural pixel sky + floating island with clickable houses,
     ported and adapted from the `castle` concept branch: houses are
     real links to the five section pages, tooltip follows hover/focus,
     day/night clock scrubs the scene. Reduced-motion users get a
     static dusk scene with manual scrubbing only.
     ---------------------------------------------------------------------- */
  function initIsland() {
  var skyCanvasEl = document.getElementById('sky-canvas');
  var islandCanvasEl = document.getElementById('island-canvas');
  if (!skyCanvasEl || !islandCanvasEl) return;
  const flashReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const skyCanvas = skyCanvasEl;
  const sCtx = skyCanvas.getContext('2d');
  const islandCanvas = islandCanvasEl;
  const iCtx = islandCanvas.getContext('2d');
  function sizeFlashlightCanvas() {
    var fc = document.getElementById('flashlight-canvas');
    if (!fc) return;
    fc.width = window.innerWidth;
    fc.height = window.innerHeight;
  }
  sizeFlashlightCanvas();
  if (finePointer) {
    window.addEventListener('pointermove', function (ev) {
      flashTX = ev.clientX;
      flashTY = ev.clientY;
      flashOn = true;
    });
    window.addEventListener('resize', sizeFlashlightCanvas);
  }
  const W = skyCanvas.width;
  const H = skyCanvas.height;

  let totalMinutes = 1122; // Continuous unwrapped simulated time (single source of truth)
  let playing = true;
  let timeDirection = 1; // 1 = forward, -1 = backward
  let flashX = 160, flashY = 105, flashTX = 160, flashTY = 105;
  let flashOn = false, flashNight = false;
  let tweenState = null;

  function posMod(n, m) {
    return ((n % m) + m) % m;
  }

  function getTimeOfDay() {
    return posMod(totalMinutes, 1440);
  }

  const stars = Array.from({ length: 64 }, (_, i) => ({
    x: (i * 41 + 11) % W,
    y: (i * 17 + 5) % 92,
    phase: i * 0.65
  }));

  const clouds = [
    { baseX: 18, y: 48, w: 34, speed: 0.14 },
    { baseX: 112, y: 38, w: 40, speed: 0.1 },
    { baseX: 245, y: 54, w: 30, speed: 0.18 }
  ];

  const chimneys = [
    { x: 68, y: 83 },
    { x: 112, y: 83 },
    { x: 156, y: 83 },
    { x: 200, y: 83 }
  ];
  const smokePuffs = Array.from({ length: 18 }, (_, i) => ({
    origin: chimneys[i % chimneys.length],
    offset: i * 5
  }));

  const waterDrops = Array.from({ length: 30 }, (_, i) => ({
    x: 240 + (i % 9),
    offset: (i * 4) % 74,
    speed: 1.6 + (i % 3) * 0.45
  }));

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerpRgb(c1, c2, t) {
    return `rgb(${Math.round(lerp(c1[0], c2[0], t))},${Math.round(lerp(c1[1], c2[1], t))},${Math.round(lerp(c1[2], c2[2], t))})`;
  }

  function getCycleState(mins) {
    const h = mins / 60;
    const nightTop = [14, 13, 28], nightBot = [30, 26, 54];
    const dawnTop = [58, 42, 92], dawnBot = [212, 126, 98];
    const noonTop = [52, 108, 178], noonBot = [132, 198, 224];
    const duskTop = [46, 32, 82], duskBot = [208, 114, 78];

    if (h < 5) return { top: lerpRgb(nightTop, nightTop, 0), bot: lerpRgb(nightBot, nightBot, 0), starAlpha: 1, glow: 1, shade: 0.48, phase: 'NIGHT' };
    if (h < 7.5) {
      const t = (h - 5) / 2.5;
      return { top: lerpRgb(nightTop, dawnTop, t), bot: lerpRgb(nightBot, dawnBot, t), starAlpha: 1 - t, glow: 1 - t * 0.5, shade: lerp(0.48, 0.14, t), phase: 'DAWN' };
    }
    if (h < 10.5) {
      const t = (h - 7.5) / 3;
      return { top: lerpRgb(dawnTop, noonTop, t), bot: lerpRgb(dawnBot, noonBot, t), starAlpha: 0, glow: 0.15 * (1 - t), shade: lerp(0.14, 0, t), phase: 'MORNING' };
    }
    if (h < 14) return { top: lerpRgb(noonTop, noonTop, 0), bot: lerpRgb(noonBot, noonBot, 0), starAlpha: 0, glow: 0, shade: 0, phase: 'NOON' };
    if (h < 16.5) {
      const t = (h - 14) / 2.5;
      return { top: lerpRgb(noonTop, noonTop, 0), bot: lerpRgb(noonBot, noonBot, 0), starAlpha: 0, glow: t * 0.12, shade: t * 0.04, phase: 'AFTERNOON' };
    }
    if (h < 19.5) {
      const t = (h - 16.5) / 3;
      return { top: lerpRgb(noonTop, duskTop, t), bot: lerpRgb(noonBot, duskBot, t), starAlpha: t * 0.65, glow: 0.12 + t * 0.78, shade: lerp(0.04, 0.24, t), phase: 'GOLDEN HOUR' };
    }
    if (h < 21.5) {
      const t = (h - 19.5) / 2;
      return { top: lerpRgb(duskTop, nightTop, t), bot: lerpRgb(duskBot, nightBot, t), starAlpha: 0.65 + t * 0.35, glow: 0.9 + t * 0.1, shade: lerp(0.24, 0.48, t), phase: 'TWILIGHT' };
    }
    return { top: lerpRgb(nightTop, nightTop, 0), bot: lerpRgb(nightBot, nightBot, 0), starAlpha: 1, glow: 1, shade: 0.48, phase: 'NIGHT' };
  }

  // Interactive building hotspots & floating tooltip card
  const tooltip = document.getElementById('building-tooltip');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipDesc = document.getElementById('tooltip-desc');

  function setBuildingActive(spot, active) {
    const id = spot.getAttribute('data-building');
    sharedHoveredBuilding = active ? id : null;
    document.querySelectorAll('[data-building-pill]').forEach((p) => {
      const match = active && p.getAttribute('data-building-pill') === id;
      p.classList.toggle('is-active', match);
    });
    if (!tooltip || !tooltipTitle || !tooltipDesc) return;
    if (!active) {
      tooltip.hidden = true;
      return;
    }
    tooltipTitle.textContent = spot.getAttribute('data-title') || '';
    tooltipDesc.textContent = spot.getAttribute('data-desc') || '';
    const stage = document.getElementById('island-stage');
    if (!stage) return;
    const sRect = stage.getBoundingClientRect();
    const r = spot.getBoundingClientRect();
    tooltip.style.left = ((r.left - sRect.left + r.width / 2) / sRect.width * 100) + '%';
    tooltip.style.top = ((r.top - sRect.top) / sRect.height * 100) + '%';
    tooltip.hidden = false;
  }

  // Collapsible Studio Intro Card (with close button for mobile & uncluttered island viewing)
  const introCard = document.getElementById('intro-card');
  const closeIntroCardBtn = document.getElementById('close-intro-card');
  const openIntroCardBtn = document.getElementById('open-intro-card');
  if (closeIntroCardBtn && introCard && openIntroCardBtn) {
    closeIntroCardBtn.addEventListener('click', () => {
      introCard.hidden = true;
      openIntroCardBtn.hidden = false;
    });
    openIntroCardBtn.addEventListener('click', () => {
      introCard.hidden = false;
      openIntroCardBtn.hidden = true;
    });
  }

  document.querySelectorAll('.island-hotspot').forEach((spot) => {
    spot.addEventListener('mouseenter', () => setBuildingActive(spot, true));
    spot.addEventListener('mouseleave', () => setBuildingActive(spot, false));
    spot.addEventListener('focus', () => setBuildingActive(spot, true));
    spot.addEventListener('blur', () => setBuildingActive(spot, false));
  });

  // Also highlight corresponding island building when hovering intro card pills
  document.querySelectorAll('[data-building-pill]').forEach((pill) => {
    const id = pill.getAttribute('data-building-pill');
    const matchingSpot = document.querySelector(`.island-hotspot[data-building="${id}"]`);
    pill.addEventListener('mouseenter', () => {
      if (matchingSpot) setBuildingActive(matchingSpot, true);
    });
    pill.addEventListener('mouseleave', () => {
      if (matchingSpot) setBuildingActive(matchingSpot, false);
    });
  });

  function drawSatelliteIslet(ctx, x, y, w) {
    ctx.fillStyle = '#3A2E4D';
    ctx.fillRect(x + 2, y + 3, w - 4, 5);
    ctx.fillRect(x + 4, y + 8, w - 8, 4);
    ctx.fillStyle = '#316949';
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = '#99D4AD';
    ctx.fillRect(x + 2, y, w - 6, 1);
    // Tiny tree
    ctx.fillStyle = '#165133';
    ctx.fillRect(x + Math.floor(w / 2) - 3, y - 5, 6, 5);
    ctx.fillStyle = '#4A8261';
    ctx.fillRect(x + Math.floor(w / 2) - 2, y - 7, 4, 3);
  }

  function drawSun(ctx, x, y, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    // Warm outer glow
    ctx.fillStyle = 'rgba(255, 224, 129, 0.28)';
    ctx.fillRect(x - 8, y - 8, 16, 16);
    ctx.fillStyle = 'rgba(255, 224, 129, 0.55)';
    ctx.fillRect(x - 6, y - 6, 12, 12);
    // Sun core
    ctx.fillStyle = '#FFE081';
    ctx.fillRect(x - 5, y - 5, 10, 10);
    ctx.fillStyle = '#FFF3CF';
    ctx.fillRect(x - 3, y - 3, 6, 6);
    ctx.restore();
  }

  function drawMoon(ctx, x, y, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    // Soft lunar halo
    ctx.fillStyle = 'rgba(231, 222, 255, 0.22)';
    ctx.fillRect(x - 7, y - 7, 14, 14);
    // Moon disc
    ctx.fillStyle = '#E7DEFF';
    ctx.fillRect(x - 4, y - 5, 8, 10);
    ctx.fillRect(x - 5, y - 4, 10, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - 3, y - 3, 6, 6);
    // Subtle crater pixels
    ctx.fillStyle = '#B8ADD9';
    ctx.fillRect(x - 2, y - 2, 2, 2);
    ctx.fillRect(x + 1, y + 1, 2, 2);
    ctx.restore();
  }

  function syncPresetHighlight(mins) {
    let activeTime = '1122';
    if (mins >= 240 && mins < 540) activeTime = '360';
    else if (mins >= 540 && mins < 960) activeTime = '750';
    else if (mins >= 960 && mins < 1260) activeTime = '1122';
    else activeTime = '1360';
    document.querySelectorAll('.time-preset').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-time') === activeTime);
    });
  }

  function drawFlashlight(intensity) {
    var fc = document.getElementById('flashlight-canvas');
    if (!fc) return;
    var fctx = fc.getContext('2d');
    if (!fctx) return;
    if (intensity <= 0.01 || !flashOn) {
      fctx.clearRect(0, 0, fc.width, fc.height);
      return;
    }
    if (flashReduced) {
      flashX = flashTX; flashY = flashTY;
    } else {
      flashX += (flashTX - flashX) * 0.18;
      flashY += (flashTY - flashY) * 0.18;
    }
    fctx.clearRect(0, 0, fc.width, fc.height);
    // Darkness over the whole viewport...
    fctx.fillStyle = 'rgba(8,8,20,' + (0.45 * intensity) + ')';
    fctx.fillRect(0, 0, fc.width, fc.height);
    // ...with a light hole punched at the cursor
    fctx.globalCompositeOperation = 'destination-out';
    var hole = fctx.createRadialGradient(flashX, flashY, 10, flashX, flashY, 190);
    hole.addColorStop(0, 'rgba(0,0,0,' + intensity + ')');
    hole.addColorStop(0.55, 'rgba(0,0,0,' + (0.75 * intensity) + ')');
    hole.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.fillStyle = hole;
    fctx.beginPath(); fctx.arc(flashX, flashY, 190, 0, Math.PI * 2); fctx.fill();
    // Warm halo in the air around the beam
    fctx.globalCompositeOperation = 'lighter';
    var halo = fctx.createRadialGradient(flashX, flashY, 4, flashX, flashY, 250);
    halo.addColorStop(0, 'rgba(255,214,120,' + (0.16 * intensity) + ')');
    halo.addColorStop(1, 'rgba(255,214,120,0)');
    fctx.fillStyle = halo;
    fctx.beginPath(); fctx.arc(flashX, flashY, 250, 0, Math.PI * 2); fctx.fill();
    fctx.globalCompositeOperation = 'source-over';
    // Cursor dot (OS cursor is hidden on the landing page at night)
    fctx.fillStyle = '#FFE081';
    fctx.beginPath(); fctx.arc(flashX, flashY, 3, 0, Math.PI * 2); fctx.fill();
    fctx.strokeStyle = 'rgba(252,243,204,' + (0.9 * intensity) + ')';
    fctx.lineWidth = 1.5;
    fctx.beginPath(); fctx.arc(flashX, flashY, 8, 0, Math.PI * 2); fctx.stroke();
  }

  function drawScene() {
    const timeMinutes = getTimeOfDay();
    const sky = getCycleState(timeMinutes);

    // === 1. SKY CANVAS (Z-0) ===
    const grad = sCtx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, sky.top);
    grad.addColorStop(1, sky.bot);
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, W, H);

    // Twinkling Stars (purely a function of totalMinutes so reversal reverses twinkle)
    if (sky.starAlpha > 0.05) {
      stars.forEach((s) => {
        const twinkle = 0.4 + 0.6 * Math.sin(totalMinutes * 0.28 + s.phase);
        sCtx.fillStyle = `rgba(255, 244, 214, ${(sky.starAlpha * twinkle).toFixed(2)})`;
        sCtx.fillRect(s.x, s.y, 1, 1);
        if (twinkle > 0.88) {
          sCtx.fillRect(s.x - 1, s.y, 3, 1);
          sCtx.fillRect(s.x, s.y - 1, 1, 3);
        }
      });
    }

    // Unified Sun & Moon Trajectories (180┬░ opposite arcs derived solely from timeMinutes)
    // 06:00 (360) -> Sun rises on left horizon (x=38, y=104), Moon sets on right (x=282, y=104)
    // 12:00 (720) -> Sun reaches zenith (x=160, y=32)
    // 18:00 (1080) -> Sun sets on right horizon (x=282, y=104), Moon rises on left (x=38, y=104)
    // 00:00 (0) -> Moon reaches zenith (x=160, y=32)
    const dayProgress = (timeMinutes - 360) / 1440;
    const sunAngle = dayProgress * Math.PI * 2 + Math.PI;
    const moonAngle = sunAngle + Math.PI;

    const orbitCx = W * 0.5;
    const orbitCy = 104;
    const orbitRx = 122;
    const orbitRy = 72;

    const sunX = Math.round(orbitCx + Math.cos(sunAngle) * orbitRx);
    const sunY = Math.round(orbitCy + Math.sin(sunAngle) * orbitRy);
    const moonX = Math.round(orbitCx + Math.cos(moonAngle) * orbitRx);
    const moonY = Math.round(orbitCy + Math.sin(moonAngle) * orbitRy);

    const sunAlpha = clamp((122 - sunY) / 22, 0, 1);
    const moonAlpha = clamp((122 - moonY) / 22, 0, 1);

    drawSun(sCtx, sunX, sunY, sunAlpha);
    drawMoon(sCtx, moonX, moonY, moonAlpha);

    // Drifting Pixel Clouds (deterministic from totalMinutes)
    clouds.forEach((c) => {
      const cx = Math.round(posMod(c.baseX + totalMinutes * c.speed * 2.2, W + 50)) - 40;
      sCtx.fillStyle = sky.glow > 0.6 ? 'rgba(180, 165, 210, 0.35)' : 'rgba(255, 245, 232, 0.72)';
      sCtx.fillRect(cx, c.y, c.w, 5);
      sCtx.fillRect(cx + 6, c.y - 4, c.w - 14, 4);
      sCtx.fillRect(cx + 12, c.y - 6, c.w - 24, 2);
    });

    // === 2. TRANSPARENT ISLAND CANVAS (Z-20, IN FRONT OF HERO TEXT) ===
    iCtx.clearRect(0, 0, W, H);

    // Gentle deterministic bob (frozen when the clock is paused;
    // a static dusk scene under reduced motion draws it once at rest)
    const islandBob = Math.round(Math.sin(totalMinutes * 0.10) * 2);
    iCtx.save();
    iCtx.translate(0, islandBob);

    // Satellite floating islets (drawn on island canvas so they scroll with the hero)
    drawSatelliteIslet(iCtx, 48, 86, 18);
    drawSatelliteIslet(iCtx, 256, 94, 16);

    // Floating Island Craggy Underside Rock (enlarged island)
    iCtx.fillStyle = '#2B223B';
    iCtx.fillRect(52, 116, 216, 12);
    iCtx.fillRect(64, 128, 192, 11);
    iCtx.fillRect(80, 139, 160, 10);
    iCtx.fillRect(100, 149, 120, 9);
    iCtx.fillRect(122, 158, 76, 8);
    iCtx.fillRect(142, 166, 36, 7);
    // Rock highlight ledges
    iCtx.fillStyle = '#483D5C';
    iCtx.fillRect(60, 118, 44, 4);
    iCtx.fillRect(150, 122, 56, 4);
    iCtx.fillRect(96, 134, 36, 3);
    iCtx.fillRect(170, 146, 28, 3);

    // Island Grass Plateau (tiered, enlarged)
    iCtx.fillStyle = '#1E4D35';
    iCtx.fillRect(48, 106, 224, 12);
    iCtx.fillStyle = '#316949';
    iCtx.fillRect(54, 94, 212, 14);
    iCtx.fillRect(72, 80, 176, 16);
    iCtx.fillStyle = '#4A8261';
    iCtx.fillRect(58, 94, 204, 4);
    iCtx.fillRect(76, 80, 168, 4);
    iCtx.fillStyle = '#99D4AD';
    iCtx.fillRect(66, 94, 28, 2);
    iCtx.fillRect(224, 94, 32, 2);
    iCtx.fillRect(120, 80, 36, 2);

    // Stone Castle Keep at Summit (enlarged; highlights on hover)
    const castleHover = sharedHoveredBuilding === 'castle';
    if (castleHover) {
      iCtx.strokeStyle = '#FFE081';
      iCtx.lineWidth = 1;
      iCtx.beginPath();
      // left tower + roof outline
      iCtx.moveTo(120, 52); iCtx.lineTo(120, 47); iCtx.lineTo(123, 47); iCtx.lineTo(123, 43);
      iCtx.lineTo(137, 43); iCtx.lineTo(137, 47); iCtx.lineTo(140, 47); iCtx.lineTo(140, 84);
      iCtx.lineTo(122, 84); iCtx.closePath();
      // right tower + roof outline
      iCtx.moveTo(180, 52); iCtx.lineTo(180, 47); iCtx.lineTo(183, 47); iCtx.lineTo(183, 43);
      iCtx.lineTo(197, 43); iCtx.lineTo(197, 47); iCtx.lineTo(200, 47); iCtx.lineTo(200, 84);
      iCtx.lineTo(182, 84); iCtx.closePath();
      // main keep + roof outline
      iCtx.moveTo(147, 46); iCtx.lineTo(147, 40); iCtx.lineTo(151, 40); iCtx.lineTo(151, 35);
      iCtx.lineTo(169, 35); iCtx.lineTo(169, 40); iCtx.lineTo(173, 40); iCtx.lineTo(173, 84);
      iCtx.lineTo(150, 84); iCtx.closePath();
      iCtx.stroke();
    }
    iCtx.fillStyle = '#5B5273';
    iCtx.fillRect(128, 58, 64, 26);
    // Castle gate
    iCtx.fillStyle = '#241B33';
    iCtx.fillRect(155, 70, 10, 14);
    // Castle side towers
    iCtx.fillStyle = '#6E648A';
    iCtx.fillRect(122, 52, 16, 32);
    iCtx.fillRect(182, 52, 16, 32);
    iCtx.fillRect(150, 46, 20, 38);
    // Teal-domed castle roofs
    iCtx.fillStyle = '#2B7A78';
    iCtx.fillRect(120, 47, 20, 5);
    iCtx.fillRect(123, 43, 14, 4);
    iCtx.fillRect(180, 47, 20, 5);
    iCtx.fillRect(183, 43, 14, 4);
    iCtx.fillRect(147, 40, 26, 6);
    iCtx.fillRect(151, 35, 18, 5);
    // Fluttering golden castle flags (deterministic from totalMinutes)
    const flagWave = Math.floor(posMod(totalMinutes * 0.25, 2));
    iCtx.fillStyle = '#FFE081';
    iCtx.fillRect(159, 30, 1, 5);
    iCtx.fillRect(160, 30 + flagWave, 5, 2);
    iCtx.fillRect(129, 39, 1, 4);
    iCtx.fillRect(130, 39 + flagWave, 4, 2);
    iCtx.fillRect(189, 39, 1, 4);
    iCtx.fillRect(190, 39 + flagWave, 4, 2);
    // Castle lit windows and slits
    iCtx.fillStyle = (castleHover || sky.glow > 0.25) ? '#FFE081' : '#8BA4C8';
    iCtx.fillRect(131, 60, 2, 5);
    iCtx.fillRect(187, 60, 2, 5);
    iCtx.fillRect(159, 54, 2, 6);
    iCtx.fillRect(139, 68, 3, 4);
    iCtx.fillRect(178, 68, 3, 4);

    // Cascading Waterfall (front-right cliff, deterministic from totalMinutes)
    iCtx.fillStyle = '#4B96B8';
    iCtx.fillRect(238, 112, 14, 78);
    iCtx.fillStyle = '#7FD0E8';
    iCtx.fillRect(240, 112, 9, 78);
    iCtx.fillStyle = '#E0FAFF';
    waterDrops.forEach((d) => {
      const dy = 113 + posMod(d.offset + totalMinutes * d.speed * 2.2, 74);
      iCtx.fillRect(Math.round(d.x), Math.round(dy), 1, 4);
    });
    const mistShift = Math.round(Math.sin(totalMinutes * 0.45) * 1.5);
    iCtx.fillStyle = 'rgba(225, 250, 255, 0.75)';
    iCtx.fillRect(237 + mistShift, 112, 16, 2);

    // 4 Interactive Town Cottages (one per UTS section) + Castle Keep (Level Up) above
    drawHouse(iCtx, { id: 'material', x: 62, y: 92, w: 34, h: 20, wall: '#4F466B', roof: '#3B6E8C', roofDark: '#264B63', chimneyX: 68 }, sky);
    drawHouse(iCtx, { id: 'spiritual', x: 106, y: 92, w: 34, h: 20, wall: '#5A4A63', roof: '#B85D3B', roofDark: '#823D24', chimneyX: 112 }, sky);
    drawHouse(iCtx, { id: 'filipino', x: 150, y: 92, w: 34, h: 20, wall: '#4B3E5E', roof: '#C98A33', roofDark: '#8C5C1C', chimneyX: 156 }, sky);
    drawHouse(iCtx, { id: 'meaning', x: 194, y: 92, w: 34, h: 20, wall: '#55504A', roof: '#2E7F82', roofDark: '#1F5C5F', chimneyX: 200 }, sky);

    // Lantern posts along the front path (lit at dusk, cool by day)
    [54, 101, 145, 189, 232].forEach((lx) => {
      iCtx.fillStyle = '#2B223B';
      iCtx.fillRect(lx, 102, 2, 9);
      iCtx.fillStyle = sky.glow > 0.25 ? '#FFE081' : '#8BA4C8';
      iCtx.fillRect(lx - 1, 99, 4, 4);
    });

    // Rising Chimney Smoke Puffs (deterministic from totalMinutes)
    smokePuffs.forEach((p) => {
      const age = posMod(p.offset + totalMinutes * 1.1, 90);
      const sx = Math.round(p.origin.x + age * 0.14 + Math.sin(age * 0.14) * 1.5);
      const sy = Math.round(p.origin.y - age * 0.38);
      const alpha = Math.max(0, 0.72 - age / 92);
      const size = age < 32 ? 2 : 3;
      iCtx.fillStyle = `rgba(235, 230, 240, ${alpha.toFixed(2)})`;
      iCtx.fillRect(sx, sy, size, size);
    });

    // Pine trees on island edges
    [[52, 106], [262, 104]].forEach(([tx, ty]) => {
      iCtx.fillStyle = '#165133';
      iCtx.fillRect(tx, ty - 12, 10, 12);
      iCtx.fillStyle = '#316949';
      iCtx.fillRect(tx - 2, ty - 16, 14, 5);
      iCtx.fillStyle = '#99D4AD';
      iCtx.fillRect(tx + 2, ty - 16, 6, 2);
    });

    iCtx.restore();

    // Day/night shading on island pixels via source-atop
    if (sky.shade > 0.02) {
      iCtx.save();
      iCtx.globalCompositeOperation = 'source-atop';
      iCtx.fillStyle = `rgba(14, 16, 44, ${sky.shade.toFixed(2)})`;
      iCtx.fillRect(0, 0, W, H);
      iCtx.restore();
    }

    // Sync footer town window/lantern glow with the sky cycle
    document.body.classList.toggle('is-lit', sky.glow > 0.25);

    // Night flashlight: full-viewport beam following the cursor
    var flashIntensity = Math.max(0, Math.min(1, (sky.shade - 0.34) / 0.14));
    var nightNow = flashIntensity > 0.25;
    if (nightNow !== flashNight) {
      flashNight = nightNow;
      document.body.classList.toggle('is-night', nightNow);
    }
    drawFlashlight(flashIntensity);

    // Update clock readout & presets
    const hh = String(Math.floor(timeMinutes / 60) % 24).padStart(2, '0');
    const mm = String(Math.floor(timeMinutes % 60)).padStart(2, '0');
    const clockStr = `${hh}:${mm}`;
    document.getElementById('clock-display').textContent = clockStr;
    document.getElementById('phase-display').textContent = sky.phase;
    document.getElementById('footer-clock').textContent = `TOWN CLOCK ${clockStr}`;
    document.getElementById('time-slider').value = Math.floor(timeMinutes);
    syncPresetHighlight(timeMinutes);
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastFrameTime = null;
  function loop(now) {
    if (lastFrameTime === null) lastFrameTime = now;
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    if (tweenState) {
      var tp = Math.min(1, (now - tweenState.start) / tweenState.dur);
      var te = 1 - Math.pow(1 - tp, 3);
      totalMinutes = tweenState.from + tweenState.delta * te;
      if (tp >= 1) tweenState = null;
    } else if (playing) {
      totalMinutes += timeDirection * dt * 8;
    }
    drawScene();
    if (!reducedMotion) requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Clock Controls
  const toggleBtn = document.getElementById('cycle-toggle');
  const cycleLabel = document.getElementById('cycle-label');
  toggleBtn.addEventListener('click', () => {
    playing = !playing;
    cycleLabel.textContent = playing ? 'PAUSE' : 'PLAY';
  });

  const directionBtn = document.getElementById('direction-toggle');
  const directionLabel = document.getElementById('direction-label');
  if (directionBtn) {
    directionBtn.addEventListener('click', () => {
      timeDirection = -timeDirection;
        directionLabel.textContent = timeDirection === 1 ? 'FWD' : 'REV';
    });
  }

  document.getElementById('time-slider').addEventListener('input', (e) => {
    tweenState = null;
    const targetMin = Number(e.target.value);
    const currentMin = getTimeOfDay();
    totalMinutes += (targetMin - currentMin);
    drawScene();
  });

  document.querySelectorAll('.time-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      var targetMin = Number(btn.getAttribute('data-time'));
      var delta = targetMin - getTimeOfDay();
      if (delta > 720) delta -= 1440;
      if (delta < -720) delta += 1440;
      if (flashReduced) {
        tweenState = null;
        totalMinutes += delta;
        drawScene();
      } else {
        tweenState = { from: totalMinutes, delta: delta, start: performance.now(), dur: 1600 };
      }
    });
  });
    if (reducedMotion) {
      playing = false;
      toggleBtn.hidden = true;
      if (directionBtn) directionBtn.hidden = true;
      drawScene();
    }
  }
  /* 4b. Framed zoomed house (inner pages)
     The framed picture on each topic page is a zoomed crop of the same
     canvas house from the landing island (shared drawHouse), sitting on
     grass with rising chimney smoke, drifting clouds, and a neighbouring
     house cropped at the edge. Decorative; pauses off-screen, via its
     button, and under reduced motion. */
  function initHouseScenes() {
    var HOUSES = {
      material: { id: 'material', x: 62, y: 92, w: 34, h: 20, wall: '#4F466B', roof: '#3B6E8C', roofDark: '#264B63', chimneyX: 68, sky: ['#3B1E4C', '#8B446E', '#D98A7A'], neighbor: 'spiritual', dir: 1, scale: 3.4, cy: 112 },
      spiritual: { id: 'spiritual', x: 106, y: 92, w: 34, h: 20, wall: '#5A4A63', roof: '#B85D3B', roofDark: '#823D24', chimneyX: 112, sky: ['#8B446E', '#D98A7A', '#F2C79A'], neighbor: 'material', dir: -1, scale: 3.4, cy: 112 },
      filipino: { id: 'filipino', x: 150, y: 92, w: 34, h: 20, wall: '#4B3E5E', roof: '#C98A33', roofDark: '#8C5C1C', chimneyX: 156, sky: ['#7FB2DC', '#B0D2EC', '#E8F3FB'], neighbor: 'spiritual', dir: -1, scale: 3.4, cy: 112, stars: false },
      meaning: { id: 'meaning', x: 194, y: 92, w: 34, h: 20, wall: '#55504A', roof: '#2E7F82', roofDark: '#1F5C5F', chimneyX: 200, sky: ['#24152A', '#3B1E4C', '#8B446E'], neighbor: 'filipino', dir: -1, scale: 3.4, cy: 112 },
      castle: { id: 'castle', x: 140, y: 52, w: 40, h: 36, wall: '#6E648A', roof: '#2B7A78', roofDark: '#1F5C5F', chimneyX: 0, isTower: true, sky: ['#140F23', '#24152A', '#3B1E4C'], neighbor: 'meaning', dir: -1, scale: 2.4, cy: 112 },
    };
    var FLOWERS = [[36, 166], [88, 176], [150, 162], [214, 174], [272, 164], [120, 184], [250, 184]];

    document.querySelectorAll('.building-mark[data-building]').forEach(function (mark) {
      var canvas = mark.querySelector('.house-canvas');
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      if (!ctx) return;
      var cfg = HOUSES[mark.getAttribute('data-building')];
      if (!cfg) return;
      var btn = mark.querySelector('.house-pause');
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var playing = !reduced;
      var inView = true;
      var rafId = null;
      var t0 = performance.now();

      function draw(now) {
        var t = (now - t0) / 1000;
        var sky = ctx.createLinearGradient(0, 0, 0, 190);
        sky.addColorStop(0, cfg.sky[0]);
        sky.addColorStop(0.62, cfg.sky[1]);
        sky.addColorStop(1, cfg.sky[2]);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, 320, 190);

        if (cfg.stars !== false) {
          ctx.fillStyle = 'rgba(252,243,204,0.8)';
          for (var i = 0; i < 16; i++) {
            ctx.fillRect((i * 47 + 13) % 320, (i * 29 + 7) % 70, 2, 2);
          }
        }

        // Drifting stepped clouds
        ctx.fillStyle = cfg.stars === false ? 'rgba(255,255,255,0.5)' : 'rgba(252,243,204,0.28)';
        var cloudX = ((30 + t * 6) % 380) - 40;
        ctx.fillRect(cloudX, 26, 44, 5);
        ctx.fillRect(cloudX + 8, 21, 28, 5);
        var cloudX2 = ((190 + t * 4) % 380) - 40;
        ctx.fillRect(cloudX2, 44, 30, 4);
        ctx.fillRect(cloudX2 + 6, 40, 18, 4);

        // Distant islet, top-right
        ctx.fillStyle = '#316949';
        ctx.fillRect(270, 38, 36, 5);
        ctx.fillStyle = '#2B223B';
        ctx.fillRect(276, 43, 24, 4);
        ctx.fillRect(284, 47, 10, 3);

        // Grass plateau the house sits on
        ctx.fillStyle = '#1E4D35';
        ctx.fillRect(0, 150, 320, 40);
        ctx.fillStyle = '#316949';
        ctx.fillRect(0, 136, 320, 18);
        ctx.fillStyle = '#4A8261';
        ctx.fillRect(0, 136, 320, 5);
        ctx.fillStyle = '#99D4AD';
        ctx.fillRect(24, 136, 26, 2);
        ctx.fillRect(232, 136, 34, 2);

        var cx = cfg.x + cfg.w / 2;
        var cyCfg = cfg.y + cfg.h / 2;
        if (cfg.isTower) {
          // Whole castle keep, zoomed: three towers, roofs, flags, gate
          drawHouse(ctx, { id: 'meaning', x: 292, y: 100, w: 34, h: 20, wall: '#55504A', roof: '#2E7F82', roofDark: '#1F5C5F', chimneyX: 297 }, { glow: 0.85 });
          // Scale the whole keep up around its base so all three towers fill the frame
          ctx.save();
          ctx.translate(160, 150);
          ctx.scale(1.35, 1.35);
          ctx.translate(-160, -154);
          ctx.fillStyle = '#5B5273';
          ctx.fillRect(96, 96, 128, 58);              // base wall
          ctx.fillStyle = '#241B33';
          ctx.fillRect(152, 124, 16, 30);             // gate
          ctx.fillStyle = '#6E648A';
          ctx.fillRect(84, 84, 30, 70);               // left tower
          ctx.fillRect(206, 84, 30, 70);              // right tower
          ctx.fillRect(142, 64, 36, 90);              // main tower
          ctx.fillStyle = '#2B7A78';
          ctx.fillRect(80, 78, 38, 7); ctx.fillRect(84, 71, 30, 6);    // left roof
          ctx.fillRect(202, 78, 38, 7); ctx.fillRect(206, 71, 30, 6);  // right roof
          ctx.fillRect(138, 57, 44, 8); ctx.fillRect(144, 49, 32, 7);  // main roof
          // flags on all three towers
          ctx.fillStyle = '#FFE081';
          [[99, 71, 0], [160, 49, 1], [221, 71, 2]].forEach(function (f) {
            var wave = Math.floor((t * 2 + f[2]) % 2);
            ctx.fillRect(f[0], f[1] - 8, 1, 8);
            ctx.fillRect(f[0] + 1, f[1] - 8 + wave, 9, 3);
          });
          // lit windows with a gentle deterministic flicker
          [[94, 96], [112, 110], [214, 96], [232, 110], [154, 80], [170, 96], [160, 112]].forEach(function (win, i) {
            ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 3 + i * 1.7);
            ctx.fillStyle = '#FFE081';
            ctx.fillRect(win[0], win[1], 4, 6);
          });
          ctx.globalAlpha = 1;
          ctx.restore();
        } else {
          // Zoomed house: same drawHouse as the island, scaled around its centre
          ctx.save();
          ctx.translate(160, cfg.cy);
          ctx.scale(cfg.scale, cfg.scale);
          ctx.translate(-cx, -cyCfg);
          if (cfg.neighbor && HOUSES[cfg.neighbor]) {
            ctx.globalAlpha = 0.55;
            var neighborCfg = Object.assign({}, HOUSES[cfg.neighbor], { x: cfg.x + cfg.dir * 44 });
            drawHouse(ctx, neighborCfg, { glow: 0.85 });
            ctx.globalAlpha = 1;
          }
          drawHouse(ctx, cfg, { glow: 0.9 });
          ctx.restore();
        }

        // Chimney smoke rising from the zoomed house
        if (cfg.chimneyX) {
          var chimX = 160 + (cfg.chimneyX - cx) * cfg.scale;
          var chimY = cfg.cy + ((cfg.y - 9) - cyCfg) * cfg.scale;
          for (var s = 0; s < 14; s++) {
            var age = (t * 7 + s * 6) % 84;
            var sx = Math.round(chimX + age * 0.32 + Math.sin(age * 0.2 + s) * 2);
            var sy = Math.round(chimY - age * 0.55);
            if (sy < 2) continue;
            ctx.fillStyle = 'rgba(235,230,240,' + Math.max(0, 0.72 - age / 120) + ')';
            var puff = age < 32 ? 3 : 4;
            ctx.fillRect(sx, sy, puff, puff);
          }
        }

        // Foreground flowers swaying gently
        FLOWERS.forEach(function (f, i) {
          var sway = Math.round(Math.sin(t * 2 + i * 1.7) * 1.5);
          ctx.fillStyle = '#99D4AD';
          ctx.fillRect(f[0] + sway, f[1] - 6, 2, 7);
          ctx.fillStyle = i % 2 ? '#F5E171' : '#F2C79A';
          ctx.fillRect(f[0] - 1 + sway, f[1] - 10, 4, 4);
        });
      }

      function frame(now) {
        if (!playing || !inView) return;
        draw(now);
        rafId = requestAnimationFrame(frame);
      }

      if (btn) {
        btn.hidden = reduced;
        btn.addEventListener('click', function () {
          playing = !playing;
          btn.textContent = playing ? '❚❚' : '▶';
          btn.setAttribute('aria-pressed', String(!playing));
          btn.setAttribute('aria-label', playing ? 'Pause house animation' : 'Play house animation');
          if (playing) {
            t0 = performance.now();
            rafId = requestAnimationFrame(frame);
          } else {
            if (rafId) cancelAnimationFrame(rafId);
            draw(performance.now());
          }
        });
      }

      if (reduced) {
        draw(performance.now());
        return;
      }

      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            inView = entry.isIntersecting;
            if (inView && playing) {
              if (rafId) cancelAnimationFrame(rafId);
              rafId = requestAnimationFrame(frame);
            } else if (rafId) {
              cancelAnimationFrame(rafId);
            }
          });
        }, { rootMargin: '120px' });
        io.observe(canvas);
      }
      rafId = requestAnimationFrame(frame);
    });
  }

  /* 5. Page transition
     Clicking an internal page link floods the screen with a gold
     checkerboard, swaps to the night background with a "Now entering"
     caption, then navigates. Modified clicks (new tab/window), same-page
     anchors, external links, and reduced-motion users keep normal
     browser behaviour. Plain links always work if this script fails.
     ---------------------------------------------------------------------- */
  function initPageTransition() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var PAGE_TITLES = {
      "material-self.html": "Discover Yourself",
      "spiritual-self.html": "Know Your Values",
      "filipino-identity.html": "Embrace Your Roots",
      "meaning-of-life.html": "Find Your Purpose",
      "personal-development.html": "Level Up",
      "index.html": "The Town",
    };

    var overlay = document.createElement("div");
    overlay.className = "page-transition";
    overlay.setAttribute("aria-hidden", "true");

    var text = document.createElement("span");
    text.className = "page-transition__text";
    var label = document.createElement("span");
    label.className = "page-transition__label";
    label.textContent = "Now entering";
    var title = document.createElement("span");
    title.className = "page-transition__title";
    text.appendChild(label);
    text.appendChild(title);
    overlay.appendChild(text);
    document.body.appendChild(overlay);

    var navigating = false;

    document.addEventListener("click", function (event) {
      if (navigating || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!event.target || typeof event.target.closest !== "function") return;

      var link = event.target.closest("a[href]");
      if (!link) return;

      var href = link.getAttribute("href") || "";
      if (href.charAt(0) === "#" || href.indexOf(".html") === -1) return;
      if (/^(https?:)?\/\//i.test(href) || /^(mailto:|tel:)/i.test(href)) return;

      // Let same-page anchors (e.g. index.html#sections) scroll normally.
      try {
        var dest = new URL(link.href, window.location.href);
        if (dest.pathname === window.location.pathname && dest.hash) return;
      } catch (error) {
        return;
      }

      event.preventDefault();
      navigating = true;

      var file = href.split("#")[0].split("/").pop();
      title.textContent =
        PAGE_TITLES[file] ||
        link.textContent.trim().replace(/\s+/g, " ").slice(0, 60) ||
        "LEVEL UP YOUR SELF";

      overlay.classList.add("is-active");
      window.setTimeout(function () {
        overlay.classList.add("is-cover");
      }, 340);
      window.setTimeout(function () {
        window.location.href = link.href;
      }, 560);
    });

    // Coming back (e.g. browser Back) should never leave the overlay up.
    window.addEventListener("pageshow", function () {
      navigating = false;
      overlay.classList.remove("is-active", "is-cover");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initChoiceForms();
    initPlanner();
    initIsland();
    initHouseScenes();
    initPageTransition();
  });
})();
