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

  /* Gapless ambient music loop factory (used for Night & Dusk BGM)
     Plays an audio file in a gapless loop at lowered volume.
     Uses Web Audio API for a sample-accurate seamless loop,
     and falls back gracefully to HTML5 <audio> when opened via file://.
     ---------------------------------------------------------------------- */
  function createAmbientLoop(src, targetVolume) {
    var SRC = src;
    var TARGET_VOLUME = targetVolume;
    var FADE_IN_SEC = 0.8;
    var FADE_OUT_SEC = 0.55;

    var active = false;
    var usingFallback = false;
    var unlockBound = false;

    // Web Audio state
    var audioCtx = null;
    var gainNode = null;
    var sourceNode = null;
    var decodedBuffer = null;
    var loopStart = 0;
    var loopEnd = 0;
    var loadingBuffer = false;
    var stopTimer = null;

    // HTML5 <audio> fallback state
    var fallbackAudio = null;
    var fallbackFadeRaf = null;
    var fallbackLoopGuardBound = false;

    function trimBufferBounds(buffer) {
      var sr = buffer.sampleRate;
      var len = buffer.length;
      var ch0 = buffer.getChannelData(0);
      var ch1 = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : ch0;
      var threshold = 0.004;
      var startIdx = 0;
      var endIdx = len - 1;

      while (startIdx < len && Math.abs(ch0[startIdx]) < threshold && Math.abs(ch1[startIdx]) < threshold) {
        startIdx++;
      }
      while (endIdx > startIdx && Math.abs(ch0[endIdx]) < threshold && Math.abs(ch1[endIdx]) < threshold) {
        endIdx--;
      }

      if (endIdx - startIdx < sr * 0.5) {
        return { start: 0, end: buffer.duration };
      }
      return { start: startIdx / sr, end: endIdx / sr };
    }

    function ensureAudioCtx() {
      if (audioCtx) return audioCtx;
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtx = new Ctx();
        gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.connect(audioCtx.destination);
      } catch (error) {
        audioCtx = null;
      }
      return audioCtx;
    }

    function startWebAudioLoop() {
      if (!active || !audioCtx || !decodedBuffer || !gainNode) return;
      if (stopTimer) {
        window.clearTimeout(stopTimer);
        stopTimer = null;
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(function () {
          bindUnlock();
        });
      }

      if (!sourceNode) {
        try {
          sourceNode = audioCtx.createBufferSource();
          sourceNode.buffer = decodedBuffer;
          sourceNode.loop = true;
          sourceNode.loopStart = loopStart;
          sourceNode.loopEnd = loopEnd;
          sourceNode.connect(gainNode);
          sourceNode.start(0, loopStart);
        } catch (error) {
          sourceNode = null;
          switchToFallback();
          return;
        }
      }

      var now = audioCtx.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(gainNode.gain.value, now);
      gainNode.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SEC);
    }

    function stopWebAudioLoop() {
      if (!audioCtx || !gainNode || !sourceNode) return;
      if (stopTimer) {
        window.clearTimeout(stopTimer);
        stopTimer = null;
      }
      var now = audioCtx.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(gainNode.gain.value, now);
      gainNode.gain.linearRampToValueAtTime(0, now + FADE_OUT_SEC);

      var oldSource = sourceNode;
      stopTimer = window.setTimeout(function () {
        if (active) return;
        try {
          oldSource.stop();
          oldSource.disconnect();
        } catch (error) {
          /* ignore */
        }
        if (sourceNode === oldSource) sourceNode = null;
        stopTimer = null;
      }, Math.round(FADE_OUT_SEC * 1000) + 60);
    }

    function ensureFallbackAudio() {
      if (fallbackAudio) return fallbackAudio;
      try {
        fallbackAudio = new Audio(SRC);
        fallbackAudio.loop = true;
        fallbackAudio.preload = "auto";
        fallbackAudio.volume = 0;
      } catch (error) {
        fallbackAudio = null;
      }
      return fallbackAudio;
    }

    function fadeFallback(targetVol, durationMs, pauseOnEnd) {
      if (!fallbackAudio) return;
      if (fallbackFadeRaf) {
        window.cancelAnimationFrame(fallbackFadeRaf);
        fallbackFadeRaf = null;
      }
      var startVol = fallbackAudio.volume;
      var startTs = null;

      function step(ts) {
        if (!fallbackAudio) return;
        if (startTs === null) startTs = ts;
        var p = Math.min(1, (ts - startTs) / durationMs);
        fallbackAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
        if (p < 1) {
          fallbackFadeRaf = window.requestAnimationFrame(step);
        } else {
          fallbackFadeRaf = null;
          if (pauseOnEnd && !active) {
            try {
              fallbackAudio.pause();
            } catch (error) {
              /* ignore */
            }
          }
        }
      }

      fallbackFadeRaf = window.requestAnimationFrame(step);
    }

    function startFallbackLoop() {
      if (!active) return;
      var audio = ensureFallbackAudio();
      if (!audio) return;
      try {
        var playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(function () {
              if (active) fadeFallback(TARGET_VOLUME, FADE_IN_SEC * 1000, false);
            })
            .catch(function () {
              bindUnlock();
            });
        } else {
          fadeFallback(TARGET_VOLUME, FADE_IN_SEC * 1000, false);
        }
      } catch (error) {
        bindUnlock();
      }
    }

    function stopFallbackLoop() {
      if (!fallbackAudio) return;
      fadeFallback(0, FADE_OUT_SEC * 1000, true);
    }

    function switchToFallback() {
      usingFallback = true;
      if (active) startFallbackLoop();
    }

    function loadAndStart() {
      if (usingFallback) {
        startFallbackLoop();
        return;
      }
      var ctx = ensureAudioCtx();
      if (!ctx || typeof window.fetch !== "function") {
        switchToFallback();
        return;
      }
      if (decodedBuffer) {
        startWebAudioLoop();
        return;
      }
      if (loadingBuffer) return;
      loadingBuffer = true;

      window
        .fetch(SRC)
        .then(function (res) {
          if (!res.ok) throw new Error("Audio load failed");
          return res.arrayBuffer();
        })
        .then(function (arrayBuf) {
          return ctx.decodeAudioData(arrayBuf);
        })
        .then(function (buffer) {
          loadingBuffer = false;
          decodedBuffer = buffer;
          var bounds = trimBufferBounds(buffer);
          loopStart = bounds.start;
          loopEnd = bounds.end;
          if (active) startWebAudioLoop();
        })
        .catch(function () {
          loadingBuffer = false;
          switchToFallback();
        });
    }

    function onUserUnlock() {
      if (!active) return;
      if (!usingFallback && audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().then(function () {
          if (active) loadAndStart();
        }).catch(function () {
          /* ignore */
        });
      } else {
        loadAndStart();
      }
    }

    function bindUnlock() {
      if (unlockBound) return;
      unlockBound = true;
      var events = ["pointerdown", "click", "keydown", "touchstart"];
      function handle() {
        events.forEach(function (ev) {
          window.removeEventListener(ev, handle, true);
        });
        unlockBound = false;
        onUserUnlock();
      }
      events.forEach(function (ev) {
        window.addEventListener(ev, handle, { capture: true, passive: true });
      });
    }

    return {
      setActive: function (shouldPlay) {
        var next = Boolean(shouldPlay);
        if (next === active) return;
        active = next;
        if (active) {
          bindUnlock();
          loadAndStart();
        } else if (usingFallback) {
          stopFallbackLoop();
        } else {
          stopWebAudioLoop();
        }
      },
    };
  }

  var nightAmbience = createAmbientLoop("assets/media/night-theme.wav", 0.08);
  var dawnAmbience = createAmbientLoop("assets/media/dawn-theme.mp3", 0.14);
  var noonAmbience = createAmbientLoop("assets/media/noon-theme.mp3", 0.14);
  var duskAmbience = createAmbientLoop("assets/media/dusk-theme.mp3", 0.14);

  /* Fast-forward tree easter egg music controller
     Plays assets/media/easter-egg-time.mp3 whenever the left-islet tree
     fast-forward mode is active, and stops cleanly when turned off.
     ---------------------------------------------------------------------- */
  var fastForwardMusic = (function () {
    var SRC = "assets/media/easter-egg-time.mp3";
    var VOLUME = 0.18;
    var active = false;
    var audio = null;

    function createAudio() {
      try {
        var el = new Audio(SRC);
        el.loop = true;
        el.preload = "auto";
        el.volume = VOLUME;
        el.addEventListener("canplay", function () {
          if (active && el.paused) {
            try {
              var retry = el.play();
              if (retry && typeof retry.catch === "function") {
                retry.catch(function () {});
              }
            } catch (error) {
              /* ignore */
            }
          }
        });
        return el;
      } catch (error) {
        return null;
      }
    }

    // Preload immediately on homepage so clicking the tree plays without delay
    if (document.getElementById("island-canvas") || document.readyState === "loading") {
      audio = createAudio();
    }

    function ensureAudio() {
      if (!audio) audio = createAudio();
      return audio;
    }

    return {
      setActive: function (shouldPlay) {
        var next = Boolean(shouldPlay);
        if (next === active) return;
        active = next;
        if (active) {
          var el = ensureAudio();
          if (!el) return;
          try {
            if (el.readyState >= 1 && el.currentTime > 0) {
              el.currentTime = 0;
            }
          } catch (error) {
            /* ignore seek errors before metadata is loaded */
          }
          try {
            var p = el.play();
            if (p && typeof p.catch === "function") {
              p.catch(function () {});
            }
          } catch (error) {
            /* ignore playback errors */
          }
        } else if (audio) {
          try {
            audio.pause();
            if (audio.readyState >= 1) {
              audio.currentTime = 0;
            }
          } catch (error) {
            /* ignore */
          }
        }
      },
    };
  })();

  var sharedHoveredBuilding = null;

  function drawHouse(ctx, cfg, sky) {
    const { id, x, y, w, h, style } = cfg;
    const isHover = sharedHoveredBuilding === id;
    const isLit = isHover || sky.glow > 0.25;
    const animT = (sky && typeof sky.t === 'number') ? sky.t : 0;

    // Soft ambient warm light spill on grass at dusk, night, or hover
    if (isLit && !cfg.sprite) {
      ctx.save();
      ctx.fillStyle = isHover ? 'rgba(255, 224, 129, 0.24)' : 'rgba(255, 214, 112, 0.14)';
      ctx.fillRect(x - 3, y + h - 3, w + 6, 5);
      ctx.restore();
    }

    // Ground shadow
    if (!cfg.sprite) {
      ctx.fillStyle = 'rgba(18, 13, 30, 0.36)';
      ctx.fillRect(x - 1, y + h, w + 2, 2);
    }

    if (style === 'material') {
      // =====================================================================
      // 1. OBSERVATORY (Discover Yourself) — domed stone tower + brass telescope
      // =====================================================================

      // Upper stone drum behind balcony
      ctx.fillStyle = '#CFC3B0';
      ctx.fillRect(x + 6, y - 6, 22, 8);
      ctx.fillStyle = '#E6DCCB';
      ctx.fillRect(x + 6, y - 6, 4, 8);
      ctx.fillStyle = '#A69A87';
      ctx.fillRect(x + 24, y - 6, 4, 8);
      // Upper balcony arched door
      ctx.fillStyle = '#6B4229';
      ctx.fillRect(x + 14, y - 4, 6, 6);
      ctx.fillStyle = '#4A2B1A';
      ctx.fillRect(x + 15, y - 3, 4, 5);
      ctx.fillStyle = '#8C5A38';
      ctx.fillRect(x + 16, y - 3, 1, 5);

      // Observatory dome (stepped cream-stone hemisphere)
      ctx.fillStyle = '#8C5A38'; // wood/copper collar
      ctx.fillRect(x + 5, y - 7, 24, 2);
      ctx.fillStyle = '#B57A4B';
      ctx.fillRect(x + 6, y - 7, 10, 1);

      ctx.fillStyle = '#DDD2BE';
      ctx.fillRect(x + 6, y - 11, 22, 4);
      ctx.fillRect(x + 8, y - 14, 18, 3);
      ctx.fillRect(x + 11, y - 16, 12, 2);
      // Dome directional shading & rib seams
      ctx.fillStyle = '#F2EADA';
      ctx.fillRect(x + 7, y - 11, 4, 4);
      ctx.fillRect(x + 9, y - 14, 4, 3);
      ctx.fillRect(x + 12, y - 16, 3, 1);
      ctx.fillStyle = '#B3A691';
      ctx.fillRect(x + 24, y - 11, 4, 4);
      ctx.fillRect(x + 22, y - 14, 4, 3);
      ctx.fillStyle = '#9C8F7B';
      ctx.fillRect(x + 13, y - 15, 1, 8);
      ctx.fillRect(x + 19, y - 15, 1, 8);
      // Dark viewing slit on right side of dome
      ctx.fillStyle = '#2B2538';
      ctx.fillRect(x + 20, y - 14, 5, 7);
      ctx.fillStyle = '#433A54';
      ctx.fillRect(x + 21, y - 13, 2, 5);

      // Brass telescope extending up-right from dome slit
      ctx.fillStyle = '#8C5A1E';
      ctx.fillRect(x + 21, y - 12, 4, 2);
      ctx.fillRect(x + 24, y - 14, 4, 2);
      ctx.fillRect(x + 27, y - 16, 4, 2);
      ctx.fillStyle = '#D99B38';
      ctx.fillRect(x + 21, y - 13, 4, 2);
      ctx.fillRect(x + 24, y - 15, 4, 2);
      ctx.fillRect(x + 27, y - 17, 4, 2);
      ctx.fillStyle = '#F5CA6E';
      ctx.fillRect(x + 22, y - 14, 3, 1);
      ctx.fillRect(x + 25, y - 16, 3, 1);
      ctx.fillRect(x + 28, y - 18, 3, 1);
      // Telescope glass lens tip (subtle twinkle)
      const glint = Math.sin(animT * 3.2) > 0.4;
      ctx.fillStyle = glint ? '#E4FAFF' : '#7BCBE8';
      ctx.fillRect(x + 30, y - 18, 2, 2);

      // Lower stone tower body
      ctx.fillStyle = '#CFC3B0';
      ctx.fillRect(x + 2, y + 3, 30, 18);
      ctx.fillStyle = '#E6DCCB';
      ctx.fillRect(x + 2, y + 3, 5, 15);
      ctx.fillStyle = '#A69A87';
      ctx.fillRect(x + 27, y + 3, 5, 18);
      // Stone masonry accents
      ctx.fillStyle = '#B5A894';
      ctx.fillRect(x + 6, y + 7, 3, 1);
      ctx.fillRect(x + 24, y + 6, 3, 1);
      ctx.fillRect(x + 9, y + 16, 3, 1);
      // Stone foundation plinth
      ctx.fillStyle = '#7E756A';
      ctx.fillRect(x + 1, y + h - 3, 32, 3);
      ctx.fillStyle = '#9E9487';
      ctx.fillRect(x + 2, y + h - 3, 28, 1);
      ctx.fillStyle = '#59524A';
      ctx.fillRect(x + 1, y + h - 1, 32, 1);

      // Timber support posts & brackets
      ctx.fillStyle = '#6B4229';
      ctx.fillRect(x + 2, y + 3, 2, 16);
      ctx.fillRect(x + 10, y + 3, 2, 16);
      ctx.fillRect(x + 22, y + 3, 2, 16);
      ctx.fillRect(x + 30, y + 3, 2, 16);
      // Bracket shoulders under deck
      ctx.fillRect(x + 4, y + 4, 2, 2);
      ctx.fillRect(x + 28, y + 4, 2, 2);

      // Wooden wrap-around balcony deck & railing
      ctx.fillStyle = '#57331E';
      ctx.fillRect(x - 1, y + 3, w + 2, 1);
      ctx.fillStyle = '#8C5A38';
      ctx.fillRect(x - 1, y + 1, w + 2, 2);
      ctx.fillStyle = '#B0764C';
      ctx.fillRect(x, y + 1, w, 1);
      // Railing top bar + balusters
      ctx.fillStyle = '#6B4229';
      ctx.fillRect(x - 1, y - 2, w + 2, 1);
      ctx.fillStyle = '#9E6842';
      ctx.fillRect(x, y - 2, w, 1);
      ctx.fillStyle = '#6B4229';
      for (let rx = x; rx <= x + w - 1; rx += 3) {
        ctx.fillRect(rx, y - 1, 1, 2);
      }

      // Side arched windows
      const obsWin = isLit ? '#FFE081' : '#3C394E';
      const obsWinHi = isLit ? '#FFF6D1' : '#6A7B99';
      [x + 5, x + 25].forEach((wx) => {
        ctx.fillStyle = '#4A3A32';
        ctx.fillRect(wx, y + 10, 4, 6);
        ctx.fillRect(wx + 1, y + 9, 2, 1);
        ctx.fillStyle = obsWin;
        ctx.fillRect(wx + 1, y + 10, 2, 5);
        ctx.fillStyle = obsWinHi;
        ctx.fillRect(wx + 1, y + 10, 1, 2);
      });

      // Central arched wooden door + hanging lantern
      ctx.fillStyle = '#8E8373'; // stone arch frame
      ctx.fillRect(x + 12, y + 9, 10, 12);
      ctx.fillRect(x + 13, y + 8, 8, 1);
      ctx.fillStyle = '#7A4B2B';
      ctx.fillRect(x + 13, y + 10, 8, 11);
      ctx.fillRect(x + 14, y + 9, 6, 1);
      ctx.fillStyle = '#9C663F';
      ctx.fillRect(x + 14, y + 10, 2, 10);
      ctx.fillStyle = '#4A2B1A';
      ctx.fillRect(x + 17, y + 10, 1, 11);
      // Hanging lantern in door arch
      ctx.fillStyle = isLit ? '#FFE081' : '#B8C4D4';
      ctx.fillRect(x + 16, y + 11, 2, 2);
      if (isLit) {
        ctx.fillStyle = 'rgba(255, 224, 129, 0.35)';
        ctx.fillRect(x + 15, y + 10, 4, 4);
      }
      return;
    }

    if (style === 'spiritual') {
      // =====================================================================
      // 2. CHAPEL (Know Your Values) — stone sanctuary, bell tower & stained glass
      // =====================================================================

      // Main warm-stone chapel walls
      ctx.fillStyle = '#DFC8A0';
      ctx.fillRect(x + 1, y + 3, 32, 18);
      ctx.fillStyle = '#F0DFBE';
      ctx.fillRect(x + 1, y + 3, 4, 15);
      ctx.fillStyle = '#BD9F74';
      ctx.fillRect(x + 29, y + 3, 4, 18);
      // Stone foundation plinth
      ctx.fillStyle = '#8C8173';
      ctx.fillRect(x, y + h - 3, 34, 3);
      ctx.fillStyle = '#ABA092';
      ctx.fillRect(x + 1, y + h - 3, 30, 1);

      // Side wings terracotta roof
      ctx.fillStyle = '#C45B37';
      ctx.fillRect(x - 2, y, 38, 4);
      ctx.fillRect(x, y - 3, 34, 3);
      ctx.fillStyle = '#E07A52';
      ctx.fillRect(x, y - 3, 34, 1);
      ctx.fillRect(x + 2, y, 3, 2);
      ctx.fillRect(x + 28, y, 3, 2);
      ctx.fillStyle = '#8C3A20';
      ctx.fillRect(x - 2, y + 3, 38, 1);

      // Central gabled stone front
      ctx.fillStyle = '#E6D0AA';
      ctx.fillRect(x + 9, y - 2, 16, 23);
      ctx.fillRect(x + 11, y - 5, 12, 3);
      ctx.fillRect(x + 14, y - 7, 6, 2);
      ctx.fillStyle = '#F5E5C6';
      ctx.fillRect(x + 9, y - 1, 2, 19);
      ctx.fillStyle = '#C9AD82';
      ctx.fillRect(x + 23, y - 1, 2, 19);
      // Central gable terracotta roof trim
      ctx.fillStyle = '#C45B37';
      ctx.fillRect(x + 8, y - 2, 3, 2);
      ctx.fillRect(x + 10, y - 5, 3, 3);
      ctx.fillRect(x + 12, y - 7, 4, 2);
      ctx.fillRect(x + 15, y - 9, 4, 2);
      ctx.fillRect(x + 18, y - 7, 4, 2);
      ctx.fillRect(x + 21, y - 5, 3, 3);
      ctx.fillRect(x + 23, y - 2, 3, 2);
      ctx.fillStyle = '#E07A52';
      ctx.fillRect(x + 15, y - 9, 4, 1);

      // Belfry / Bell Tower & Cross
      ctx.fillStyle = '#DFC8A0';
      ctx.fillRect(x + 13, y - 14, 8, 6);
      ctx.fillStyle = '#2B2336'; // arched bell opening
      ctx.fillRect(x + 15, y - 13, 4, 5);
      // Golden bell (subtle sway when animated)
      const bellShift = Math.round(Math.sin(animT * 2.4) * 0.6);
      ctx.fillStyle = '#E8B84B';
      ctx.fillRect(x + 16 + bellShift, y - 12, 2, 3);
      ctx.fillStyle = '#FFE081';
      ctx.fillRect(x + 16 + bellShift, y - 12, 1, 2);
      // Belfry roof cap
      ctx.fillStyle = '#C45B37';
      ctx.fillRect(x + 12, y - 15, 10, 2);
      ctx.fillRect(x + 14, y - 17, 6, 2);
      ctx.fillStyle = '#E07A52';
      ctx.fillRect(x + 14, y - 17, 6, 1);
      // Cross on top
      ctx.fillStyle = '#F5E0A3';
      ctx.fillRect(x + 16, y - 21, 2, 4);
      ctx.fillRect(x + 15, y - 20, 4, 1);

      // Circular stained-glass rose window in central gable
      ctx.fillStyle = '#5E534A';
      ctx.fillRect(x + 14, y - 4, 6, 6);
      ctx.fillStyle = isLit ? '#FFE081' : '#8EC5DE';
      ctx.fillRect(x + 15, y - 3, 4, 4);
      ctx.fillStyle = isLit ? '#F27D52' : '#C97A5B';
      ctx.fillRect(x + 16, y - 3, 2, 1);
      ctx.fillRect(x + 16, y, 2, 1);
      ctx.fillStyle = isLit ? '#72D4E8' : '#5E99B5';
      ctx.fillRect(x + 15, y - 2, 1, 2);
      ctx.fillRect(x + 18, y - 2, 1, 2);

      // Side arched stained-glass windows
      [x + 3, x + 27].forEach((wx) => {
        ctx.fillStyle = '#6E6258';
        ctx.fillRect(wx, y + 8, 4, 7);
        ctx.fillRect(wx + 1, y + 7, 2, 1);
        ctx.fillStyle = isLit ? '#FFE081' : '#7CB8D4';
        ctx.fillRect(wx + 1, y + 8, 2, 6);
        ctx.fillStyle = isLit ? '#F28B50' : '#D48C66';
        ctx.fillRect(wx + 1, y + 10, 2, 2);
        ctx.fillStyle = isLit ? '#76D9D2' : '#5C9EA6';
        ctx.fillRect(wx + 1, y + 12, 2, 2);
      });

      // Arched wooden double doors + mini gable + stone steps
      ctx.fillStyle = '#C45B37';
      ctx.fillRect(x + 12, y + 8, 10, 2);
      ctx.fillRect(x + 14, y + 6, 6, 2);
      ctx.fillStyle = '#6B4229';
      ctx.fillRect(x + 13, y + 10, 8, 9);
      ctx.fillStyle = '#8C5A38';
      ctx.fillRect(x + 14, y + 11, 2, 8);
      ctx.fillRect(x + 18, y + 11, 2, 8);
      ctx.fillStyle = '#3D2316';
      ctx.fillRect(x + 17, y + 10, 1, 9);
      // Stone steps
      ctx.fillStyle = '#B8AEA0';
      ctx.fillRect(x + 12, y + h - 2, 10, 2);
      ctx.fillStyle = '#D9D0C3';
      ctx.fillRect(x + 13, y + h - 2, 8, 1);

      // Wall lantern left of door
      ctx.fillStyle = isLit ? '#FFE081' : '#9EB4C7';
      ctx.fillRect(x + 10, y + 11, 2, 2);
      if (isLit) {
        ctx.fillStyle = 'rgba(255, 224, 129, 0.35)';
        ctx.fillRect(x + 9, y + 10, 4, 4);
      }

      // Creeping green ivy vine + base bushes
      ctx.fillStyle = '#4B824D';
      ctx.fillRect(x + 22, y + 2, 2, 2);
      ctx.fillRect(x + 23, y + 4, 2, 3);
      ctx.fillRect(x + 22, y + 7, 2, 3);
      ctx.fillRect(x + 23, y + 10, 2, 4);
      ctx.fillRect(x + 2, y + h - 4, 4, 2);
      ctx.fillRect(x + 28, y + h - 4, 4, 2);
      ctx.fillStyle = '#6BA665';
      ctx.fillRect(x + 23, y + 5, 1, 2);
      ctx.fillRect(x + 23, y + 11, 1, 2);
      ctx.fillRect(x + 3, y + h - 4, 2, 1);
      ctx.fillRect(x + 29, y + h - 4, 2, 1);
      return;
    }

    if (style === 'filipino') {
      // =====================================================================
      // 3. TRADITIONAL BAHAY KUBO (Embrace Your Roots) — nipa stilt house
      // =====================================================================

      // Grass tufts under stilts
      ctx.fillStyle = '#3B6E47';
      ctx.fillRect(x, y + h - 2, 34, 2);
      ctx.fillStyle = '#548F5C';
      ctx.fillRect(x + 2, y + h - 2, 4, 1);
      ctx.fillRect(x + 27, y + h - 2, 4, 1);

      // Raised bamboo stilts (haligi)
      [x + 3, x + 9, x + 17, x + 24, x + 30].forEach((sx) => {
        ctx.fillStyle = '#7A5A2A';
        ctx.fillRect(sx, y + 15, 2, 6);
        ctx.fillStyle = '#C9A055';
        ctx.fillRect(sx, y + 15, 1, 6);
      });

      // Horizontal bamboo floor deck beam
      ctx.fillStyle = '#7A5A2A';
      ctx.fillRect(x + 1, y + 14, 32, 2);
      ctx.fillStyle = '#D9B266';
      ctx.fillRect(x + 1, y + 14, 32, 1);

      // Woven sawali bamboo walls
      ctx.fillStyle = '#C9A35E';
      ctx.fillRect(x + 2, y + 2, 30, 12);
      ctx.fillStyle = '#E0BE79';
      ctx.fillRect(x + 2, y + 2, 4, 12);
      ctx.fillStyle = '#A37E40';
      ctx.fillRect(x + 28, y + 2, 4, 12);
      // Subtle woven sawali pattern & corner bamboo posts
      ctx.fillStyle = '#9E793B';
      for (let wy = y + 4; wy < y + 13; wy += 3) {
        ctx.fillRect(x + 4, wy, 26, 1);
      }
      ctx.fillStyle = '#7A5A2A';
      ctx.fillRect(x + 2, y + 2, 2, 12);
      ctx.fillRect(x + 12, y + 2, 1, 12);
      ctx.fillRect(x + 30, y + 2, 2, 12);

      // Left propped-open tukod window (bintana)
      ctx.fillStyle = '#3B281A';
      ctx.fillRect(x + 4, y + 5, 7, 5);
      if (isLit) {
        ctx.fillStyle = '#FFE081';
        ctx.fillRect(x + 5, y + 6, 5, 4);
        ctx.fillStyle = '#FFF6D1';
        ctx.fillRect(x + 6, y + 6, 2, 2);
      }
      // Propped-up awning flap + bamboo stick
      ctx.fillStyle = '#D9B266';
      ctx.fillRect(x + 3, y + 4, 8, 2);
      ctx.fillStyle = '#7A5A2A';
      ctx.fillRect(x + 4, y + 6, 1, 3); // tukod prop stick

      // Center open doorway
      ctx.fillStyle = '#3B281A';
      ctx.fillRect(x + 14, y + 5, 6, 9);
      if (isLit) {
        ctx.fillStyle = 'rgba(255, 224, 129, 0.55)';
        ctx.fillRect(x + 15, y + 6, 4, 8);
      }

      // Right capiz lattice window + bamboo porch railing
      ctx.fillStyle = '#5E4222';
      ctx.fillRect(x + 22, y + 5, 6, 5);
      ctx.fillStyle = isLit ? '#FFE081' : '#E8DFC5';
      ctx.fillRect(x + 23, y + 6, 4, 3);
      ctx.fillStyle = '#7A5A2A';
      ctx.fillRect(x + 25, y + 6, 1, 3);
      ctx.fillRect(x + 23, y + 7, 4, 1);
      // Bamboo porch railing on right
      ctx.fillStyle = '#D9B266';
      ctx.fillRect(x + 21, y + 10, 11, 1);
      ctx.fillStyle = '#8F6A30';
      for (let bx = x + 22; bx <= x + 30; bx += 2) {
        ctx.fillRect(bx, y + 11, 1, 3);
      }

      // Bamboo ladder (hagdan) leading down from doorway
      ctx.fillStyle = '#7A5A2A';
      ctx.fillRect(x + 15, y + 15, 1, 6);
      ctx.fillRect(x + 20, y + 15, 1, 6);
      ctx.fillStyle = '#E0BE79';
      ctx.fillRect(x + 15, y + 16, 6, 1);
      ctx.fillRect(x + 15, y + 18, 6, 1);
      ctx.fillRect(x + 15, y + 20, 6, 1);

      // Thatched nipa roof (pawid) with flared eaves & crossed ridge poles (palupo)
      ctx.fillStyle = '#856028'; // eave shadow on wall
      ctx.fillRect(x + 2, y + 2, 30, 2);
      ctx.fillStyle = '#B88B44';
      ctx.fillRect(x - 4, y - 1, 42, 4);
      ctx.fillRect(x - 2, y - 4, 38, 3);
      ctx.fillRect(x + 1, y - 7, 32, 3);
      ctx.fillRect(x + 4, y - 10, 26, 3);
      // Sunlit thatch streaks
      ctx.fillStyle = '#DEC078';
      ctx.fillRect(x + 4, y - 10, 26, 1);
      ctx.fillRect(x + 1, y - 6, 5, 2);
      ctx.fillRect(x + 10, y - 5, 4, 2);
      ctx.fillRect(x + 20, y - 6, 4, 2);
      ctx.fillRect(x - 2, y - 1, 4, 2);
      ctx.fillRect(x + 14, y - 1, 5, 2);
      // Jagged thatch fringe along bottom eave
      ctx.fillStyle = '#7D5822';
      for (let fx = x - 3; fx <= x + 35; fx += 3) {
        ctx.fillRect(fx, y + 2, 2, 2);
      }
      // Crossed bamboo ridge poles (palupo) sticking above peak
      ctx.fillStyle = '#E5C57A';
      [x + 7, x + 13, x + 20, x + 26].forEach((px) => {
        ctx.fillRect(px, y - 12, 1, 2);
        ctx.fillRect(px + 2, y - 12, 1, 2);
        ctx.fillStyle = '#7A5A2A';
        ctx.fillRect(px + 1, y - 11, 1, 1);
        ctx.fillStyle = '#E5C57A';
      });
      return;
    }

    // =====================================================================
    // 4. WORKSHOP (Find Your Purpose) — open timber craft shed + chimney
    // =====================================================================

    // Brick chimney behind roof ridge (right side)
    ctx.fillStyle = '#A8543A';
    ctx.fillRect(x + 24, y - 12, 5, 9);
    ctx.fillStyle = '#C97052';
    ctx.fillRect(x + 24, y - 12, 2, 9);
    ctx.fillStyle = '#52444C';
    ctx.fillRect(x + 23, y - 13, 7, 2);

    // Open-front recessed workshop interior
    ctx.fillStyle = isLit ? '#6E4B32' : '#4A3528';
    ctx.fillRect(x + 3, y + 2, 28, 19);
    ctx.fillStyle = isLit ? '#875D3E' : '#5C4332';
    ctx.fillRect(x + 5, y + 4, 14, 15);
    // Warm floor inside shed
    ctx.fillStyle = '#7A563A';
    ctx.fillRect(x + 3, y + h - 2, 28, 2);

    // Hanging tools on back wall (hammer, wrench, saw)
    ctx.fillStyle = '#2E211B';
    ctx.fillRect(x + 6, y + 6, 12, 1); // tool rail
    ctx.fillStyle = '#B8C4D4'; // steel tool heads / saw blade
    ctx.fillRect(x + 7, y + 7, 2, 2);
    ctx.fillRect(x + 11, y + 7, 1, 3);
    ctx.fillRect(x + 14, y + 7, 2, 4);
    ctx.fillStyle = '#C48A54'; // wooden handles
    ctx.fillRect(x + 7, y + 9, 1, 2);
    ctx.fillRect(x + 15, y + 6, 1, 2);

    // Wooden workbench inside left bay
    ctx.fillStyle = '#C48A54';
    ctx.fillRect(x + 6, y + 13, 12, 2);
    ctx.fillStyle = '#8C5A32';
    ctx.fillRect(x + 7, y + 15, 2, 6);
    ctx.fillRect(x + 15, y + 15, 2, 6);
    ctx.fillRect(x + 7, y + 18, 10, 1);

    // Anvil on tree stump + wooden barrel on right bay
    ctx.fillStyle = '#7A4E2D'; // stump
    ctx.fillRect(x + 22, y + 16, 4, 5);
    ctx.fillStyle = '#6E788A'; // anvil
    ctx.fillRect(x + 21, y + 14, 6, 2);
    ctx.fillStyle = '#A6B2C4';
    ctx.fillRect(x + 22, y + 14, 4, 1);
    // Wooden barrel
    ctx.fillStyle = '#9C6638';
    ctx.fillRect(x + 27, y + 14, 4, 7);
    ctx.fillStyle = '#3B3038';
    ctx.fillRect(x + 27, y + 15, 4, 1);
    ctx.fillRect(x + 27, y + 19, 4, 1);

    // Timber frame posts & top beam
    ctx.fillStyle = '#6E4427';
    ctx.fillRect(x + 2, y + 2, 2, 19);
    ctx.fillRect(x + 19, y + 2, 2, 19);
    ctx.fillRect(x + 30, y + 2, 2, 19);
    ctx.fillRect(x + 2, y + 2, 30, 2);
    ctx.fillStyle = '#96613B';
    ctx.fillRect(x + 2, y + 2, 1, 19);
    ctx.fillRect(x + 19, y + 2, 1, 19);
    ctx.fillRect(x + 2, y + 2, 30, 1);

    // Terracotta pitched roof with front timber gable
    ctx.fillStyle = '#C45B37';
    ctx.fillRect(x - 3, y - 1, 40, 4);
    ctx.fillRect(x - 1, y - 5, 36, 4);
    ctx.fillRect(x + 2, y - 8, 30, 3);
    ctx.fillRect(x + 5, y - 10, 24, 2);
    ctx.fillStyle = '#E07A52';
    ctx.fillRect(x + 5, y - 10, 24, 1);
    ctx.fillRect(x + 15, y - 6, 4, 2);
    ctx.fillRect(x + 23, y - 3, 4, 2);
    ctx.fillStyle = '#8C3A20';
    ctx.fillRect(x - 3, y + 2, 40, 1);
    // Front wooden gable truss on left half
    ctx.fillStyle = '#8C5A32';
    ctx.fillRect(x + 4, y - 3, 14, 5);
    ctx.fillRect(x + 7, y - 6, 8, 3);
    ctx.fillStyle = '#59361D';
    ctx.fillRect(x + 6, y - 2, 10, 3);
    ctx.fillStyle = '#B07648';
    ctx.fillRect(x + 10, y - 5, 2, 6);

    // Hanging glowing lantern on left outer bracket
    ctx.fillStyle = '#2B2230';
    ctx.fillRect(x - 1, y + 4, 3, 1);
    ctx.fillRect(x - 1, y + 5, 1, 1);
    ctx.fillStyle = isLit ? '#FFE081' : '#8FAFD0';
    ctx.fillRect(x - 2, y + 6, 3, 3);
    if (isLit) {
      ctx.fillStyle = '#FFF7D6';
      ctx.fillRect(x - 1, y + 7, 1, 1);
      ctx.fillStyle = 'rgba(255, 224, 129, 0.35)';
      ctx.fillRect(x - 3, y + 5, 5, 5);
    }
  }

  /* Shared pixel-art cloud & sky utilities
     Referenced from assets/color pallet/clouds.png, clouds2.png, clouds3.png, clouds4.png.
     Pre-bakes integer-pixel rounded cloud sprites with 4-tone directional shading
     (rim, hi, mid, low) into horizontal spans for crisp pixel art at 60fps. */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function lerpRgbArr(c1, c2, t) {
    return [
      Math.round(lerp(c1[0], c2[0], t)),
      Math.round(lerp(c1[1], c2[1], t)),
      Math.round(lerp(c1[2], c2[2], t))
    ];
  }
  function rgbStr(c, a) {
    return a === undefined ? `rgb(${c[0]},${c[1]},${c[2]})` : `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  }
  function lerpPalette(p1, p2, t) {
    return p1.map((c, i) => lerpRgbArr(c, p2[i], t));
  }
  function lerpCloudPalette(c1, c2, t) {
    return {
      rim: lerpRgbArr(c1.rim, c2.rim, t),
      hi: lerpRgbArr(c1.hi, c2.hi, t),
      mid: lerpRgbArr(c1.mid, c2.mid, t),
      low: lerpRgbArr(c1.low, c2.low, t)
    };
  }

  function buildCloudSprite(spec) {
    var w = spec.w;
    var h = spec.h;
    var grid = new Uint8Array(w * h);
    var baseY = spec.baseY !== undefined ? spec.baseY : h - 1;
    var lobes = spec.lobes || [];
    var tails = spec.tails || [];
    var streaks = spec.streaks || [];
    var swirls = spec.swirls || [];

    // 1. Rasterize silhouette (1 = filled)
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var inside = false;
        // Organic 1px bottom irregularity near baseY
        var localBase = baseY + ((x * 7 + 3) % 5 === 0 ? 1 : 0);
        if (y <= localBase) {
          for (var i = 0; i < lobes.length; i++) {
            var lb = lobes[i];
            var dx = (x - lb.cx) / lb.rx;
            var dy = (y - lb.cy) / lb.ry;
            if (dx * dx + dy * dy <= 1) {
              inside = true;
              break;
            }
          }
        }
        if (!inside) {
          for (var t = 0; t < tails.length; t++) {
            var tl = tails[t];
            if (x >= tl.x && x < tl.x + tl.w && y >= tl.y && y < tl.y + tl.h) {
              inside = true;
              break;
            }
          }
        }
        if (!inside) {
          for (var s = 0; s < streaks.length; s++) {
            var st = streaks[s];
            if (x >= st.x && x < st.x + st.w && y >= st.y && y < st.y + st.h) {
              inside = true;
              break;
            }
          }
        }
        if (inside) grid[y * w + x] = 1;
      }
    }

    // 2. Assign 4-tone pixel shading (1=low, 2=mid, 3=hi, 4=rim)
    // Light source: top-left (matching clouds.png, clouds2.png, clouds4.png)
    var shaded = new Uint8Array(w * h);
    for (var y2 = 0; y2 < h; y2++) {
      for (var x2 = 0; x2 < w; x2++) {
        var idx = y2 * w + x2;
        if (!grid[idx]) continue;

        // Check if pixel belongs only to a detached streak
        var isStreak = false;
        for (var sk = 0; sk < streaks.length; sk++) {
          var sr = streaks[sk];
          if (x2 >= sr.x && x2 < sr.x + sr.w && y2 >= sr.y && y2 < sr.y + sr.h) {
            isStreak = true;
            break;
          }
        }
        if (isStreak) {
          shaded[idx] = y2 % 2 === 0 ? 3 : 2;
          continue;
        }

        // Compute best directional light score among containing lobes
        var bestLight = -2;
        for (var li = 0; li < lobes.length; li++) {
          var l = lobes[li];
          var ldx = (x2 - l.cx) / l.rx;
          var ldy = (y2 - l.cy) / l.ry;
          var d2 = ldx * ldx + ldy * ldy;
          if (d2 <= 1.25) {
            // Top-left lit, bottom-right shaded
            var score = (-ldx * 0.45 - ldy * 0.85) + (1 - Math.min(1, d2)) * 0.25;
            if (score > bestLight) bestLight = score;
          }
        }

        var vRatio = y2 / Math.max(1, baseY);
        var emptyUp = y2 === 0 || !grid[(y2 - 1) * w + x2];
        var emptyLeft = x2 === 0 || !grid[y2 * w + (x2 - 1)];
        var emptyUpLeft = y2 === 0 || x2 === 0 || !grid[(y2 - 1) * w + (x2 - 1)];
        var emptyUp2 = y2 <= 1 || !grid[(y2 - 2) * w + x2];
        var emptyDown = y2 >= h - 1 || !grid[(y2 + 1) * w + x2];
        var emptyDown2 = y2 >= h - 2 || !grid[(y2 + 2) * w + x2];

        var tone = 3; // default sunlit body
        if (vRatio > 0.78 || emptyDown || (emptyDown2 && vRatio > 0.62) || bestLight < -0.22) {
          tone = 1; // deep underside shadow
        } else if (vRatio > 0.56 || bestLight < 0.16) {
          tone = 2; // soft mid-tone billow shadow
        } else {
          tone = 3; // bright lit body
        }

        // Creamy sunlit rim on top-left curves (signature of clouds.png & clouds4.png)
        if ((emptyUp || emptyLeft || emptyUpLeft || (emptyUp2 && bestLight > 0.42)) && vRatio < 0.7 && bestLight > 0.18) {
          tone = 4;
        }

        // Optional swirl curl shadow accent (echoing clouds.png curling wisps)
        for (var sw = 0; sw < swirls.length; sw++) {
          var swl = swirls[sw];
          var sdx = (x2 - swl.cx) / swl.rx;
          var sdy = (y2 - swl.cy) / swl.ry;
          var sd = sdx * sdx + sdy * sdy;
          if (sd <= 1 && sd >= 0.42 && sdy > -0.15) {
            tone = 1;
          }
        }

        shaded[idx] = tone;
      }
    }

    // 3. Optional horizontal mirror for organic variety
    if (spec.flip) {
      var mirrored = new Uint8Array(w * h);
      for (var my = 0; my < h; my++) {
        for (var mx = 0; mx < w; mx++) {
          mirrored[my * w + (w - 1 - mx)] = shaded[my * w + mx];
        }
      }
      shaded = mirrored;
    }

    // 4. Run-length encode horizontal spans by tone
    var spans = { 1: [], 2: [], 3: [], 4: [] };
    for (var sy = 0; sy < h; sy++) {
      var sx = 0;
      while (sx < w) {
        var tVal = shaded[sy * w + sx];
        if (!tVal) { sx++; continue; }
        var startX = sx;
        while (sx < w && shaded[sy * w + sx] === tVal) sx++;
        spans[tVal].push([startX, sy, sx - startX]);
      }
    }
    return { w: w, h: h, spans: spans };
  }

  function drawCloudSprite(ctx, x, y, sprite, palette, alpha) {
    var tones = [
      [1, palette.low],
      [2, palette.mid],
      [3, palette.hi],
      [4, palette.rim]
    ];
    for (var i = 0; i < tones.length; i++) {
      var list = sprite.spans[tones[i][0]];
      if (!list.length) continue;
      ctx.fillStyle = rgbStr(tones[i][1], alpha);
      for (var j = 0; j < list.length; j++) {
        var sp = list[j];
        ctx.fillRect(x + sp[0], y + sp[1], sp[2], 1);
      }
    }
  }

  // Varied pixel-art cloud archetypes inspired by clouds.png, clouds2.png, clouds3.png, clouds4.png
  var CLOUD_SPRITES = {
    // Towering dramatic cumulus (clouds2.png)
    tower: buildCloudSprite({
      w: 68, h: 42, baseY: 38,
      lobes: [
        { cx: 14, cy: 33, rx: 12, ry: 8 },
        { cx: 28, cy: 30, rx: 15, ry: 11 },
        { cx: 44, cy: 32, rx: 14, ry: 9 },
        { cx: 56, cy: 35, rx: 9, ry: 6 },
        { cx: 24, cy: 20, rx: 12, ry: 10 },
        { cx: 36, cy: 18, rx: 13, ry: 11 },
        { cx: 46, cy: 23, rx: 10, ry: 9 },
        { cx: 31, cy: 10, rx: 10, ry: 8 },
        { cx: 38, cy: 12, rx: 8, ry: 7 }
      ],
      tails: [
        { x: 2, y: 36, w: 62, h: 3 },
        { x: 0, y: 38, w: 66, h: 2 }
      ],
      streaks: [
        { x: 56, y: 9, w: 7, h: 2 },
        { x: 60, y: 7, w: 5, h: 2 },
        { x: 52, y: 14, w: 5, h: 2 },
        { x: 4, y: 20, w: 5, h: 2 }
      ]
    }),
    // Fluffy twilight cumulus (clouds4.png main cloud)
    fluffy: buildCloudSprite({
      w: 58, h: 26, baseY: 23,
      lobes: [
        { cx: 10, cy: 20, rx: 8, ry: 5 },
        { cx: 19, cy: 16, rx: 10, ry: 8 },
        { cx: 28, cy: 10, rx: 11, ry: 9 },
        { cx: 39, cy: 14, rx: 10, ry: 8 },
        { cx: 48, cy: 19, rx: 8, ry: 5 }
      ],
      tails: [
        { x: 2, y: 21, w: 52, h: 3 },
        { x: 50, y: 22, w: 7, h: 2 }
      ],
      streaks: [
        { x: 48, y: 11, w: 6, h: 1 }
      ]
    }),
    // Sweeping wispy swirl cloud (clouds.png)
    swirl: buildCloudSprite({
      w: 54, h: 18, baseY: 15,
      lobes: [
        { cx: 13, cy: 10, rx: 7, ry: 6 },
        { cx: 22, cy: 12, rx: 7, ry: 5 },
        { cx: 29, cy: 9, rx: 8, ry: 7 },
        { cx: 38, cy: 13, rx: 6, ry: 4 }
      ],
      swirls: [
        { cx: 30, cy: 10, rx: 4, ry: 3 }
      ],
      tails: [
        { x: 2, y: 14, w: 46, h: 2 },
        { x: 0, y: 15, w: 52, h: 1 },
        { x: 43, y: 13, w: 8, h: 2 },
        { x: 49, y: 14, w: 5, h: 1 }
      ]
    }),
    // Mirrored sweeping swirl cloud for variety
    swirlFlip: buildCloudSprite({
      w: 48, h: 16, baseY: 13, flip: true,
      lobes: [
        { cx: 12, cy: 9, rx: 6, ry: 5 },
        { cx: 20, cy: 10, rx: 7, ry: 5 },
        { cx: 27, cy: 8, rx: 7, ry: 6 },
        { cx: 35, cy: 11, rx: 5, ry: 3 }
      ],
      swirls: [
        { cx: 28, cy: 9, rx: 3.5, ry: 2.5 }
      ],
      tails: [
        { x: 2, y: 12, w: 42, h: 2 },
        { x: 0, y: 13, w: 46, h: 1 },
        { x: 40, y: 12, w: 7, h: 1 }
      ]
    }),
    // Compact medium-small fluffy puff (clouds4.png lower cloud)
    puff: buildCloudSprite({
      w: 32, h: 14, baseY: 12,
      lobes: [
        { cx: 8, cy: 10, rx: 5, ry: 4 },
        { cx: 15, cy: 7, rx: 7, ry: 6 },
        { cx: 23, cy: 9, rx: 6, ry: 4 }
      ],
      tails: [
        { x: 2, y: 11, w: 28, h: 2 },
        { x: 0, y: 12, w: 32, h: 1 }
      ]
    }),
    // Tiny drifting puff
    tiny: buildCloudSprite({
      w: 20, h: 9, baseY: 7,
      lobes: [
        { cx: 7, cy: 6, rx: 5, ry: 3 },
        { cx: 13, cy: 5, rx: 5, ry: 4 }
      ],
      tails: [
        { x: 2, y: 7, w: 16, h: 1 }
      ]
    }),
    // High-altitude wispy streak
    wisp: buildCloudSprite({
      w: 28, h: 6, baseY: 5,
      lobes: [
        { cx: 10, cy: 4, rx: 6, ry: 2 },
        { cx: 18, cy: 4, rx: 5, ry: 2 }
      ],
      tails: [
        { x: 1, y: 4, w: 24, h: 1 },
        { x: 5, y: 5, w: 22, h: 1 }
      ]
    })
  };

  // Smooth multi-stop gradient sky with subtle atmospheric warmth
  function drawSmoothSky(ctx, W, H, bands) {
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    var n = bands.length;
    for (var i = 0; i < n; i++) {
      grad.addColorStop(i / (n - 1), rgbStr(bands[i]));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  // Distant layered billowy horizon cloud bank (overlapping organic domes, inspired by clouds3.png & clouds4.png)
  function drawHorizonCloudBank(ctx, W, H, cloudPalette, driftOffset, alpha) {
    var baseAlpha = alpha === undefined ? 0.34 : alpha;
    // Back scalloped tier (wide overlapping billows, no picket-fence gaps)
    var backDomes = [
      { x: 0,   r: 22, yOff: 18 },
      { x: 26,  r: 28, yOff: 24 },
      { x: 58,  r: 20, yOff: 16 },
      { x: 84,  r: 30, yOff: 26 },
      { x: 118, r: 24, yOff: 19 },
      { x: 148, r: 19, yOff: 15 },
      { x: 176, r: 29, yOff: 25 },
      { x: 212, r: 22, yOff: 18 },
      { x: 240, r: 27, yOff: 23 },
      { x: 274, r: 21, yOff: 16 },
      { x: 302, r: 26, yOff: 22 }
    ];
    var cycleW = 330;
    ctx.fillStyle = rgbStr(cloudPalette.mid, baseAlpha * 0.68);
    for (var i = 0; i < backDomes.length; i++) {
      var d = backDomes[i];
      var x0 = Math.round(((d.x + driftOffset * 0.35) % cycleW + cycleW) % cycleW) - 16;
      var y0 = H - d.yOff;
      for (var dy = -d.r; dy <= 0; dy++) {
        var halfW = Math.round(Math.sqrt(d.r * d.r - dy * dy));
        ctx.fillRect(x0 - halfW, y0 + dy, halfW * 2, 1);
      }
      ctx.fillRect(x0 - d.r, y0, d.r * 2, H - y0);
    }

    // Front lower mist bank (softer, slightly faster overlapping billows)
    var frontDomes = [
      { x: 12,  r: 18, yOff: 8 },
      { x: 38,  r: 22, yOff: 12 },
      { x: 68,  r: 16, yOff: 7 },
      { x: 96,  r: 24, yOff: 13 },
      { x: 130, r: 19, yOff: 9 },
      { x: 162, r: 23, yOff: 12 },
      { x: 196, r: 17, yOff: 8 },
      { x: 224, r: 25, yOff: 14 },
      { x: 258, r: 20, yOff: 10 },
      { x: 290, r: 18, yOff: 8 },
      { x: 316, r: 21, yOff: 11 }
    ];
    ctx.fillStyle = rgbStr(cloudPalette.low, baseAlpha * 0.58);
    for (var j = 0; j < frontDomes.length; j++) {
      var fd = frontDomes[j];
      var fx0 = Math.round(((fd.x + driftOffset * 0.6) % cycleW + cycleW) % cycleW) - 16;
      var fy0 = H - fd.yOff;
      for (var fdy = -fd.r; fdy <= 0; fdy++) {
        var fhw = Math.round(Math.sqrt(fd.r * fd.r - fdy * fdy));
        ctx.fillRect(fx0 - fhw, fy0 + fdy, fhw * 2, 1);
      }
      ctx.fillRect(fx0 - fd.r, fy0, fd.r * 2, H - fy0);
    }
  }

  // Palettes extracted from assets/color pallet/ reference images
  var SKY_PALETTES = {
    night: [
      [8, 17, 54],     // #081136 deep midnight navy (Pasted image 5 / clouds3)
      [16, 34, 94],    // #10225E royal night
      [28, 54, 133],   // #1C3685 indigo night
      [47, 80, 166],   // #2F50A6 twilight blue
      [74, 110, 194]   // #4A6EC2 soft periwinkle horizon
    ],
    dawn: [
      [88, 36, 86],    // #582456 deep plum (Pasted image 3)
      [152, 46, 88],   // #982E58 berry rose
      [216, 78, 82],   // #D84E52 vivid coral
      [242, 138, 92],  // #F28A5C warm peach
      [252, 206, 138]  // #FCCE8A butter-gold horizon
    ],
    noon: [
      [0, 134, 238],   // #0086EE vivid azure (Pasted image 1 & 2)
      [30, 167, 250],  // #1EA7FA bright sky blue
      [91, 203, 255],  // #5BCBFF airy cyan
      [152, 226, 255], // #98E2FF soft sky
      [205, 245, 255]  // #CDF5FF pale horizon cyan
    ],
    dusk: [
      [60, 84, 188],   // #3C54BC cobalt twilight (Pasted image 4)
      [107, 69, 176],  // #6B45B0 twilight violet
      [161, 48, 143],  // #A1308F sunset magenta
      [224, 79, 121],  // #E04F79 coral pink
      [247, 155, 110]  // #F79B6E apricot glow
    ],
    pastel: [
      [116, 104, 196], // #7468C4 lavender twilight (clouds4.png)
      [166, 120, 201], // #A678C9 soft orchid
      [223, 138, 180], // #DF8AB4 rose pink
      [243, 167, 155], // #F3A79B warm coral-peach
      [252, 213, 181]  // #FCD5B5 creamy apricot
    ]
  };

  var CLOUD_PALETTES = {
    night:  { rim: [168, 210, 255], hi: [122, 164, 238], mid: [76, 108, 192], low: [38, 56, 126] },
    dawn:   { rim: [255, 246, 204], hi: [255, 218, 172], mid: [232, 130, 112], low: [134, 52, 92] },
    noon:   { rim: [255, 255, 244], hi: [250, 252, 255], mid: [188, 218, 242], low: [118, 166, 214] },
    dusk:   { rim: [255, 244, 194], hi: [246, 216, 224], mid: [228, 136, 146], low: [126, 62, 138] },
    pastel: { rim: [255, 250, 212], hi: [236, 234, 250], mid: [198, 194, 232], low: [158, 154, 206] }
  };

  /* Shared pixel-art ambient sky life (birds, balloon, wind motes by day;
     glowing fireflies, rising sky lanterns, and subtle aurora by night).
     Runs on #sky-canvas (320x190) across both the homepage and all inner pages. */
  var AMBIENT_FLOCKS = [
    {
      baseX: 18, baseY: 30, speed: 6.4, dir: 1, size: 1,
      members: [
        { dx: 0, dy: 0, phase: 0.0 },
        { dx: -7, dy: -3, phase: 0.9 },
        { dx: -8, dy: 4, phase: 1.7 },
        { dx: -15, dy: -6, phase: 2.5 },
        { dx: -16, dy: 7, phase: 3.1 }
      ]
    },
    {
      baseX: 250, baseY: 56, speed: 5.1, dir: -1, size: 1,
      members: [
        { dx: 0, dy: 0, phase: 0.4 },
        { dx: 7, dy: -3, phase: 1.4 },
        { dx: 8, dy: 3, phase: 2.3 },
        { dx: 15, dy: -5, phase: 3.4 }
      ]
    },
    {
      baseX: 130, baseY: 19, speed: 3.6, dir: 1, size: 0,
      members: [
        { dx: 0, dy: 0, phase: 0.2 },
        { dx: -5, dy: -2, phase: 1.5 },
        { dx: -6, dy: 2, phase: 2.8 }
      ]
    }
  ];

  var AMBIENT_PETALS = Array.from({ length: 14 }, function (_, i) {
    return {
      bx: (i * 29 + 11) % 320,
      by: 58 + ((i * 23 + 7) % 118),
      vx: 3.2 + (i % 4) * 0.9,
      vy: 0.7 + (i % 3) * 0.35,
      phase: i * 1.13,
      warm: i % 3 === 0
    };
  });

  var AMBIENT_FIREFLIES = Array.from({ length: 22 }, function (_, i) {
    return {
      bx: (i * 37 + 19) % 310 + 5,
      by: 78 + ((i * 29 + 13) % 104),
      rx: 6 + (i % 5) * 3,
      ry: 4 + (i % 4) * 2.5,
      sx: 0.28 + (i % 4) * 0.08,
      sy: 0.34 + (i % 3) * 0.09,
      phase: i * 1.37,
      mint: i % 4 === 0
    };
  });

  var AMBIENT_LANTERNS = Array.from({ length: 5 }, function (_, i) {
    return {
      bx: 34 + i * 64 + ((i * 17) % 18),
      offset: i * 38,
      speed: 2.6 + (i % 3) * 0.55,
      sway: 4 + (i % 3) * 2,
      phase: i * 1.9
    };
  });

  function drawPixelBird(ctx, x, y, frame, size, color, wingHi) {
    ctx.fillStyle = color;
    if (size === 0) {
      // Distant tiny 3px silhouette bird
      if (frame === 0) {
        ctx.fillRect(x - 1, y - 1, 1, 1);
        ctx.fillRect(x, y, 1, 1);
        ctx.fillRect(x + 1, y - 1, 1, 1);
      } else if (frame === 2) {
        ctx.fillRect(x - 1, y + 1, 1, 1);
        ctx.fillRect(x, y, 1, 1);
        ctx.fillRect(x + 1, y + 1, 1, 1);
      } else {
        ctx.fillRect(x - 1, y, 3, 1);
      }
      return;
    }

    // Standard 5px pixel bird with 4-frame wingbeat
    ctx.fillRect(x, y, 2, 1); // body
    if (frame === 0) {
      // Wings up
      ctx.fillRect(x - 2, y - 2, 1, 1);
      ctx.fillRect(x - 1, y - 1, 1, 1);
      ctx.fillRect(x + 2, y - 1, 1, 1);
      ctx.fillRect(x + 3, y - 2, 1, 1);
    } else if (frame === 2) {
      // Wings swept down
      ctx.fillRect(x - 2, y + 1, 1, 1);
      ctx.fillRect(x - 1, y + 1, 1, 1);
      ctx.fillRect(x + 2, y + 1, 1, 1);
      ctx.fillRect(x + 3, y + 1, 1, 1);
    } else {
      // Gliding level
      ctx.fillRect(x - 2, y - 1, 2, 1);
      ctx.fillRect(x + 2, y - 1, 2, 1);
    }
    if (wingHi) {
      ctx.fillStyle = wingHi;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  function drawAmbientSkyLife(ctx, W, H, t, dayAlpha, nightAlpha) {
    function mod(n, m) { return ((n % m) + m) % m; }

    /* --- DAYTIME ELEMENTS: Distant Hot-Air Balloon, Bird Flocks & Wind Petals --- */
    if (dayAlpha > 0.04) {
      // 1. Distant drifting pixel hot-air balloon
      var balX = Math.round(mod(52 + t * 1.45, W + 44)) - 22;
      var balY = Math.round(34 + Math.sin(t * 0.45) * 3.5);
      var balA = Math.min(1, dayAlpha * 0.88);
      ctx.save();
      ctx.globalAlpha = balA;
      // Balloon envelope (7x7 rounded pixel dome)
      ctx.fillStyle = '#D96B52';
      ctx.fillRect(balX - 2, balY - 4, 5, 1);
      ctx.fillRect(balX - 3, balY - 3, 7, 4);
      ctx.fillRect(balX - 2, balY + 1, 5, 1);
      ctx.fillRect(balX - 1, balY + 2, 3, 1);
      // Warm gold center stripe
      ctx.fillStyle = '#F5E171';
      ctx.fillRect(balX - 1, balY - 4, 3, 6);
      ctx.fillStyle = '#FFF4C2';
      ctx.fillRect(balX - 2, balY - 2, 1, 2);
      // Ropes & basket
      ctx.fillStyle = '#3A2A48';
      ctx.fillRect(balX - 1, balY + 3, 1, 1);
      ctx.fillRect(balX + 1, balY + 3, 1, 1);
      ctx.fillStyle = '#8C5C38';
      ctx.fillRect(balX - 1, balY + 4, 3, 2);
      ctx.restore();

      // 2. Flocks of pixelated birds with staggered wingbeats
      var birdFill = 'rgba(34, 30, 56, ' + (dayAlpha * 0.82).toFixed(2) + ')';
      var birdHi = 'rgba(255, 246, 218, ' + (dayAlpha * 0.35).toFixed(2) + ')';
      var wrapSpan = W + 64;

      for (var f = 0; f < AMBIENT_FLOCKS.length; f++) {
        var fl = AMBIENT_FLOCKS[f];
        var leadX = fl.dir > 0
          ? mod(fl.baseX + t * fl.speed, wrapSpan) - 32
          : W + 32 - mod(fl.baseX + t * fl.speed, wrapSpan);
        var leadY = fl.baseY + Math.sin(t * 0.42 + f * 2.1) * 4.2;

        for (var m = 0; m < fl.members.length; m++) {
          var mb = fl.members[m];
          var bx = Math.round(leadX + mb.dx);
          var by = Math.round(leadY + mb.dy + Math.sin(t * 1.1 + mb.phase) * 1.1);
          var frame = Math.floor(mod(t * 5.2 + mb.phase * 1.7, 4));
          drawPixelBird(ctx, bx, by, frame, fl.size, birdFill, birdHi);
        }
      }

      // 3. Soft drifting wind petals / pollen motes
      for (var p = 0; p < AMBIENT_PETALS.length; p++) {
        var pt = AMBIENT_PETALS[p];
        var px = Math.round(mod(pt.bx + t * pt.vx, W + 12)) - 6;
        var py = Math.round(52 + mod(pt.by - 52 + t * pt.vy + Math.sin(t * 0.9 + pt.phase) * 3, H - 52));
        var pa = dayAlpha * (0.32 + 0.28 * Math.sin(t * 1.5 + pt.phase));
        ctx.fillStyle = pt.warm
          ? 'rgba(255, 232, 186, ' + pa.toFixed(2) + ')'
          : 'rgba(255, 255, 245, ' + pa.toFixed(2) + ')';
        ctx.fillRect(px, py, 1, 1);
      }
    }

    /* --- NIGHT & TWILIGHT ELEMENTS: Subtle Aurora, Rising Lanterns & Fireflies --- */
    if (nightAlpha > 0.04) {
      // 1. Subtle high-sky pixel aurora ribbon during deep night
      if (nightAlpha > 0.5) {
        var aurA = (nightAlpha - 0.5) * 0.24;
        for (var ax = 0; ax < W; ax += 4) {
          var wave = Math.sin(ax * 0.032 + t * 0.28) * 6 + Math.cos(ax * 0.018 - t * 0.19) * 4;
          var ay = Math.round(24 + wave);
          var shimmer = 0.55 + 0.45 * Math.sin(ax * 0.06 + t * 0.7);
          ctx.fillStyle = 'rgba(110, 224, 198, ' + (aurA * shimmer).toFixed(3) + ')';
          ctx.fillRect(ax, ay, 4, 3);
          ctx.fillStyle = 'rgba(148, 128, 240, ' + (aurA * 0.65 * shimmer).toFixed(3) + ')';
          ctx.fillRect(ax, ay + 3, 4, 3);
        }
      }

      // 2. Distant rising sky lanterns
      for (var l = 0; l < AMBIENT_LANTERNS.length; l++) {
        var ln = AMBIENT_LANTERNS[l];
        var travelH = H + 28;
        var ly = Math.round(H + 10 - mod(ln.offset + t * ln.speed, travelH));
        var lx = Math.round(ln.bx + Math.sin(t * 0.55 + ln.phase) * ln.sway);
        var fadeEdge = Math.min(1, Math.max(0, (ly - 8) / 26)) * Math.min(1, Math.max(0, (H + 6 - ly) / 22));
        var flicker = 0.82 + 0.18 * Math.sin(t * 3.4 + ln.phase);
        var la = nightAlpha * fadeEdge * flicker;
        if (la > 0.05) {
          ctx.fillStyle = 'rgba(255, 196, 98, ' + (la * 0.26).toFixed(2) + ')';
          ctx.fillRect(lx - 2, ly - 2, 7, 8);
          ctx.fillStyle = 'rgba(255, 168, 72, ' + (la * 0.85).toFixed(2) + ')';
          ctx.fillRect(lx, ly, 3, 4);
          ctx.fillStyle = 'rgba(255, 245, 196, ' + la.toFixed(2) + ')';
          ctx.fillRect(lx + 1, ly + 1, 1, 2);
        }
      }

      // 3. Meandering glowing pixel fireflies across the entire background
      for (var fi = 0; fi < AMBIENT_FIREFLIES.length; fi++) {
        var ff = AMBIENT_FIREFLIES[fi];
        var fx = Math.round(ff.bx + Math.sin(t * ff.sx + ff.phase) * ff.rx);
        var fy = Math.round(ff.by + Math.cos(t * ff.sy + ff.phase * 1.3) * ff.ry);
        var pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.1 + ff.phase * 2.0), 1.6);
        var fa = nightAlpha * pulse;
        if (fa > 0.06) {
          ctx.fillStyle = ff.mint
            ? 'rgba(153, 212, 173, ' + (fa * 0.28).toFixed(2) + ')'
            : 'rgba(255, 224, 129, ' + (fa * 0.30).toFixed(2) + ')';
          ctx.fillRect(fx - 1, fy - 1, 3, 3);
          ctx.fillStyle = ff.mint
            ? 'rgba(218, 255, 228, ' + fa.toFixed(2) + ')'
            : 'rgba(255, 248, 200, ' + fa.toFixed(2) + ')';
          ctx.fillRect(fx, fy, 1, 1);
        }
      }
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
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const skyCanvas = skyCanvasEl;
  const sCtx = skyCanvas.getContext('2d');
  const islandCanvas = islandCanvasEl;
  const iCtx = islandCanvas.getContext('2d');
  const W = skyCanvas.width;
  const H = skyCanvas.height;

  // One layer per building, so CSS can pop it up and glow it smoothly
  const sprites = {};
  let spriteAnchor = islandCanvas;
  [['castle', 160, 84], ['material', 79, 111], ['spiritual', 123, 111], ['filipino', 167, 111], ['meaning', 211, 111]].forEach(([id, cx, base]) => {
    const layer = document.createElement('canvas');
    layer.width = W;
    layer.height = H;
    layer.className = 'island-sprite island-sprite--' + id;
    layer.setAttribute('aria-hidden', 'true');
    layer.style.transformOrigin = (cx / W * 100) + '% ' + (base / H * 100) + '%';
    spriteAnchor.after(layer);
    spriteAnchor = layer;
    sprites[id] = layer;
  });

  function paintSprites(sky, houseSky, bob, paintCastle) {
    Object.keys(sprites).forEach((id, i) => {
      const ctx = sprites[id].getContext('2d');
      const hovered = sharedHoveredBuilding === id;
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(0, bob);
      if (id === 'castle') paintCastle(ctx);
      else drawHouse(ctx, { id, style: id, x: 62 + (i - 1) * 44, y: 90, w: 34, h: 21, sprite: true }, houseSky);
      ctx.restore();
      // Same night shade as the island, lighter on the building being hovered
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = `rgba(14, 16, 44, ${(sky.shade * (hovered ? 0.4 : 1)).toFixed(2)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    });
  }

  // Chosen timezone (Intl handles daylight saving)
  let zone = 'Asia/Manila';
  try {
    const saved = localStorage.getItem('timezone');
    if (saved) { new Intl.DateTimeFormat('en-US', { timeZone: saved }); zone = saved; }
  } catch (e) {}
  let cache = { second: -1, shift: 0 };
  function zoneShift(tz, ms) { // minutes ahead of UTC
    const p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
      .formatToParts(ms).forEach((q) => { p[q.type] = Number(q.value); });
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - ms) / 60000);
  }
  function zoneMinutes() {
    const ms = Date.now();
    const second = Math.floor(ms / 1000);
    if (second !== cache.second) cache = { second: second, shift: zoneShift(zone, second * 1000) };
    return posMod(ms / 60000 + cache.shift, 1440);
  }
  let offset = 0; // minutes away from real time after dragging or picking a time
  let totalMinutes = zoneMinutes(); // time of day shown by the sky and clock
  let animMinutes = totalMinutes; // drives clouds, water, flags and other motion
  let live = true; // false while previewing another time
  let tweenState = null;
  let fastForward = false;
  let satTreeBaseY = 86;

  let bodies = []; // sun and moon positions, for dragging
  function view() { // where the object-fit: cover canvas sits on screen
    const r = skyCanvas.getBoundingClientRect();
    const scale = Math.max(r.width / W, r.height / H) || 1;
    return { scale: scale, left: r.left + (r.width - W * scale) / 2, top: r.top + (r.height - H * scale) / 2, width: r.width };
  }
  function orbit() {
    const v = view();
    return { cx: W / 2, cy: 104, rx: Math.max(30, Math.min(122, v.width / v.scale / 2 - 10)), ry: 72 };
  }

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

  // Varied cloud fleet: tiny wisps, small puffs, sweeping swirl clouds, fluffy cumulus & towering cumulus
  const clouds = [
    // Far high-altitude wisps & tiny puffs
    { baseX: 16,  y: 16, sprite: CLOUD_SPRITES.wisp,      speed: 0.045, layer: 0, alpha: 0.62 },
    { baseX: 142, y: 12, sprite: CLOUD_SPRITES.tiny,      speed: 0.055, layer: 0, alpha: 0.68 },
    { baseX: 256, y: 20, sprite: CLOUD_SPRITES.wisp,      speed: 0.04,  layer: 0, alpha: 0.58 },
    // Mid-sky grand & swirling pixel-art clouds (varying shapes & sizes)
    { baseX: 18,  y: 34, sprite: CLOUD_SPRITES.swirl,     speed: 0.085, layer: 1, alpha: 0.88 },
    { baseX: 122, y: 18, sprite: CLOUD_SPRITES.tower,     speed: 0.065, layer: 1, alpha: 0.94 },
    { baseX: 232, y: 36, sprite: CLOUD_SPRITES.fluffy,    speed: 0.095, layer: 1, alpha: 0.92 },
    // Lower foreground puffs & sweeping tails
    { baseX: -12, y: 66, sprite: CLOUD_SPRITES.puff,      speed: 0.135, layer: 2, alpha: 0.84 },
    { baseX: 96,  y: 58, sprite: CLOUD_SPRITES.swirlFlip, speed: 0.115, layer: 2, alpha: 0.82 },
    { baseX: 204, y: 68, sprite: CLOUD_SPRITES.tiny,      speed: 0.155, layer: 2, alpha: 0.76 },
    { baseX: 284, y: 60, sprite: CLOUD_SPRITES.puff,      speed: 0.125, layer: 2, alpha: 0.84 }
  ];

  const chimneys = [
    { x: 219, y: 77 }
  ];
  const smokePuffs = Array.from({ length: 8 }, (_, i) => ({
    origin: chimneys[0],
    offset: i * 11
  }));

  const waterDrops = Array.from({ length: 28 }, (_, i) => ({
    x: 240 + (i % 9),
    offset: (i * 3.7) % 56,
    speed: 1.5 + (i % 3) * 0.4
  }));

  const fireflies = Array.from({ length: 14 }, (_, i) => ({
    bx: 58 + (i * 15) % 204,
    by: 82 + (i * 11) % 30,
    phase: i * 1.15,
    rx: 4 + (i % 4),
    ry: 2 + (i % 3)
  }));

  function getCycleState(mins) {
    const h = mins / 60;
    if (h < 5) {
      return { bands: SKY_PALETTES.night, cloud: CLOUD_PALETTES.night, starAlpha: 1, glow: 1, shade: 0.44, phase: 'NIGHT' };
    }
    if (h < 7.5) {
      const t = (h - 5) / 2.5;
      return { bands: lerpPalette(SKY_PALETTES.night, SKY_PALETTES.dawn, t), cloud: lerpCloudPalette(CLOUD_PALETTES.night, CLOUD_PALETTES.dawn, t), starAlpha: 1 - t, glow: 1 - t * 0.55, shade: lerp(0.44, 0.12, t), phase: 'DAWN' };
    }
    if (h < 10.5) {
      const t = (h - 7.5) / 3;
      return { bands: lerpPalette(SKY_PALETTES.dawn, SKY_PALETTES.noon, t), cloud: lerpCloudPalette(CLOUD_PALETTES.dawn, CLOUD_PALETTES.noon, t), starAlpha: 0, glow: 0.14 * (1 - t), shade: lerp(0.12, 0, t), phase: 'MORNING' };
    }
    if (h < 14.5) {
      return { bands: SKY_PALETTES.noon, cloud: CLOUD_PALETTES.noon, starAlpha: 0, glow: 0, shade: 0, phase: 'NOON' };
    }
    if (h < 16.5) {
      const t = (h - 14.5) / 2;
      return { bands: lerpPalette(SKY_PALETTES.noon, SKY_PALETTES.dusk, t * 0.28), cloud: lerpCloudPalette(CLOUD_PALETTES.noon, CLOUD_PALETTES.dusk, t * 0.28), starAlpha: 0, glow: t * 0.12, shade: t * 0.04, phase: 'AFTERNOON' };
    }
    if (h < 19.2) {
      const t = (h - 16.5) / 2.7;
      return { bands: lerpPalette(lerpPalette(SKY_PALETTES.noon, SKY_PALETTES.dusk, 0.28), SKY_PALETTES.dusk, t), cloud: lerpCloudPalette(lerpCloudPalette(CLOUD_PALETTES.noon, CLOUD_PALETTES.dusk, 0.28), CLOUD_PALETTES.dusk, t), starAlpha: t * 0.55, glow: 0.12 + t * 0.72, shade: lerp(0.04, 0.22, t), phase: 'GOLDEN HOUR' };
    }
    if (h < 21.5) {
      const t = (h - 19.2) / 2.3;
      return { bands: lerpPalette(SKY_PALETTES.dusk, SKY_PALETTES.night, t), cloud: lerpCloudPalette(CLOUD_PALETTES.dusk, CLOUD_PALETTES.night, t), starAlpha: 0.55 + t * 0.45, glow: 0.84 + t * 0.16, shade: lerp(0.22, 0.44, t), phase: 'TWILIGHT' };
    }
    return { bands: SKY_PALETTES.night, cloud: CLOUD_PALETTES.night, starAlpha: 1, glow: 1, shade: 0.44, phase: 'NIGHT' };
  }

  // Interactive building hotspots & floating tooltip card
  const tooltip = document.getElementById('building-tooltip');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipDesc = document.getElementById('tooltip-desc');

  let houseHoverAudio = null;
  try {
    houseHoverAudio = new Audio('assets/media/house-hover.mp3');
    houseHoverAudio.preload = 'auto';
    houseHoverAudio.volume = 0.7;
  } catch (error) {
    houseHoverAudio = null;
  }

  function playHouseHoverSound() {
    if (!houseHoverAudio) return;
    try {
      houseHoverAudio.pause();
      houseHoverAudio.currentTime = 0;
      const playPromise = houseHoverAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch (error) {
      /* ignore autoplay or audio errors */
    }
  }

  function setBuildingActive(spot, active) {
    const id = spot.getAttribute('data-building');
    const isNewHover = active && sharedHoveredBuilding !== id;
    sharedHoveredBuilding = active ? id : null;
    if (isNewHover) playHouseHoverSound();
    drawScene();
    Object.keys(sprites).forEach((key) => {
      sprites[key].classList.toggle('is-popped', key === sharedHoveredBuilding);
      // Cottages stay in front of the castle while it is popped up
      sprites[key].classList.toggle('is-front', sharedHoveredBuilding === 'castle' && key !== 'castle');
    });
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
    const placeSide = id === 'castle';
    tooltip.classList.toggle('building-tooltip--side', placeSide);
    if (placeSide) {
      tooltip.style.left = ((r.left - sRect.left) / sRect.width * 100) + '%';
      tooltip.style.top = ((r.top - sRect.top + r.height / 2) / sRect.height * 100) + '%';
    } else {
      tooltip.style.left = ((r.left - sRect.left + r.width / 2) / sRect.width * 100) + '%';
      tooltip.style.top = ((r.top - sRect.top) / sRect.height * 100) + '%';
    }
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

  function drawSatelliteIslet(ctx, x, y, w, bobOffset, hasLantern) {
    const dy = Math.round(bobOffset || 0);
    const iy = y + dy;
    // Layered craggy rock underside
    ctx.fillStyle = '#1D162B';
    ctx.fillRect(x + 3, iy + 3, w - 6, 6);
    ctx.fillRect(x + 5, iy + 9, w - 10, 4);
    ctx.fillRect(x + Math.floor(w / 2) - 2, iy + 13, 4, 3);
    ctx.fillStyle = '#3A2E4D';
    ctx.fillRect(x + 2, iy + 3, w - 4, 4);
    ctx.fillStyle = '#53456B';
    ctx.fillRect(x + 3, iy + 3, Math.floor(w * 0.45), 2);
    // Hanging vine
    ctx.fillStyle = '#1E4D35';
    ctx.fillRect(x + 2, iy + 4, 1, 6);
    ctx.fillRect(x + w - 3, iy + 4, 1, 5);
    // Grass cap
    ctx.fillStyle = '#316949';
    ctx.fillRect(x, iy, w, 3);
    ctx.fillStyle = '#4A8261';
    ctx.fillRect(x + 1, iy, w - 2, 2);
    ctx.fillStyle = '#99D4AD';
    ctx.fillRect(x + 2, iy, Math.max(4, w - 8), 1);
    // Layered pixel pine
    const tx = x + Math.floor(w / 2);
    ctx.fillStyle = '#2B1F1A';
    ctx.fillRect(tx - 1, iy - 2, 2, 2);
    ctx.fillStyle = '#165133';
    ctx.fillRect(tx - 4, iy - 5, 8, 3);
    ctx.fillStyle = '#316949';
    ctx.fillRect(tx - 3, iy - 8, 6, 3);
    ctx.fillStyle = '#4A8261';
    ctx.fillRect(tx - 2, iy - 10, 4, 2);
    ctx.fillStyle = '#99D4AD';
    ctx.fillRect(tx - 1, iy - 11, 2, 1);
    if (hasLantern) {
      ctx.fillStyle = '#2B223B';
      ctx.fillRect(x + 3, iy - 4, 1, 4);
      ctx.fillStyle = '#FFE081';
      ctx.fillRect(x + 2, iy - 6, 3, 2);
    }
  }

  function drawPineTree(ctx, tx, ty, scale) {
    const s = scale || 1;
    const h1 = Math.round(5 * s);
    const h2 = Math.round(4 * s);
    const h3 = Math.round(3 * s);
    // Trunk
    ctx.fillStyle = '#2B1F1A';
    ctx.fillRect(tx + 3, ty - 3, 3, 4);
    // Bottom tier
    ctx.fillStyle = '#123D27';
    ctx.fillRect(tx - 1, ty - 3 - h1, 11, h1);
    ctx.fillStyle = '#1B5436';
    ctx.fillRect(tx, ty - 3 - h1, 8, h1 - 1);
    // Mid tier
    ctx.fillStyle = '#1E5E3C';
    ctx.fillRect(tx + 1, ty - 3 - h1 - h2 + 1, 7, h2);
    ctx.fillStyle = '#317852';
    ctx.fillRect(tx + 1, ty - 3 - h1 - h2 + 1, 5, h2 - 1);
    // Top tier
    ctx.fillStyle = '#4A8E68';
    ctx.fillRect(tx + 2, ty - 3 - h1 - h2 - h3 + 2, 5, h3);
    ctx.fillStyle = '#99D4AD';
    ctx.fillRect(tx + 3, ty - 3 - h1 - h2 - h3 + 1, 2, 2);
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

  function drawWarmLightPool(ctx, x, y, radius, alpha) {
    if (alpha <= 0.01) return;
    const g = ctx.createRadialGradient(x, y, 0.5, x, y, radius);
    g.addColorStop(0, `rgba(255, 210, 122, ${(alpha * 0.78).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(242, 168, 82, ${(alpha * 0.34).toFixed(3)})`);
    g.addColorStop(1, 'rgba(220, 130, 56, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawScene() {
    if (!tweenState) totalMinutes = zoneMinutes() + offset;
    const timeMinutes = getTimeOfDay();
    const sky = getCycleState(timeMinutes);

    // === 1. SMOOTH PALETTE SKY CANVAS (Z-0) ===
    drawSmoothSky(sCtx, W, H, sky.bands);

    // Twinkling Stars + periodic diagonal pixel shooting star at night
    if (sky.starAlpha > 0.05) {
      stars.forEach((s) => {
        const twinkle = 0.4 + 0.6 * Math.sin(animMinutes * 0.28 + s.phase);
        sCtx.fillStyle = `rgba(255, 246, 222, ${(sky.starAlpha * twinkle).toFixed(2)})`;
        sCtx.fillRect(s.x, s.y, 1, 1);
        if (twinkle > 0.86) {
          sCtx.fillRect(s.x - 1, s.y, 3, 1);
          sCtx.fillRect(s.x, s.y - 1, 1, 3);
        }
      });

      // Deterministic diagonal pixel shooting star (inspired by night palette ref)
      const shootPhase = posMod(animMinutes * 0.35, 24);
      if (shootPhase < 2.2) {
        const prog = shootPhase / 2.2;
        const sx = Math.round(215 - prog * 78);
        const sy = Math.round(8 + prog * 28);
        const sAlpha = Math.sin(prog * Math.PI) * sky.starAlpha;
        sCtx.fillStyle = `rgba(255, 250, 232, ${(sAlpha * 0.95).toFixed(2)})`;
        sCtx.fillRect(sx, sy, 2, 2);
        for (let t = 1; t <= 8; t++) {
          sCtx.fillStyle = `rgba(220, 235, 255, ${(sAlpha * (1 - t / 9) * 0.7).toFixed(2)})`;
          sCtx.fillRect(sx + t * 3, sy - t, 2, 1);
        }
      }
    }

    // Unified Sun & Moon Trajectories (180° opposite arcs derived solely from timeMinutes)
    const dayProgress = (timeMinutes - 360) / 1440;
    const sunAngle = dayProgress * Math.PI * 2 + Math.PI;
    const moonAngle = sunAngle + Math.PI;

    const { cx: orbitCx, cy: orbitCy, rx: orbitRx, ry: orbitRy } = orbit();

    const sunX = Math.round(orbitCx + Math.cos(sunAngle) * orbitRx);
    const sunY = Math.round(orbitCy + Math.sin(sunAngle) * orbitRy);
    const moonX = Math.round(orbitCx + Math.cos(moonAngle) * orbitRx);
    const moonY = Math.round(orbitCy + Math.sin(moonAngle) * orbitRy);

    const sunAlpha = clamp((122 - sunY) / 22, 0, 1);
    const moonAlpha = clamp((122 - moonY) / 22, 0, 1);

    bodies = [{ x: sunX, y: sunY, a: sunAlpha }, { x: moonX, y: moonY, a: moonAlpha }];
    drawSun(sCtx, sunX, sunY, sunAlpha);
    drawMoon(sCtx, moonX, moonY, moonAlpha);

    // Soft distant horizon cloud bank (inspired by clouds3.png & clouds4.png)
    drawHorizonCloudBank(sCtx, W, H, sky.cloud, animMinutes * 0.14, 0.36);

    // Dynamic Varied Pixel-Art Clouds (referencing clouds.png – clouds4.png)
    clouds.forEach((c, ci) => {
      const sp = c.sprite;
      const wrapW = W + sp.w + 48;
      const cx = Math.round(posMod(c.baseX + animMinutes * c.speed * 2.2, wrapW)) - sp.w - 16;
      const driftY = Math.round(Math.sin(animMinutes * 0.08 + ci * 1.3) * 1.3);
      const cy = c.y + driftY;
      drawCloudSprite(sCtx, cx, cy, sp, sky.cloud, c.alpha);
    });

    // Ambient day/night sky life (birds, balloon & petals by day; fireflies, lanterns & aurora by night)
    const ambientDay = clamp(1 - sky.glow * 1.15, 0, 1);
    const ambientNight = clamp((sky.glow - 0.16) / 0.84, 0, 1);
    drawAmbientSkyLife(sCtx, W, H, animMinutes * 0.125, ambientDay, ambientNight);

    // === 2. TRANSPARENT ISLAND CANVAS (Z-20, IN FRONT OF HERO TEXT) ===
    iCtx.clearRect(0, 0, W, H);

    // Gentle deterministic bob (frozen when the clock is paused)
    const islandBob = Math.round(Math.sin(animMinutes * 0.10) * 2);
    const satBobA = Math.sin(animMinutes * 0.12 + 1.1) * 2.2;
    const satBobB = Math.sin(animMinutes * 0.11 + 2.6) * 2.2;
    satTreeBaseY = 86 + islandBob + Math.round(satBobA - islandBob);
    iCtx.save();
    iCtx.translate(0, islandBob);

    // Satellite floating islets with independent gentle drift
    drawSatelliteIslet(iCtx, 28, 86, 22, satBobA - islandBob, true);
    drawSatelliteIslet(iCtx, 266, 92, 20, satBobB - islandBob, false);

    // Floating rock shards gently hovering beneath the island
    const shardBob = Math.round(Math.sin(animMinutes * 0.16) * 1.5);
    iCtx.fillStyle = '#241C36';
    iCtx.fillRect(92, 162 + shardBob, 6, 4);
    iCtx.fillRect(216, 158 - shardBob, 7, 4);
    iCtx.fillRect(156, 177 + shardBob, 5, 3);
    iCtx.fillStyle = '#483D5C';
    iCtx.fillRect(93, 162 + shardBob, 3, 1);
    iCtx.fillRect(217, 158 - shardBob, 4, 1);

    // Floating Island Craggy Underside Rock (sculpted multi-layered cliffs)
    iCtx.fillStyle = '#1B1529';
    iCtx.fillRect(50, 117, 220, 11);
    iCtx.fillRect(62, 128, 196, 11);
    iCtx.fillRect(78, 139, 164, 10);
    iCtx.fillRect(96, 149, 124, 9);
    iCtx.fillRect(118, 158, 80, 8);
    iCtx.fillRect(138, 166, 42, 7);
    iCtx.fillRect(150, 173, 18, 4);

    // Mid-tone craggy rock faces
    iCtx.fillStyle = '#2D2440';
    iCtx.fillRect(54, 116, 206, 10);
    iCtx.fillRect(68, 126, 178, 10);
    iCtx.fillRect(86, 136, 142, 9);
    iCtx.fillRect(108, 145, 98, 9);
    iCtx.fillRect(126, 154, 60, 8);
    iCtx.fillRect(142, 162, 28, 7);

    // Rock highlight ledges & vertical strata cracks
    iCtx.fillStyle = '#4B3F63';
    iCtx.fillRect(58, 117, 48, 3);
    iCtx.fillRect(144, 120, 62, 3);
    iCtx.fillRect(92, 132, 42, 3);
    iCtx.fillRect(166, 138, 38, 3);
    iCtx.fillRect(124, 149, 30, 3);
    iCtx.fillStyle = '#62547D';
    iCtx.fillRect(60, 117, 26, 1);
    iCtx.fillRect(148, 120, 32, 1);
    iCtx.fillRect(96, 132, 20, 1);
    // Deep cliff crevices
    iCtx.fillStyle = '#151021';
    iCtx.fillRect(116, 126, 2, 18);
    iCtx.fillRect(184, 128, 2, 16);
    iCtx.fillRect(148, 142, 2, 20);

    // Hanging moss & pixel vines dangling from cliff rim
    iCtx.fillStyle = '#1E4D35';
    [[56, 116, 10], [74, 117, 7], [110, 117, 12], [134, 117, 8], [176, 117, 11], [218, 117, 9], [260, 116, 8]].forEach(([vx, vy, vh]) => {
      iCtx.fillRect(vx, vy, 2, vh);
      iCtx.fillStyle = '#316949';
      iCtx.fillRect(vx, vy, 1, Math.max(3, vh - 3));
      iCtx.fillStyle = '#1E4D35';
    });

    // Island Grass Plateau (lush multi-tiered terrain)
    iCtx.fillStyle = '#1A452F';
    iCtx.fillRect(46, 106, 228, 12);
    iCtx.fillStyle = '#295E40';
    iCtx.fillRect(52, 95, 216, 13);
    iCtx.fillRect(70, 81, 180, 16);
    iCtx.fillStyle = '#3C7A56';
    iCtx.fillRect(54, 95, 212, 4);
    iCtx.fillRect(72, 81, 176, 4);
    // Sunlit grass edge tufts
    iCtx.fillStyle = '#7DC498';
    iCtx.fillRect(62, 95, 24, 2);
    iCtx.fillRect(130, 95, 20, 2);
    iCtx.fillRect(218, 95, 26, 2);
    iCtx.fillRect(88, 81, 24, 2);
    iCtx.fillRect(198, 81, 26, 2);
    // Grass overhang teeth along the cliff edge
    iCtx.fillStyle = '#295E40';
    for (let gx = 50; gx < 268; gx += 12) {
      iCtx.fillRect(gx, 116, 5, 2);
      iCtx.fillRect(gx + 6, 116, 3, 1);
    }

    // Winding Spring Brook feeding the waterfall on the right terrace
    iCtx.fillStyle = '#3E84A6';
    iCtx.fillRect(228, 96, 16, 5);
    iCtx.fillRect(234, 100, 16, 14);
    iCtx.fillStyle = '#7FD0E8';
    iCtx.fillRect(231, 97, 12, 3);
    iCtx.fillRect(237, 101, 10, 12);
    // Tiny stone bridge across the brook
    iCtx.fillStyle = '#5B5273';
    iCtx.fillRect(231, 104, 18, 4);
    iCtx.fillStyle = '#8A80A3';
    iCtx.fillRect(231, 103, 18, 1);
    iCtx.fillRect(232, 102, 2, 2);
    iCtx.fillRect(246, 102, 2, 2);

    // Cobblestone Village Road & Stone Staircase up to Castle Keep
    iCtx.fillStyle = '#4B4361';
    iCtx.fillRect(58, 111, 174, 4);
    iCtx.fillStyle = '#736A8C';
    for (let px = 60; px < 228; px += 7) {
      iCtx.fillRect(px, 112, 4, 2);
      iCtx.fillRect(px + 3, 111, 2, 1);
    }
    // Stone steps climbing from village road to castle gate
    for (let st = 0; st < 6; st++) {
      const sy = 83 + st * 2;
      const sw = 12 + st * 2;
      const sx = 160 - Math.floor(sw / 2);
      iCtx.fillStyle = '#564E70';
      iCtx.fillRect(sx, sy, sw, 2);
      iCtx.fillStyle = '#877DA3';
      iCtx.fillRect(sx + 1, sy, sw - 2, 1);
    }

    // Background Pine Trees flanking the Castle Keep for depth
    drawPineTree(iCtx, 78, 86, 1.0);
    drawPineTree(iCtx, 92, 85, 0.85);
    drawPineTree(iCtx, 214, 85, 0.9);
    drawPineTree(iCtx, 228, 86, 1.05);

    // Stone Castle Keep at Summit (revamped with crenellations, masonry & torches)
    const castleHover = sharedHoveredBuilding === 'castle';
    const castleLit = castleHover || sky.glow > 0.25;
    const paintCastle = (iCtx) => {
    // Curtain wall & crenellations
    iCtx.fillStyle = '#534A6B';
    iCtx.fillRect(128, 57, 64, 27);
    iCtx.fillStyle = '#6A6087';
    iCtx.fillRect(128, 57, 64, 2);
    [139, 144, 173, 178].forEach((cx) => {
      iCtx.fillStyle = '#6A6087';
      iCtx.fillRect(cx, 54, 3, 3);
    });
    // Castle side towers & grand central keep with directional stone shading
    iCtx.fillStyle = '#6B6187';
    iCtx.fillRect(121, 51, 17, 33);
    iCtx.fillRect(182, 51, 17, 33);
    iCtx.fillRect(149, 44, 22, 40);
    // Sunlit left masonry edge
    iCtx.fillStyle = '#857AA6';
    iCtx.fillRect(121, 51, 3, 33);
    iCtx.fillRect(182, 51, 3, 33);
    iCtx.fillRect(149, 44, 3, 40);
    // Shaded right masonry edge
    iCtx.fillStyle = '#4B4263';
    iCtx.fillRect(135, 51, 3, 33);
    iCtx.fillRect(196, 51, 3, 33);
    iCtx.fillRect(168, 44, 3, 40);
    // Subtle stone brick highlights
    iCtx.fillStyle = '#7D729C';
    iCtx.fillRect(126, 68, 4, 2);
    iCtx.fillRect(187, 72, 4, 2);
    iCtx.fillRect(154, 62, 5, 2);

    // Grand arched castle gate with iron portcullis & warm flanking torches
    iCtx.fillStyle = '#241B33';
    iCtx.fillRect(154, 69, 12, 15);
    iCtx.fillRect(156, 67, 8, 2);
    iCtx.fillStyle = '#140F23';
    iCtx.fillRect(156, 70, 8, 14);
    iCtx.fillStyle = '#3B3252';
    iCtx.fillRect(158, 70, 1, 14);
    iCtx.fillRect(161, 70, 1, 14);
    iCtx.fillRect(156, 74, 8, 1);
    if (castleLit) {
      // Flanking gate torches with warm glow
      iCtx.fillStyle = 'rgba(255, 224, 129, 0.35)';
      iCtx.fillRect(150, 71, 4, 4);
      iCtx.fillRect(166, 71, 4, 4);
      iCtx.fillStyle = '#FFE081';
      iCtx.fillRect(151, 72, 2, 2);
      iCtx.fillRect(167, 72, 2, 2);
    }

    // Stepped teal-domed castle roofs with highlights & eave shadows
    iCtx.fillStyle = '#1D5755';
    iCtx.fillRect(119, 51, 21, 1);
    iCtx.fillRect(180, 51, 21, 1);
    iCtx.fillRect(146, 44, 28, 1);
    iCtx.fillStyle = '#2B7A78';
    iCtx.fillRect(119, 46, 21, 5);
    iCtx.fillRect(123, 41, 13, 5);
    iCtx.fillRect(180, 46, 21, 5);
    iCtx.fillRect(184, 41, 13, 5);
    iCtx.fillRect(146, 39, 28, 5);
    iCtx.fillRect(150, 34, 20, 5);
    iCtx.fillRect(155, 31, 10, 3);
    // Roof highlight ridge
    iCtx.fillStyle = '#48A8A5';
    iCtx.fillRect(123, 41, 13, 1);
    iCtx.fillRect(184, 41, 13, 1);
    iCtx.fillRect(155, 31, 10, 1);
    iCtx.fillRect(150, 35, 5, 2);

    // Fluttering golden castle flags (deterministic from animMinutes)
    const flagWave = Math.floor(posMod(animMinutes * 0.25, 2));
    iCtx.fillStyle = '#FFE081';
    iCtx.fillRect(159, 25, 1, 6);
    iCtx.fillRect(160, 25 + flagWave, 6, 2);
    iCtx.fillStyle = '#E7C34C';
    iCtx.fillRect(163, 26 + flagWave, 3, 1);
    iCtx.fillStyle = '#FFE081';
    iCtx.fillRect(129, 36, 1, 5);
    iCtx.fillRect(130, 36 + flagWave, 4, 2);
    iCtx.fillRect(190, 36, 1, 5);
    iCtx.fillRect(191, 36 + flagWave, 4, 2);

    // Castle lit windows and arrow slits
    iCtx.fillStyle = castleLit ? '#FFE081' : '#8FAFD0';
    iCtx.fillRect(128, 57, 3, 6);
    iCtx.fillRect(189, 57, 3, 6);
    iCtx.fillRect(158, 50, 4, 7);
    iCtx.fillRect(139, 66, 3, 4);
    iCtx.fillRect(178, 66, 3, 4);
    };
    paintCastle(iCtx);

    // Cascading Waterfall (tapers & evaporates into sky mist before reaching the town below)
    const wfTop = 112;
    const wfFullEnd = 142;
    const wfFadeEnd = 168;
    const wfCenter = 245;

    // Upper solid cascading stream
    iCtx.fillStyle = '#3B82A6';
    iCtx.fillRect(238, wfTop, 14, wfFullEnd - wfTop);
    iCtx.fillStyle = '#6CC4E0';
    iCtx.fillRect(240, wfTop, 9, wfFullEnd - wfTop);
    iCtx.fillStyle = '#B8F2FF';
    iCtx.fillRect(242, wfTop, 4, wfFullEnd - wfTop);

    // Lower tapering & fading tail (evaporates cleanly ~22px above canvas bottom)
    for (let wy = wfFullEnd; wy < wfFadeEnd; wy += 2) {
      const p = (wy - wfFullEnd) / (wfFadeEnd - wfFullEnd);
      const fade = (1 - p) * (1 - p);
      const sway = Math.round(Math.sin(animMinutes * 0.35 + wy * 0.25) * (0.6 + p * 0.8));
      const outerW = Math.max(2, Math.round(14 * (1 - p * 0.86)));
      const midW = Math.max(1, Math.round(9 * (1 - p * 0.88)));
      const coreW = Math.max(0, Math.round(4 * (1 - p * 0.95)));

      iCtx.fillStyle = `rgba(59, 130, 166, ${(fade * 0.92).toFixed(2)})`;
      iCtx.fillRect(Math.round(wfCenter - outerW / 2) + sway, wy, outerW, 2);
      iCtx.fillStyle = `rgba(108, 196, 224, ${(fade * 0.92).toFixed(2)})`;
      iCtx.fillRect(Math.round(wfCenter - midW / 2) + sway, wy, midW, 2);
      if (coreW > 0) {
        iCtx.fillStyle = `rgba(184, 242, 255, ${(fade * 0.95).toFixed(2)})`;
        iCtx.fillRect(Math.round(wfCenter - coreW / 2) + sway, wy, coreW, 2);
      }
    }

    // Animated water droplets that taper inward and dissolve into mist
    waterDrops.forEach((d) => {
      const fallDist = posMod(d.offset + animMinutes * d.speed * 2.1, wfFadeEnd - wfTop);
      const dy = wfTop + 1 + fallDist;
      let dx = d.x;
      let dropH = 4;
      let dropAlpha = 0.95;
      if (dy > wfFullEnd) {
        const dp = clamp((dy - wfFullEnd) / (wfFadeEnd - wfFullEnd), 0, 1);
        dx = lerp(d.x, wfCenter, dp * 0.72);
        dropH = dp > 0.55 ? 1 : 2;
        dropAlpha = (1 - dp) * (1 - dp) * 0.9;
      }
      if (dropAlpha > 0.04) {
        iCtx.fillStyle = `rgba(232, 252, 255, ${dropAlpha.toFixed(2)})`;
        iCtx.fillRect(Math.round(dx), Math.round(dy), 1, dropH);
      }
    });

    // Top crest foam
    const mistShift = Math.round(Math.sin(animMinutes * 0.45) * 1.5);
    iCtx.fillStyle = 'rgba(232, 252, 255, 0.82)';
    iCtx.fillRect(236 + mistShift, 111, 18, 3);
    iCtx.fillStyle = 'rgba(232, 252, 255, 0.45)';
    iCtx.fillRect(234 - mistShift, 113, 22, 2);

    // Dispersing sky-mist puffs where the waterfall fades out
    for (let mp = 0; mp < 6; mp++) {
      const mAge = posMod(animMinutes * 0.9 + mp * 4.5, 27) / 27;
      const mx = Math.round(wfCenter + (mp % 2 === 0 ? -1 : 1) * (2 + mAge * 7) + Math.sin(animMinutes * 0.3 + mp) * 1.5);
      const my = Math.round(wfFadeEnd - 10 + mAge * 8);
      const mAlpha = Math.sin(mAge * Math.PI) * 0.48;
      if (mAlpha > 0.03) {
        iCtx.fillStyle = `rgba(220, 248, 255, ${mAlpha.toFixed(2)})`;
        iCtx.fillRect(mx, my, mAge < 0.5 ? 3 : 2, 2);
      }
    }

    // 4 Interactive Town Structures (Observatory, Chapel, Bahay Kubo, Workshop)
    const skyWithTime = Object.assign({}, sky, { t: animMinutes * 0.25 });
    drawHouse(iCtx, { id: 'material', style: 'material', x: 62, y: 90, w: 34, h: 21 }, skyWithTime);
    drawHouse(iCtx, { id: 'spiritual', style: 'spiritual', x: 106, y: 90, w: 34, h: 21 }, skyWithTime);
    drawHouse(iCtx, { id: 'filipino', style: 'filipino', x: 150, y: 90, w: 34, h: 21 }, skyWithTime);
    drawHouse(iCtx, { id: 'meaning', style: 'meaning', x: 194, y: 90, w: 34, h: 21 }, skyWithTime);
    paintSprites(sky, skyWithTime, islandBob, paintCastle);

    // Lantern posts along the front cobblestone path (with warm halo at dusk/night)
    [54, 101, 145, 189, 232].forEach((lx) => {
      if (sky.glow > 0.25) {
        iCtx.fillStyle = 'rgba(255, 224, 129, 0.24)';
        iCtx.fillRect(lx - 4, 96, 10, 10);
      }
      iCtx.fillStyle = '#241B33';
      iCtx.fillRect(lx, 102, 2, 10);
      iCtx.fillStyle = sky.glow > 0.25 ? '#FFE081' : '#8FAFD0';
      iCtx.fillRect(lx - 1, 99, 4, 4);
      iCtx.fillStyle = '#241B33';
      iCtx.fillRect(lx - 1, 98, 4, 1);
    });

    // Wildflower clusters & small grass shrubs along the terrace
    [[57, 113, '#FFE081'], [98, 113, '#F2C79A'], [142, 113, '#FFE081'], [186, 113, '#E890A8'], [229, 113, '#FFE081'], [84, 88, '#F2C79A'], [206, 88, '#FFE081']].forEach(([fx, fy, fc]) => {
      iCtx.fillStyle = '#3C7A56';
      iCtx.fillRect(fx, fy, 2, 2);
      iCtx.fillStyle = fc;
      iCtx.fillRect(fx, fy - 1, 2, 1);
    });

    // Rising Chimney Smoke Puffs (deterministic from animMinutes)
    smokePuffs.forEach((p) => {
      const age = posMod(p.offset + animMinutes * 1.1, 90);
      const sx = Math.round(p.origin.x + age * 0.14 + Math.sin(age * 0.14) * 1.5);
      const sy = Math.round(p.origin.y - age * 0.38);
      const alpha = Math.max(0, 0.72 - age / 92);
      const size = age < 32 ? 2 : 3;
      iCtx.fillStyle = `rgba(235, 230, 240, ${alpha.toFixed(2)})`;
      iCtx.fillRect(sx, sy, size, size);
    });

    // Foreground layered pine trees framing the island edges
    drawPineTree(iCtx, 47, 108, 1.05);
    drawPineTree(iCtx, 256, 106, 1.1);
    drawPineTree(iCtx, 265, 109, 0.8);

    // Gentle glowing fireflies drifting over the town at dusk & night
    if (sky.glow > 0.35) {
      fireflies.forEach((f) => {
        const fx = Math.round(f.bx + Math.sin(animMinutes * 0.18 + f.phase) * f.rx);
        const fy = Math.round(f.by + Math.cos(animMinutes * 0.22 + f.phase) * f.ry);
        const pulse = 0.35 + 0.65 * Math.sin(animMinutes * 0.45 + f.phase * 2);
        const alpha = (sky.glow - 0.3) * pulse * 0.9;
        iCtx.fillStyle = `rgba(255, 236, 150, ${clamp(alpha, 0, 0.9).toFixed(2)})`;
        iCtx.fillRect(fx, fy, 1, 1);
      });
    }

    iCtx.restore();

    // Day/night shading on island pixels via source-atop
    if (sky.shade > 0.02) {
      iCtx.save();
      iCtx.globalCompositeOperation = 'source-atop';
      iCtx.fillStyle = `rgba(14, 16, 44, ${sky.shade.toFixed(2)})`;
      iCtx.fillRect(0, 0, W, H);
      iCtx.restore();
    }

    // Soft, cozy warm night lighting pass (toned down so it feels comfy, not harsh)
    if (sky.glow > 0.2) {
      const gStr = clamp((sky.glow - 0.2) / 0.8, 0, 1);
      const cozyPulse = 0.94 + 0.06 * Math.sin(animMinutes * 0.45);
      iCtx.save();
      iCtx.translate(0, islandBob);

      // Gentle amber light pools (soft warm glow)
      iCtx.globalCompositeOperation = 'lighter';

      // Structure-specific warm light pools (Observatory, Chapel, Bahay Kubo, Workshop)
      const p0 = 0.93 + 0.07 * Math.sin(animMinutes * 0.4);
      const p1 = 0.93 + 0.07 * Math.sin(animMinutes * 0.4 + 1.4);
      const p2 = 0.93 + 0.07 * Math.sin(animMinutes * 0.4 + 2.8);
      const p3 = 0.93 + 0.07 * Math.sin(animMinutes * 0.4 + 4.2);
      // Observatory: side arched windows + arched door lantern
      drawWarmLightPool(iCtx, 68, 102.5, 8, gStr * 0.22 * p0);
      drawWarmLightPool(iCtx, 88, 102.5, 8, gStr * 0.22 * p0);
      drawWarmLightPool(iCtx, 79, 102, 10, gStr * 0.30 * p0);
      // Chapel: stained-glass side windows, rose window & wall lantern
      drawWarmLightPool(iCtx, 110, 101, 8, gStr * 0.24 * p1);
      drawWarmLightPool(iCtx, 134, 101, 8, gStr * 0.24 * p1);
      drawWarmLightPool(iCtx, 123, 89, 8.5, gStr * 0.26 * p1);
      drawWarmLightPool(iCtx, 117, 102, 8.5, gStr * 0.28 * p1);
      // Bahay Kubo: open tukod window, doorway & capiz lattice window
      drawWarmLightPool(iCtx, 157.5, 98, 9, gStr * 0.26 * p2);
      drawWarmLightPool(iCtx, 167, 100, 9.5, gStr * 0.22 * p2);
      drawWarmLightPool(iCtx, 175, 97.5, 8, gStr * 0.24 * p2);
      // Workshop: hanging left lantern + warm open craft interior
      drawWarmLightPool(iCtx, 193.5, 97.5, 11, gStr * 0.34 * p3);
      drawWarmLightPool(iCtx, 206, 101, 13, gStr * 0.20 * p3);

      // Front path lantern posts — gentle cozy streetlamp halos
      [54, 101, 145, 189, 232].forEach((lx, idx) => {
        const lPulse = 0.94 + 0.06 * Math.sin(animMinutes * 0.5 + idx * 1.1);
        drawWarmLightPool(iCtx, lx + 1, 101, 11.5, gStr * 0.36 * lPulse);
        drawWarmLightPool(iCtx, lx + 1, 111, 8, gStr * 0.14 * lPulse);
      });

      // Left satellite islet lantern glow
      const satDy = Math.round(satBobA - islandBob);
      drawWarmLightPool(iCtx, 31.5, 81 + satDy, 8, gStr * 0.28 * cozyPulse);

      // Castle Keep windows & arched gate torchlight
      drawWarmLightPool(iCtx, 129.5, 60, 8, gStr * 0.22 * cozyPulse);
      drawWarmLightPool(iCtx, 190.5, 60, 8, gStr * 0.22 * cozyPulse);
      drawWarmLightPool(iCtx, 160, 53.5, 10, gStr * 0.28 * cozyPulse);
      drawWarmLightPool(iCtx, 152, 73, 8.5, gStr * 0.32 * cozyPulse);
      drawWarmLightPool(iCtx, 168, 73, 8.5, gStr * 0.32 * cozyPulse);

      // Cozy butter-gold window & lantern cores on top of the night shade
      iCtx.globalCompositeOperation = 'source-over';
      const coreAlpha = clamp(gStr * 0.88, 0, 1);
      iCtx.fillStyle = `rgba(247, 213, 126, ${coreAlpha.toFixed(2)})`;
      // Observatory side windows & door lantern
      iCtx.fillRect(68, 100, 2, 5);
      iCtx.fillRect(88, 100, 2, 5);
      iCtx.fillRect(78, 101, 2, 2);
      // Chapel stained-glass windows, rose window & wall lantern
      iCtx.fillRect(110, 98, 2, 6);
      iCtx.fillRect(134, 98, 2, 6);
      iCtx.fillRect(121, 87, 4, 4);
      iCtx.fillRect(116, 101, 2, 2);
      // Bahay Kubo tukod window, doorway & capiz window
      iCtx.fillRect(155, 96, 5, 4);
      iCtx.fillRect(173, 96, 4, 3);
      iCtx.fillStyle = `rgba(247, 213, 126, ${(coreAlpha * 0.55).toFixed(2)})`;
      iCtx.fillRect(165, 96, 4, 8);
      // Workshop hanging lantern
      iCtx.fillStyle = `rgba(247, 213, 126, ${coreAlpha.toFixed(2)})`;
      iCtx.fillRect(192, 96, 3, 3);
      iCtx.fillStyle = `rgba(255, 242, 200, ${(coreAlpha * 0.82).toFixed(2)})`;
      iCtx.fillRect(193, 97, 1, 1);
      iCtx.fillRect(78, 101, 1, 1);
      iCtx.fillRect(116, 101, 1, 1);

      // Warm lantern glass cores
      [54, 101, 145, 189, 232].forEach((lx) => {
        iCtx.fillStyle = `rgba(247, 213, 126, ${coreAlpha.toFixed(2)})`;
        iCtx.fillRect(lx - 1, 99, 4, 4);
        iCtx.fillStyle = `rgba(255, 242, 200, ${(coreAlpha * 0.82).toFixed(2)})`;
        iCtx.fillRect(lx, 100, 2, 2);
      });

      // Castle warm window & torch cores
      iCtx.fillStyle = `rgba(247, 213, 126, ${coreAlpha.toFixed(2)})`;
      iCtx.fillRect(128, 57, 3, 6);
      iCtx.fillRect(189, 57, 3, 6);
      iCtx.fillRect(158, 50, 4, 7);
      iCtx.fillRect(139, 66, 3, 4);
      iCtx.fillRect(178, 66, 3, 4);
      iCtx.fillStyle = `rgba(255, 240, 194, ${(coreAlpha * 0.85).toFixed(2)})`;
      iCtx.fillRect(151, 72, 2, 2);
      iCtx.fillRect(167, 72, 2, 2);

      // Gentle fireflies drifting over the cozy lit island
      if (sky.glow > 0.35) {
        fireflies.forEach((f) => {
          const fx = Math.round(f.bx + Math.sin(animMinutes * 0.18 + f.phase) * f.rx);
          const fy = Math.round(f.by + Math.cos(animMinutes * 0.22 + f.phase) * f.ry);
          const pulse = 0.35 + 0.65 * Math.sin(animMinutes * 0.45 + f.phase * 2);
          const alpha = clamp((sky.glow - 0.32) * pulse * 0.82, 0, 0.82);
          iCtx.fillStyle = `rgba(255, 232, 152, ${alpha.toFixed(2)})`;
          iCtx.fillRect(fx, fy, 1, 1);
        });
      }

      iCtx.restore();
    }

    // Sync footer town window/lantern glow & ambient music with the sky cycle
    document.body.classList.toggle('is-lit', sky.glow > 0.25);
    nightAmbience.setActive(!fastForward && sky.phase === 'NIGHT');
    dawnAmbience.setActive(!fastForward && (sky.phase === 'DAWN' || sky.phase === 'MORNING'));
    noonAmbience.setActive(!fastForward && (sky.phase === 'NOON' || sky.phase === 'AFTERNOON'));
    duskAmbience.setActive(!fastForward && (sky.phase === 'GOLDEN HOUR' || sky.phase === 'TWILIGHT'));

    // Update clock readout & presets
    const hh = String(Math.floor(timeMinutes / 60) % 24).padStart(2, '0');
    const mm = String(Math.floor(timeMinutes % 60)).padStart(2, '0');
    const clockStr = `${hh}:${mm}`;
    document.getElementById('clock-display').textContent = clockStr;
    document.getElementById('phase-display').textContent = sky.phase;
    document.getElementById('footer-clock').textContent = `${zone.split('/').pop().replace(/_/g, ' ').toUpperCase()} ${clockStr}`;
    document.getElementById('time-slider').value = Math.floor(timeMinutes);
    syncPresetHighlight(timeMinutes);
  }

  let lastFrameTime = null;
  function loop(now) {
    if (lastFrameTime === null) lastFrameTime = now;
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    if (fastForward) {
      offset = posMod(offset + dt * 600, 1440);
    } else if (tweenState) {
      var tp = Math.min(1, (now - tweenState.start) / tweenState.dur);
      var te = tp * tp * (3 - 2 * tp); // ease in and out
      totalMinutes = tweenState.from + tweenState.delta * te;
      if (tp >= 1) { tweenState = null; offset = totalMinutes - zoneMinutes(); if (Math.abs(offset) < 1) offset = 0; }
    }
    animMinutes += dt * (fastForward ? 56 : 8);
    drawScene();
    if (!reducedMotion) requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Clock Controls
  function setFastForward(on) {
    fastForward = Boolean(on);
    fastForwardMusic.setActive(fastForward);
    if (fastForward) {
      nightAmbience.setActive(false);
      dawnAmbience.setActive(false);
      noonAmbience.setActive(false);
      duskAmbience.setActive(false);
    }
  }
  function glideToLive() {
    const from = totalMinutes;
    setFastForward(false);
    setLive(true);
    tweenState = null;
    if (!reducedMotion) { // shortest way round the clock
      const delta = posMod(zoneMinutes() - from + 720, 1440) - 720;
      tweenState = { from: from, delta: delta, start: performance.now(), dur: 1600 };
    }
    drawScene();
  }
  const liveBtn = document.getElementById('live-toggle');
  const liveLabel = document.getElementById('live-label');
  function setLive(on) {
    live = on;
    if (on) offset = 0;
    liveLabel.textContent = on ? 'LIVE' : 'GO LIVE';
  }
  liveBtn.addEventListener('click', () => {
    glideToLive();
  });

  // Timezone picker
  const select = document.getElementById('zone-select');
  let zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : [];
  zones = Array.from(new Set(['Asia/Manila', 'UTC', zone].concat(zones)));
  zones.forEach((tz) => {
    const m = zoneShift(tz, Math.floor(Date.now() / 1000) * 1000);
    const abs = Math.abs(m);
    const gmt = 'GMT' + (m < 0 ? '-' : '+') + Math.floor(abs / 60) + (abs % 60 ? ':' + String(abs % 60).padStart(2, '0') : '');
    select.add(new Option(tz.replace(/_/g, ' ') + ' (' + gmt + ')', tz));
  });
  select.value = zone;
  select.addEventListener('change', () => {
    zone = select.value;
    cache.second = -1;
    tweenState = null;
    try { localStorage.setItem('timezone', zone); } catch (e) {}
    glideToLive();
  });

  // Drag the sun or moon across the sky, like Terraria
  let drag = null;
  const root = document.documentElement;
  function toSky(e) {
    const v = view();
    return { x: (e.clientX - v.left) / v.scale, y: (e.clientY - v.top) / v.scale, scale: v.scale };
  }
  function toIsland(e) {
    const r = islandCanvas.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    return {
      x: (e.clientX - r.left) / r.width * W,
      y: (e.clientY - r.top) / r.height * H
    };
  }
  function hitTree(e) {
    const t = e.target;
    if (t && t.closest && t.closest('a, button, input, select, header, .hero-card, .clock-card')) return false;
    const p = toIsland(e);
    if (!p) return false;
    return Math.abs(p.x - 39) <= 9 && p.y >= satTreeBaseY - 15 && p.y <= satTreeBaseY + 4;
  }
  function hit(e) {
    const t = e.target;
    if (!t.closest || t.closest('a, button, input, select, header, .hero-card, .clock-card')) return false;
    if (t !== skyCanvas && t !== document.body && !t.closest('.hero')) return false;
    if (hitTree(e)) return false;
    const p = toSky(e);
    const reach = Math.max(10, 24 / p.scale);
    return bodies.some((b) => b.a > 0.2 && Math.hypot(p.x - b.x, p.y - b.y) <= reach);
  }
  // Velocity-reactive celestial "whoooz" SFX when dragging the sun/moon
  const celestialWhoosh = (() => {
    let ctx = null;
    let noiseBuffer = null;
    let noiseSrc = null;
    let filter = null;
    let noiseGain = null;
    let osc = null;
    let oscGain = null;
    let active = false;
    let decayTimer = null;

    function ensureContext() {
      if (ctx) return ctx;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        ctx = new Ctx();
        const len = Math.floor(ctx.sampleRate * 2);
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        // Soft pink-ish filtered noise for a smooth airy whoosh
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2 + white * 0.18) * 0.55;
        }
      } catch (error) {
        ctx = null;
      }
      return ctx;
    }

    function start() {
      const audioCtx = ensureContext();
      if (!audioCtx || !noiseBuffer) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      if (active) return;
      active = true;
      const now = audioCtx.currentTime;

      noiseSrc = audioCtx.createBufferSource();
      noiseSrc.buffer = noiseBuffer;
      noiseSrc.loop = true;

      filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, now);
      filter.Q.setValueAtTime(2.6, now);

      noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      // Soft initial pickup swoosh
      noiseGain.gain.linearRampToValueAtTime(0.07, now + 0.06);
      noiseGain.gain.setTargetAtTime(0.0001, now + 0.08, 0.07);

      noiseSrc.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);
      noiseSrc.start(now);

      // Subtle ethereal harmonic glide for a cosmic "whoooz" character
      osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);

      oscGain = audioCtx.createGain();
      oscGain.gain.setValueAtTime(0.0001, now);

      osc.connect(oscGain);
      oscGain.connect(audioCtx.destination);
      osc.start(now);
    }

    function update(speed, timeOfDay) {
      if (!active || !ctx || !filter || !noiseGain || !osc || !oscGain) return;
      const now = ctx.currentTime;
      // Normalize drag speed into 0..1 intensity
      const intensity = Math.min(1, Math.pow(speed / 1.4, 0.75));
      // Sky brightness factor (higher pitch near noon, deeper near midnight)
      const dayFactor = Math.max(0, Math.sin(((timeOfDay - 360) / 720) * Math.PI));

      const targetFreq = 240 + intensity * 1280 + dayFactor * 180;
      const targetNoiseVol = 0.015 + intensity * 0.2;
      const targetOscFreq = 190 + intensity * 280 + dayFactor * 90;
      const targetOscVol = intensity * 0.032;

      filter.frequency.setTargetAtTime(targetFreq, now, 0.035);
      filter.Q.setTargetAtTime(2.2 + intensity * 2.0, now, 0.05);
      noiseGain.gain.setTargetAtTime(targetNoiseVol, now, 0.025);
      osc.frequency.setTargetAtTime(targetOscFreq, now, 0.045);
      oscGain.gain.setTargetAtTime(targetOscVol, now, 0.035);

      if (decayTimer) window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => {
        if (!active || !ctx || !noiseGain || !oscGain) return;
        const t = ctx.currentTime;
        noiseGain.gain.setTargetAtTime(0.0001, t, 0.07);
        oscGain.gain.setTargetAtTime(0.0001, t, 0.07);
      }, 65);
    }

    function stop() {
      if (!active || !ctx) return;
      active = false;
      if (decayTimer) {
        window.clearTimeout(decayTimer);
        decayTimer = null;
      }
      const now = ctx.currentTime;
      const sNoise = noiseSrc;
      const sOsc = osc;
      if (noiseGain) noiseGain.gain.setTargetAtTime(0.0001, now, 0.05);
      if (oscGain) oscGain.gain.setTargetAtTime(0.0001, now, 0.05);
      noiseSrc = null;
      filter = null;
      noiseGain = null;
      osc = null;
      oscGain = null;
      window.setTimeout(() => {
        try { if (sNoise) { sNoise.stop(); sNoise.disconnect(); } } catch (e) {}
        try { if (sOsc) { sOsc.stop(); sOsc.disconnect(); } } catch (e) {}
      }, 220);
    }

    return { start, update, stop };
  })();

  window.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !hit(e)) return;
    e.preventDefault();
    setFastForward(false);
    tweenState = null;
    const halves = posMod(getTimeOfDay() - 360, 1440) / 720; // 0-1 day, 1-2 night
    const whole = Math.floor(halves);
    const sx = toSky(e).x;
    drag = {
      id: e.pointerId,
      x: sx,
      lastX: sx,
      lastTime: performance.now(),
      pos: whole + (1 - Math.cos(Math.PI * (halves - whole))) / 2
    };
    root.classList.add('sky-drag');
    setLive(false);
    celestialWhoosh.start();
  });
  document.addEventListener('click', (e) => {
    if (!hitTree(e)) return;
    tweenState = null;
    if (reducedMotion) {
      offset = posMod(offset + 180, 1440);
      setLive(false);
      drawScene();
      return;
    }
    setFastForward(!fastForward);
    if (fastForward) setLive(false);
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) { root.classList.toggle('sky-grab', hit(e)); return; }
    if (e.pointerId !== drag.id) return;
    const now = performance.now();
    const sx = toSky(e).x;
    const dt = Math.max(8, now - drag.lastTime);
    const speed = Math.abs(sx - drag.lastX) / dt;
    drag.lastX = sx;
    drag.lastTime = now;
    const pos = drag.pos + (sx - drag.x) / (2 * orbit().rx);
    const whole = Math.floor(pos);
    const halves = whole + Math.acos(1 - 2 * (pos - whole)) / Math.PI;
    offset = posMod(360 + halves * 720, 1440) - zoneMinutes();
    drawScene();
    celestialWhoosh.update(speed, getTimeOfDay());
  });
  ['pointerup', 'pointercancel'].forEach((type) => window.addEventListener(type, () => {
    if (drag) celestialWhoosh.stop();
    drag = null;
    root.classList.remove('sky-drag');
  }));
  window.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    if (hit({ target: e.target, clientX: t.clientX, clientY: t.clientY })) e.preventDefault();
  }, { passive: false });

  document.getElementById('time-slider').addEventListener('input', (e) => {
    setFastForward(false);
    tweenState = null;
    setLive(false);
    const targetMin = Number(e.target.value);
    const currentMin = getTimeOfDay();
    offset = targetMin - zoneMinutes();
    drawScene();
  });

  document.querySelectorAll('.time-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFastForward(false);
      var targetMin = Number(btn.getAttribute('data-time'));
      var delta = targetMin - getTimeOfDay();
      setLive(false);
      if (delta > 720) delta -= 1440;
      if (delta < -720) delta += 1440;
      if (reducedMotion) {
        tweenState = null;
        offset = totalMinutes + delta - zoneMinutes();
        drawScene();
      } else {
        tweenState = { from: totalMinutes, delta: delta, start: performance.now(), dur: 1600 };
      }
    });
  });
    if (reducedMotion) {
      drawScene();
      setInterval(drawScene, 1000);
    }
  }
  /* 4b. Inner-page continuous live sky (same atmosphere as landing page)
     Each section page gets a signature smooth color palette from
     assets/color pallet/ with varied pixel-art clouds, celestial details,
     and gentle motion (static under prefers-reduced-motion). */
  function initInnerSky() {
    var skyCanvas = document.getElementById('sky-canvas');
    if (!skyCanvas || document.getElementById('island-canvas')) return;
    var ctx = skyCanvas.getContext('2d');
    if (!ctx) return;

    var W = skyCanvas.width;
    var H = skyCanvas.height;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cls = document.body.classList;

    var themeKey = 'pastel';
    if (cls.contains('page--material')) themeKey = 'pastel';
    else if (cls.contains('page--spiritual')) themeKey = 'dawn';
    else if (cls.contains('page--filipino')) themeKey = 'noon';
    else if (cls.contains('page--meaning')) themeKey = 'dusk';
    else if (cls.contains('page--personal') || cls.contains('page--credits')) themeKey = 'night';

    if (themeKey === 'night') {
      nightAmbience.setActive(true);
    } else if (themeKey === 'dawn' || themeKey === 'pastel') {
      dawnAmbience.setActive(true);
    } else if (themeKey === 'noon') {
      noonAmbience.setActive(true);
    } else if (themeKey === 'dusk') {
      duskAmbience.setActive(true);
    }

    var THEME_CFG = {
      pastel: { bands: SKY_PALETTES.pastel, cloud: CLOUD_PALETTES.pastel, stars: 0.45, moon: false, sun: false, shoot: true,  flare: false, bankAlpha: 0.42, dayLife: 0.72, nightLife: 0.38 },
      dawn:   { bands: SKY_PALETTES.dawn,   cloud: CLOUD_PALETTES.dawn,   stars: 0.18, moon: false, sun: true,  shoot: false, flare: false, bankAlpha: 0.36, dayLife: 0.85, nightLife: 0.28 },
      noon:   { bands: SKY_PALETTES.noon,   cloud: CLOUD_PALETTES.noon,   stars: 0,    moon: false, sun: true,  shoot: false, flare: false, bankAlpha: 0.44, dayLife: 1.0,  nightLife: 0    },
      dusk:   { bands: SKY_PALETTES.dusk,   cloud: CLOUD_PALETTES.dusk,   stars: 0.62, moon: false, sun: false, shoot: false, flare: true,  bankAlpha: 0.38, dayLife: 0.42, nightLife: 0.78 },
      night:  { bands: SKY_PALETTES.night,  cloud: CLOUD_PALETTES.night,  stars: 1.0,  moon: true,  sun: false, shoot: true,  flare: false, bankAlpha: 0.48, dayLife: 0,    nightLife: 1.0  }
    };
    var cfg = THEME_CFG[themeKey] || THEME_CFG.pastel;

    var stars = Array.from({ length: 56 }, function (_, i) {
      return { x: (i * 43 + 13) % W, y: (i * 19 + 7) % 86, phase: i * 0.72 };
    });

    var innerClouds = [
      { baseX: 12,  y: 14, sprite: CLOUD_SPRITES.wisp,      speed: 2.2, alpha: 0.58 },
      { baseX: 174, y: 10, sprite: CLOUD_SPRITES.tiny,      speed: 2.8, alpha: 0.65 },
      { baseX: 274, y: 20, sprite: CLOUD_SPRITES.wisp,      speed: 2.0, alpha: 0.52 },
      { baseX: 24,  y: 34, sprite: CLOUD_SPRITES.swirl,     speed: 3.6, alpha: 0.84 },
      { baseX: 138, y: 22, sprite: CLOUD_SPRITES.tower,     speed: 2.6, alpha: 0.88 },
      { baseX: 246, y: 40, sprite: CLOUD_SPRITES.fluffy,    speed: 4.1, alpha: 0.86 },
      { baseX: -14, y: 74, sprite: CLOUD_SPRITES.puff,      speed: 5.2, alpha: 0.78 },
      { baseX: 110, y: 66, sprite: CLOUD_SPRITES.swirlFlip, speed: 4.6, alpha: 0.78 },
      { baseX: 224, y: 78, sprite: CLOUD_SPRITES.tiny,      speed: 5.8, alpha: 0.70 }
    ];

    function mod(n, m) { return ((n % m) + m) % m; }

    function drawFrame(t) {
      drawSmoothSky(ctx, W, H, cfg.bands);

      // Stars & optional shooting star
      if (cfg.stars > 0) {
        for (var i = 0; i < stars.length; i++) {
          var s = stars[i];
          var tw = 0.42 + 0.58 * Math.sin(t * 1.4 + s.phase);
          ctx.fillStyle = 'rgba(255, 248, 228, ' + (cfg.stars * tw).toFixed(2) + ')';
          ctx.fillRect(s.x, s.y, 1, 1);
          if (tw > 0.88 && cfg.stars > 0.5) {
            ctx.fillRect(s.x - 1, s.y, 3, 1);
            ctx.fillRect(s.x, s.y - 1, 1, 3);
          }
        }
        if (cfg.shoot) {
          var sp = mod(t * 0.22, 10);
          if (sp < 1.4) {
            var prog = sp / 1.4;
            var sx = Math.round(230 - prog * 86);
            var sy = Math.round(10 + prog * 30);
            var sa = Math.sin(prog * Math.PI) * Math.min(1, cfg.stars + 0.25);
            ctx.fillStyle = 'rgba(255, 250, 236, ' + (sa * 0.92).toFixed(2) + ')';
            ctx.fillRect(sx, sy, 2, 2);
            for (var k = 1; k <= 8; k++) {
              ctx.fillStyle = 'rgba(224, 236, 255, ' + (sa * (1 - k / 9) * 0.65).toFixed(2) + ')';
              ctx.fillRect(sx + k * 3, sy - k, 2, 1);
            }
          }
        }
      }

      // Celestial accent matching each reference palette
      if (cfg.sun) {
        var sunX = themeKey === 'dawn' ? 68 : 262;
        var sunY = themeKey === 'dawn' ? 126 : 38;
        ctx.fillStyle = 'rgba(255, 236, 168, 0.22)';
        ctx.fillRect(sunX - 11, sunY - 11, 22, 22);
        ctx.fillStyle = 'rgba(255, 240, 184, 0.45)';
        ctx.fillRect(sunX - 7, sunY - 7, 14, 14);
        ctx.fillStyle = '#FFE89E';
        ctx.fillRect(sunX - 5, sunY - 5, 10, 10);
        ctx.fillStyle = '#FFF9DF';
        ctx.fillRect(sunX - 3, sunY - 3, 6, 6);
      }

      if (cfg.moon) {
        var mx = 252, my = 32;
        ctx.fillStyle = 'rgba(225, 232, 255, 0.18)';
        ctx.fillRect(mx - 9, my - 9, 18, 18);
        ctx.fillStyle = '#E8EEFF';
        ctx.fillRect(mx - 5, my - 6, 10, 12);
        ctx.fillRect(mx - 6, my - 5, 12, 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(mx - 4, my - 4, 8, 8);
        ctx.fillStyle = '#B8C4E8';
        ctx.fillRect(mx - 2, my - 2, 2, 2);
        ctx.fillRect(mx + 2, my + 1, 2, 2);
      }

      if (cfg.flare) {
        // Subtle twilight sunflare cross (nod to Pasted image (4).png)
        var fx = 266, fy = 78;
        var fp = 0.72 + 0.28 * Math.sin(t * 1.6);
        ctx.fillStyle = 'rgba(255, 246, 190, ' + (0.28 * fp).toFixed(2) + ')';
        ctx.fillRect(fx - 18, fy - 1, 36, 3);
        ctx.fillRect(fx - 1, fy - 18, 3, 36);
        ctx.fillStyle = 'rgba(255, 252, 220, ' + (0.78 * fp).toFixed(2) + ')';
        ctx.fillRect(fx - 10, fy, 20, 1);
        ctx.fillRect(fx, fy - 10, 1, 20);
        ctx.fillRect(fx - 2, fy - 2, 5, 5);
      }

      // Layered distant horizon cloud bank
      drawHorizonCloudBank(ctx, W, H, cfg.cloud, t * 1.2, cfg.bankAlpha);

      // Drifting varied pixel-art clouds
      for (var cIdx = 0; cIdx < innerClouds.length; cIdx++) {
        var c = innerClouds[cIdx];
        var sp2 = c.sprite;
        var wrapW = W + sp2.w + 48;
        var cx = Math.round(mod(c.baseX + t * c.speed, wrapW)) - sp2.w - 16;
        var cy = c.y + Math.round(Math.sin(t * 0.45 + cIdx * 1.4) * 1.2);
        drawCloudSprite(ctx, cx, cy, sp2, cfg.cloud, c.alpha);
      }

      // Ambient sky life matching each page's time-of-day palette
      drawAmbientSkyLife(ctx, W, H, t, cfg.dayLife, cfg.nightLife);
    }

    drawFrame(0);
    if (reduced) return;

    var t0 = performance.now();
    function tick(now) {
      drawFrame((now - t0) / 1000);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* 4c. Framed zoomed house (inner pages)
     The framed picture on each topic page is a zoomed crop of the same
     canvas house from the landing island (shared drawHouse), sitting on
     grass with rising chimney smoke, drifting clouds, and a neighbouring
     house cropped at the edge. Decorative; pauses off-screen, via its
     button, and under reduced motion. */
  function initHouseScenes() {
    var HOUSES = {
      material: { id: 'material', style: 'material', x: 62, y: 90, w: 34, h: 21, chimneyX: 0, skyBands: SKY_PALETTES.pastel, cloudPal: CLOUD_PALETTES.pastel, neighbor: 'spiritual', dir: 1, scale: 3.15, cy: 118 },
      spiritual: { id: 'spiritual', style: 'spiritual', x: 106, y: 90, w: 34, h: 21, chimneyX: 0, skyBands: SKY_PALETTES.dawn, cloudPal: CLOUD_PALETTES.dawn, neighbor: 'material', dir: -1, scale: 3.15, cy: 118 },
      filipino: { id: 'filipino', style: 'filipino', x: 150, y: 90, w: 34, h: 21, chimneyX: 0, skyBands: SKY_PALETTES.noon, cloudPal: CLOUD_PALETTES.noon, neighbor: 'spiritual', dir: -1, scale: 3.4, cy: 116, stars: false },
      meaning: { id: 'meaning', style: 'meaning', x: 194, y: 90, w: 34, h: 21, chimneyX: 219.5, chimneyY: 77, skyBands: SKY_PALETTES.dusk, cloudPal: CLOUD_PALETTES.dusk, neighbor: 'filipino', dir: -1, scale: 3.4, cy: 116 },
      castle: { id: 'castle', x: 140, y: 52, w: 40, h: 36, wall: '#6B6187', roof: '#2B7A78', roofDark: '#1D5755', chimneyX: 0, isTower: true, skyBands: SKY_PALETTES.night, cloudPal: CLOUD_PALETTES.night, neighbor: 'meaning', dir: -1, scale: 2.4, cy: 112 },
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
        drawSmoothSky(ctx, 320, 190, cfg.skyBands);

        if (cfg.stars !== false) {
          ctx.fillStyle = 'rgba(252,243,204,0.78)';
          for (var i = 0; i < 16; i++) {
            ctx.fillRect((i * 47 + 13) % 320, (i * 29 + 7) % 70, 2, 2);
          }
        }

        // Drifting varied pixel-art clouds matching the page palette
        var cloudX = Math.round(((26 + t * 5.2) % 390) - 60);
        drawCloudSprite(ctx, cloudX, 14, CLOUD_SPRITES.fluffy, cfg.cloudPal, 0.9);
        var cloudX2 = Math.round(((186 + t * 3.4) % 390) - 54);
        drawCloudSprite(ctx, cloudX2, 34, CLOUD_SPRITES.swirl, cfg.cloudPal, 0.85);
        var cloudX3 = Math.round(((280 + t * 6.4) % 370) - 34);
        drawCloudSprite(ctx, cloudX3, 18, CLOUD_SPRITES.tiny, cfg.cloudPal, 0.72);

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
          // Revamped three-tower Castle Keep matching the main island keep
          drawHouse(ctx, { id: 'meaning', style: 'meaning', x: 292, y: 100, w: 34, h: 21, wall: '#5C564F', roof: '#2E7F82', roofLight: '#4EA8AB', roofDark: '#1C5659', chimneyX: 297 }, { glow: 0.85 });
          ctx.save();
          ctx.translate(160, 148);
          ctx.scale(2.15, 2.15);
          ctx.translate(-160, -84);

          // Curtain wall & crenellations
          ctx.fillStyle = '#534A6B';
          ctx.fillRect(128, 57, 64, 27);
          ctx.fillStyle = '#6A6087';
          ctx.fillRect(128, 57, 64, 2);
          [139, 144, 173, 178].forEach(function (cxPos) {
            ctx.fillRect(cxPos, 54, 3, 3);
          });

          // Side towers & grand central keep with directional masonry shading
          ctx.fillStyle = '#6B6187';
          ctx.fillRect(121, 51, 17, 33);
          ctx.fillRect(182, 51, 17, 33);
          ctx.fillRect(149, 44, 22, 40);
          ctx.fillStyle = '#857AA6';
          ctx.fillRect(121, 51, 3, 33);
          ctx.fillRect(182, 51, 3, 33);
          ctx.fillRect(149, 44, 3, 40);
          ctx.fillStyle = '#4B4263';
          ctx.fillRect(135, 51, 3, 33);
          ctx.fillRect(196, 51, 3, 33);
          ctx.fillRect(168, 44, 3, 40);
          // Stone brick highlights
          ctx.fillStyle = '#7D729C';
          ctx.fillRect(126, 68, 4, 2);
          ctx.fillRect(187, 72, 4, 2);
          ctx.fillRect(154, 62, 5, 2);

          // Grand arched gate with iron portcullis & warm flanking torches
          ctx.fillStyle = '#241B33';
          ctx.fillRect(154, 69, 12, 15);
          ctx.fillRect(156, 67, 8, 2);
          ctx.fillStyle = '#140F23';
          ctx.fillRect(156, 70, 8, 14);
          ctx.fillStyle = '#3B3252';
          ctx.fillRect(158, 70, 1, 14);
          ctx.fillRect(161, 70, 1, 14);
          ctx.fillRect(156, 74, 8, 1);

          // Flanking gate torches with soft warm glow
          var torchPulse = 0.82 + 0.18 * Math.sin(t * 4.5);
          ctx.fillStyle = 'rgba(255, 210, 122, ' + (0.3 * torchPulse).toFixed(2) + ')';
          ctx.fillRect(149, 70, 6, 6);
          ctx.fillRect(165, 70, 6, 6);
          ctx.fillStyle = '#F7D57E';
          ctx.fillRect(151, 72, 2, 2);
          ctx.fillRect(167, 72, 2, 2);

          // Stepped teal roofs with highlight ridges & eave shadows
          ctx.fillStyle = '#1D5755';
          ctx.fillRect(119, 51, 21, 1);
          ctx.fillRect(180, 51, 21, 1);
          ctx.fillRect(146, 44, 28, 1);
          ctx.fillStyle = '#2B7A78';
          ctx.fillRect(119, 46, 21, 5);
          ctx.fillRect(123, 41, 13, 5);
          ctx.fillRect(180, 46, 21, 5);
          ctx.fillRect(184, 41, 13, 5);
          ctx.fillRect(146, 39, 28, 5);
          ctx.fillRect(150, 34, 20, 5);
          ctx.fillRect(155, 31, 10, 3);
          ctx.fillStyle = '#48A8A5';
          ctx.fillRect(123, 41, 13, 1);
          ctx.fillRect(184, 41, 13, 1);
          ctx.fillRect(155, 31, 10, 1);
          ctx.fillRect(150, 35, 5, 2);

          // Fluttering golden pennants
          var wave0 = Math.floor((t * 2) % 2);
          var wave1 = Math.floor((t * 2 + 1) % 2);
          ctx.fillStyle = '#FFE081';
          ctx.fillRect(159, 25, 1, 6);
          ctx.fillRect(160, 25 + wave1, 6, 2);
          ctx.fillStyle = '#E7C34C';
          ctx.fillRect(163, 26 + wave1, 3, 1);
          ctx.fillStyle = '#FFE081';
          ctx.fillRect(129, 36, 1, 5);
          ctx.fillRect(130, 36 + wave0, 4, 2);
          ctx.fillRect(190, 36, 1, 5);
          ctx.fillRect(191, 36 + wave0, 4, 2);

          // Cozy flickering windows
          [[128, 57, 3, 6], [189, 57, 3, 6], [158, 50, 4, 7], [139, 66, 3, 4], [178, 66, 3, 4]].forEach(function (win, idx) {
            ctx.globalAlpha = 0.78 + 0.22 * Math.sin(t * 2.8 + idx * 1.5);
            ctx.fillStyle = '#F7D57E';
            ctx.fillRect(win[0], win[1], win[2], win[3]);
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
            drawHouse(ctx, neighborCfg, { glow: 0.85, t: t });
            ctx.globalAlpha = 1;
          }
          drawHouse(ctx, cfg, { glow: 0.9, t: t });
          ctx.restore();
        }

        // Chimney smoke rising from the zoomed house (Workshop)
        if (cfg.chimneyX) {
          var chimX = 160 + (cfg.chimneyX - cx) * cfg.scale;
          var chimY = cfg.cy + (((cfg.chimneyY !== undefined ? cfg.chimneyY : (cfg.y - 9)) - cyCfg) * cfg.scale);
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

      draw(performance.now());
      if (reduced) return;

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
     60fps Canvas 2D diagonal pixel-dither tile wipe (gold leading/trailing
     scatter edge + deep indigo fill) with centered "Now entering" typography
     and page-switch audio playback.
     ---------------------------------------------------------------------- */
  function initPageTransition() {
    var reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var TRANSITION_KEY = "levelUpYourSelf.pixelTransition";
    var TRANSITION_AUDIO_SRC = "assets/media/page-switch.mp3";
    var PAGE_TITLES = {
      "material-self.html": "The Observatory",
      "spiritual-self.html": "The Chapel",
      "filipino-identity.html": "The Bahay Kubo",
      "meaning-of-life.html": "The Workshop",
      "personal-development.html": "The Castle Keep",
      "credits.html": "The Guild Hall",
      "index.html": "The Floating Town",
    };

    var transitionAudio = null;
    try {
      transitionAudio = new Audio(TRANSITION_AUDIO_SRC);
      transitionAudio.preload = "auto";
      transitionAudio.volume = 0.75;
    } catch (error) {
      transitionAudio = null;
    }

    function playTransitionAudio(onFinish) {
      var settled = false;
      var fallbackTimer = null;

      function done() {
        if (settled) return;
        settled = true;
        if (fallbackTimer) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        if (transitionAudio) {
          transitionAudio.removeEventListener("ended", done);
          transitionAudio.removeEventListener("error", done);
        }
        if (onFinish) onFinish();
      }

      if (!transitionAudio) {
        done();
        return;
      }

      try {
        transitionAudio.pause();
        transitionAudio.currentTime = 0;
      } catch (error) {
        /* ignore reset errors */
      }

      transitionAudio.addEventListener("ended", done, { once: true });
      transitionAudio.addEventListener("error", done, { once: true });
      fallbackTimer = window.setTimeout(done, 2400);

      try {
        var playPromise = transitionAudio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(done);
        }
      } catch (error) {
        done();
      }
    }

    var overlay = null;
    var canvas = null;
    var ctx = null;
    var title = null;

    if (!reducedMotion) {
      overlay = document.createElement("div");
      overlay.className = "page-transition";
      overlay.setAttribute("aria-hidden", "true");

      canvas = document.createElement("canvas");
      canvas.className = "page-transition__canvas";
      ctx = canvas.getContext("2d");

      var banner = document.createElement("div");
      banner.className = "page-transition__banner";
      var label = document.createElement("span");
      label.className = "page-transition__label";
      label.textContent = "NOW ENTERING";
      title = document.createElement("span");
      title.className = "page-transition__title";
      banner.appendChild(label);
      banner.appendChild(title);

      overlay.appendChild(canvas);
      overlay.appendChild(banner);
      document.body.appendChild(overlay);
    }

    var TILE = 26;
    var GOLD = "#F5E171";
    var DARK = "#140F23";
    var BAND = 0.16;

    function buildGrid() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      var cols = Math.ceil(w / TILE);
      var rows = Math.ceil(h / TILE);
      var thresholds = new Float32Array(cols * rows);

      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var diag = (c / Math.max(1, cols - 1)) * 0.56 + (r / Math.max(1, rows - 1)) * 0.44;
          thresholds[r * cols + c] = diag * 0.7 + Math.random() * 0.3;
        }
      }
      return { w: w, h: h, cols: cols, rows: rows, thresholds: thresholds };
    }

    function runWipe(mode, duration, onMid, onDone) {
      if (!ctx) {
        if (onDone) onDone();
        return;
      }
      var grid = buildGrid();
      var start = null;
      var midFired = false;

      function frame(ts) {
        if (start === null) start = ts;
        var raw = Math.min(1, (ts - start) / duration);
        // Smooth ease-in-out
        var eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        var progress = eased * (1 + BAND);

        if (mode === "in" && !midFired && raw >= 0.55) {
          midFired = true;
          if (onMid) onMid();
        }

        ctx.clearRect(0, 0, grid.w, grid.h);
        var cols = grid.cols;
        var rows = grid.rows;
        var th = grid.thresholds;

        if (mode === "in") {
          for (var r = 0; r < rows; r++) {
            var y = r * TILE;
            var rowOff = r * cols;
            for (var c = 0; c < cols; c++) {
              var t = th[rowOff + c];
              if (t < progress - BAND) {
                ctx.fillStyle = DARK;
                ctx.fillRect(c * TILE, y, TILE + 1, TILE + 1);
              } else if (t < progress) {
                ctx.fillStyle = GOLD;
                ctx.fillRect(c * TILE, y, TILE, TILE);
              }
            }
          }
        } else {
          for (var r2 = 0; r2 < rows; r2++) {
            var y2 = r2 * TILE;
            var rowOff2 = r2 * cols;
            for (var c2 = 0; c2 < cols; c2++) {
              var t2 = th[rowOff2 + c2];
              if (t2 > progress) {
                ctx.fillStyle = DARK;
                ctx.fillRect(c2 * TILE, y2, TILE + 1, TILE + 1);
              } else if (t2 > progress - BAND) {
                ctx.fillStyle = GOLD;
                ctx.fillRect(c2 * TILE, y2, TILE, TILE);
              }
            }
          }
        }

        if (raw < 1) {
          window.requestAnimationFrame(frame);
        } else {
          if (mode === "in") {
            ctx.fillStyle = DARK;
            ctx.fillRect(0, 0, grid.w, grid.h);
          } else {
            ctx.clearRect(0, 0, grid.w, grid.h);
          }
          if (onDone) onDone();
        }
      }

      window.requestAnimationFrame(frame);
    }

    // Arrival dissolve on destination page
    if (!reducedMotion && overlay) {
      try {
        if (sessionStorage.getItem(TRANSITION_KEY) === "1") {
          sessionStorage.removeItem(TRANSITION_KEY);
          if (ctx) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            ctx.fillStyle = DARK;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          overlay.classList.add("is-visible");

          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              runWipe("out", 460, null, function () {
                overlay.classList.remove("is-visible", "is-showing-title");
              });
            });
          });
        }
      } catch (error) {
        /* sessionStorage unavailable */
      }
    }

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

      try {
        var dest = new URL(link.href, window.location.href);
        if (dest.pathname === window.location.pathname && dest.hash) return;
      } catch (error) {
        return;
      }

      event.preventDefault();
      navigating = true;
      nightAmbience.setActive(false);
      dawnAmbience.setActive(false);
      noonAmbience.setActive(false);
      duskAmbience.setActive(false);
      fastForwardMusic.setActive(false);

      if (reducedMotion || !overlay) {
        playTransitionAudio(function () {
          window.location.href = link.href;
        });
        return;
      }

      var file = href.split("#")[0].split("/").pop();
      title.textContent =
        PAGE_TITLES[file] ||
        link.textContent.trim().replace(/\s+/g, " ").slice(0, 60) ||
        "LEVEL UP YOUR SELF";

      try {
        sessionStorage.setItem(TRANSITION_KEY, "1");
      } catch (error) {
        /* ignore */
      }

      var wipeDone = false;
      var audioDone = false;
      var didNavigate = false;

      function tryNavigate() {
        if (didNavigate || !wipeDone || !audioDone) return;
        didNavigate = true;
        window.location.href = link.href;
      }

      playTransitionAudio(function () {
        audioDone = true;
        tryNavigate();
      });

      overlay.classList.add("is-visible", "is-blocking");
      runWipe(
        "in",
        420,
        function () {
          overlay.classList.add("is-showing-title");
        },
        function () {
          window.setTimeout(function () {
            wipeDone = true;
            tryNavigate();
          }, 260);
        }
      );
    });

    window.addEventListener("pageshow", function (event) {
      navigating = false;
      if (transitionAudio) {
        try {
          transitionAudio.pause();
          transitionAudio.currentTime = 0;
        } catch (error) {
          /* ignore */
        }
      }
      if (event && event.persisted && overlay) {
        overlay.classList.remove("is-visible", "is-blocking", "is-showing-title");
        if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
  }

  /* 6. Level 3 Matchmaker activity (Filipino Identity) */
  function initMatchmaker() {
    document.querySelectorAll("[data-matchmaker]").forEach(function (root) {
      var exampleBtns = Array.prototype.slice.call(root.querySelectorAll("[data-match-example]"));
      var categoryBtns = Array.prototype.slice.call(root.querySelectorAll("[data-match-category]"));
      var scoreEl = root.querySelector("[data-match-score]");
      var feedbackEl = root.querySelector("[data-match-feedback]");
      var resetBtn = root.querySelector("[data-match-reset]");
      var selectedExample = null;
      var matchedCount = 0;

      function updateScore() {
        if (scoreEl) scoreEl.textContent = "Matched: " + matchedCount + " / " + exampleBtns.length;
      }

      function clearSelection() {
        exampleBtns.forEach(function (b) { b.classList.remove("is-selected", "is-wrong"); });
        categoryBtns.forEach(function (b) { b.classList.remove("is-wrong"); });
        selectedExample = null;
      }

      exampleBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          clearSelection();
          selectedExample = btn;
          btn.classList.add("is-selected");
          if (feedbackEl) {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "Now tap the matching category for " + btn.textContent.trim() + ".";
          }
        });
      });

      categoryBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          if (!selectedExample) {
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--error";
              feedbackEl.textContent = "Tap an example on the left first, then tap its category.";
            }
            return;
          }
          var exKey = selectedExample.getAttribute("data-match-example");
          var catKey = btn.getAttribute("data-match-category");
          if (exKey === catKey) {
            selectedExample.classList.remove("is-selected");
            selectedExample.classList.add("is-matched");
            selectedExample.disabled = true;
            btn.classList.add("is-matched");
            btn.disabled = true;
            matchedCount += 1;
            updateScore();
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--success";
              feedbackEl.textContent = matchedCount === exampleBtns.length
                ? "Great job! You matched all 4 Filipino cultural markers."
                : "Correct match: " + selectedExample.textContent.trim() + " \u2192 " + btn.textContent.trim() + ".";
            }
            selectedExample = null;
          } else {
            selectedExample.classList.add("is-wrong");
            btn.classList.add("is-wrong");
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--error";
              feedbackEl.textContent = "Not quite — try a different category for " + selectedExample.textContent.trim() + ".";
            }
            var wrongEx = selectedExample;
            window.setTimeout(function () {
              wrongEx.classList.remove("is-wrong");
              btn.classList.remove("is-wrong");
            }, 600);
          }
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          matchedCount = 0;
          selectedExample = null;
          exampleBtns.forEach(function (b) {
            b.disabled = false;
            b.classList.remove("is-selected", "is-matched", "is-wrong");
          });
          categoryBtns.forEach(function (b) {
            b.disabled = false;
            b.classList.remove("is-matched", "is-wrong");
          });
          updateScore();
          if (feedbackEl) {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "";
          }
        });
      }
    });
  }

  /* 7. Level 4 Reflection Activity (Frankl's Sources of Meaning) */
  function initMeaningQuiz() {
    document.querySelectorAll("[data-meaning-quiz]").forEach(function (root) {
      var items = Array.prototype.slice.call(root.querySelectorAll(".meaning-quiz__item"));
      var scoreEl = root.querySelector("[data-quiz-score]");
      var feedbackEl = root.querySelector("[data-quiz-feedback]");
      var resetBtn = root.querySelector("[data-quiz-reset]");

      function updateScore() {
        var solved = items.filter(function (item) { return item.getAttribute("data-solved") === "true"; }).length;
        if (scoreEl) scoreEl.textContent = "Correct: " + solved + " / " + items.length;
        if (feedbackEl) {
          if (solved === items.length) {
            feedbackEl.className = "feedback feedback--success";
            feedbackEl.textContent = "Well done! You identified all 4 sources of meaning.";
          } else {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "";
          }
        }
      }

      items.forEach(function (item) {
        var answer = item.getAttribute("data-answer");
        var pills = Array.prototype.slice.call(item.querySelectorAll(".quiz-pill"));
        var resultEl = item.querySelector(".meaning-quiz__result");

        pills.forEach(function (pill) {
          pill.addEventListener("click", function () {
            if (item.getAttribute("data-solved") === "true") return;
            var choice = pill.getAttribute("data-choice");
            pills.forEach(function (p) { p.classList.remove("is-wrong"); });
            if (choice === answer) {
              item.setAttribute("data-solved", "true");
              pill.classList.add("is-correct");
              pills.forEach(function (p) { p.disabled = true; });
              if (resultEl) {
                resultEl.className = "meaning-quiz__result is-correct";
                resultEl.textContent = "Correct \u2014 this shows " + answer + ".";
              }
              updateScore();
            } else {
              pill.classList.add("is-wrong");
              if (resultEl) {
                resultEl.className = "meaning-quiz__result is-wrong";
                resultEl.textContent = "Not quite \u2014 try another source of meaning.";
              }
            }
          });
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          items.forEach(function (item) {
            item.removeAttribute("data-solved");
            item.querySelectorAll(".quiz-pill").forEach(function (p) {
              p.disabled = false;
              p.classList.remove("is-correct", "is-wrong");
            });
            var resultEl = item.querySelector(".meaning-quiz__result");
            if (resultEl) {
              resultEl.className = "meaning-quiz__result";
              resultEl.textContent = "";
            }
          });
          updateScore();
        });
      }
    });
  }

  /* Secret header-tree easter egg
     Clicking the mini-island pine tree flashes a rounded-square popup
     with a smooth spring pop animation and auto-dismisses cleanly.
     ---------------------------------------------------------------------- */
  function initTreeEasterEgg() {
    var tree = document.querySelector("[data-easter-tree]");
    if (!tree) return;

    var IMAGE_SRC = "assets/images/easter-egg-tree.jpg";
    var preloaded = false;
    function preloadImage() {
      if (preloaded) return;
      preloaded = true;
      var probe = new Image();
      probe.src = IMAGE_SRC;
    }

    var overlay = document.createElement("div");
    overlay.className = "tree-easter-overlay";
    overlay.setAttribute("aria-hidden", "true");

    var flash = document.createElement("div");
    flash.className = "tree-easter-flash";

    var card = document.createElement("div");
    card.className = "tree-easter-card";

    var img = document.createElement("img");
    img.className = "tree-easter-img";
    img.src = IMAGE_SRC;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;

    card.appendChild(img);
    overlay.appendChild(flash);
    overlay.appendChild(card);
    document.body.appendChild(overlay);

    var closeTimer = null;
    var hideTimer = null;
    var isHovered = false;

    function clearTimers() {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (hideTimer) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
    }

    function scheduleAutoClose(delay) {
      if (closeTimer) window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(closePopup, delay);
    }

    function closePopup() {
      if (!overlay.classList.contains("is-open")) return;
      clearTimers();
      overlay.classList.remove("is-open");
      overlay.classList.add("is-closing");
      hideTimer = window.setTimeout(function () {
        overlay.classList.remove("is-closing");
        overlay.setAttribute("aria-hidden", "true");
      }, 290);
    }

    function openPopup() {
      preloadImage();
      clearTimers();
      overlay.classList.remove("is-open", "is-closing");
      void card.offsetWidth;
      overlay.setAttribute("aria-hidden", "false");
      overlay.classList.add("is-open");

      tree.classList.remove("is-nudged");
      void tree.offsetWidth;
      tree.classList.add("is-nudged");

      if (!isHovered) scheduleAutoClose(2600);
    }

    tree.addEventListener("pointerenter", preloadImage, { once: true });
    tree.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openPopup();
    });

    card.addEventListener("mouseenter", function () {
      isHovered = true;
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    });

    card.addEventListener("mouseleave", function () {
      isHovered = false;
      if (overlay.classList.contains("is-open")) {
        scheduleAutoClose(1200);
      }
    });

    overlay.addEventListener("click", closePopup);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closePopup();
    });
  }

  /* 6. Level 3 Matchmaker activity (Filipino Identity) */
  function initMatchmaker() {
    document.querySelectorAll("[data-matchmaker]").forEach(function (root) {
      var exampleBtns = Array.prototype.slice.call(root.querySelectorAll("[data-match-example]"));
      var categoryBtns = Array.prototype.slice.call(root.querySelectorAll("[data-match-category]"));
      var scoreEl = root.querySelector("[data-match-score]");
      var feedbackEl = root.querySelector("[data-match-feedback]");
      var resetBtn = root.querySelector("[data-match-reset]");
      var selectedExample = null;
      var matchedCount = 0;

      function updateScore() {
        if (scoreEl) scoreEl.textContent = "Matched: " + matchedCount + " / " + exampleBtns.length;
      }

      function clearSelection() {
        exampleBtns.forEach(function (b) { b.classList.remove("is-selected", "is-wrong"); });
        categoryBtns.forEach(function (b) { b.classList.remove("is-wrong"); });
        selectedExample = null;
      }

      exampleBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          clearSelection();
          selectedExample = btn;
          btn.classList.add("is-selected");
          if (feedbackEl) {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "Now tap the matching category for " + btn.textContent.trim() + ".";
          }
        });
      });

      categoryBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          if (!selectedExample) {
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--error";
              feedbackEl.textContent = "Tap an example on the left first, then tap its category.";
            }
            return;
          }
          var exKey = selectedExample.getAttribute("data-match-example");
          var catKey = btn.getAttribute("data-match-category");
          if (exKey === catKey) {
            selectedExample.classList.remove("is-selected");
            selectedExample.classList.add("is-matched");
            selectedExample.disabled = true;
            btn.classList.add("is-matched");
            btn.disabled = true;
            matchedCount += 1;
            updateScore();
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--success";
              feedbackEl.textContent = matchedCount === exampleBtns.length
                ? "Great job! You matched all 4 Filipino cultural markers."
                : "Correct match: " + selectedExample.textContent.trim() + " \u2192 " + btn.textContent.trim() + ".";
            }
            selectedExample = null;
          } else {
            selectedExample.classList.add("is-wrong");
            btn.classList.add("is-wrong");
            if (feedbackEl) {
              feedbackEl.className = "feedback feedback--error";
              feedbackEl.textContent = "Not quite — try a different category for " + selectedExample.textContent.trim() + ".";
            }
            var wrongEx = selectedExample;
            window.setTimeout(function () {
              wrongEx.classList.remove("is-wrong");
              btn.classList.remove("is-wrong");
            }, 600);
          }
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          matchedCount = 0;
          selectedExample = null;
          exampleBtns.forEach(function (b) {
            b.disabled = false;
            b.classList.remove("is-selected", "is-matched", "is-wrong");
          });
          categoryBtns.forEach(function (b) {
            b.disabled = false;
            b.classList.remove("is-matched", "is-wrong");
          });
          updateScore();
          if (feedbackEl) {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "";
          }
        });
      }
    });
  }

  /* 7. Level 4 Reflection Activity (Frankl's Sources of Meaning) */
  function initMeaningQuiz() {
    document.querySelectorAll("[data-meaning-quiz]").forEach(function (root) {
      var items = Array.prototype.slice.call(root.querySelectorAll(".meaning-quiz__item"));
      var scoreEl = root.querySelector("[data-quiz-score]");
      var feedbackEl = root.querySelector("[data-quiz-feedback]");
      var resetBtn = root.querySelector("[data-quiz-reset]");

      function updateScore() {
        var solved = items.filter(function (item) { return item.getAttribute("data-solved") === "true"; }).length;
        if (scoreEl) scoreEl.textContent = "Correct: " + solved + " / " + items.length;
        if (feedbackEl) {
          if (solved === items.length) {
            feedbackEl.className = "feedback feedback--success";
            feedbackEl.textContent = "Well done! You identified all 4 sources of meaning.";
          } else {
            feedbackEl.className = "feedback";
            feedbackEl.textContent = "";
          }
        }
      }

      items.forEach(function (item) {
        var answer = item.getAttribute("data-answer");
        var pills = Array.prototype.slice.call(item.querySelectorAll(".quiz-pill"));
        var resultEl = item.querySelector(".meaning-quiz__result");

        pills.forEach(function (pill) {
          pill.addEventListener("click", function () {
            if (item.getAttribute("data-solved") === "true") return;
            var choice = pill.getAttribute("data-choice");
            pills.forEach(function (p) { p.classList.remove("is-wrong"); });
            if (choice === answer) {
              item.setAttribute("data-solved", "true");
              pill.classList.add("is-correct");
              pills.forEach(function (p) { p.disabled = true; });
              if (resultEl) {
                resultEl.className = "meaning-quiz__result is-correct";
                resultEl.textContent = "Correct \u2014 this shows " + answer + ".";
              }
              updateScore();
            } else {
              pill.classList.add("is-wrong");
              if (resultEl) {
                resultEl.className = "meaning-quiz__result is-wrong";
                resultEl.textContent = "Not quite \u2014 try another source of meaning.";
              }
            }
          });
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          items.forEach(function (item) {
            item.removeAttribute("data-solved");
            item.querySelectorAll(".quiz-pill").forEach(function (p) {
              p.disabled = false;
              p.classList.remove("is-correct", "is-wrong");
            });
            var resultEl = item.querySelector(".meaning-quiz__result");
            if (resultEl) {
              resultEl.className = "meaning-quiz__result";
              resultEl.textContent = "";
            }
          });
          updateScore();
        });
      }
    });
  }

  /* 0. Global startup animation overlay
     Plays once per session uptime and again whenever the user refreshes,
     overlaying whichever page is loaded, then transforming into the page.
     ---------------------------------------------------------------------- */
  function initStartupOverlay() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    var STARTUP_KEY = "levelUpYourSelf.startupPlayed";
    var TRANSITION_KEY = "levelUpYourSelf.pixelTransition";
    var navType = "navigate";

    try {
      var navEntries = performance.getEntriesByType && performance.getEntriesByType("navigation");
      if (navEntries && navEntries.length > 0 && navEntries[0].type) {
        navType = navEntries[0].type;
      } else if (performance.navigation && performance.navigation.type === 1) {
        navType = "reload";
      }
    } catch (error) {
      navType = "navigate";
    }

    var shouldPlay = navType === "reload";
    if (!shouldPlay) {
      try {
        shouldPlay = sessionStorage.getItem(STARTUP_KEY) !== "1";
      } catch (error) {
        shouldPlay = true;
      }
    }

    if (!shouldPlay) return;

    try {
      sessionStorage.setItem(STARTUP_KEY, "1");
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch (error) {
      /* sessionStorage unavailable */
    }

    var root = document.documentElement;
    root.classList.add("startup-active");

    var overlay = document.createElement("div");
    overlay.className = "startup-overlay";
    overlay.setAttribute("role", "presentation");
    overlay.setAttribute("aria-hidden", "true");

    var emblem = document.createElement("div");
    emblem.className = "startup-overlay__emblem";

    var video = document.createElement("video");
    video.className = "startup-overlay__video";
    video.src = "assets/media/start-up.mp4";
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = "auto";
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("autoplay", "");

    emblem.appendChild(video);
    overlay.appendChild(emblem);
    document.body.appendChild(overlay);

    var finished = false;
    var fallbackTimer = null;

    function finishStartup() {
      if (finished) return;
      finished = true;
      if (fallbackTimer) {
        window.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      document.removeEventListener("keydown", onKeyDown);
      root.classList.remove("startup-active");
      overlay.classList.add("is-exiting");
      window.setTimeout(function () {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 700);
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        finishStartup();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    video.addEventListener("ended", finishStartup, { once: true });
    video.addEventListener("error", finishStartup, { once: true });

    // Safety fallback so the overlay can never get stuck
    fallbackTimer = window.setTimeout(finishStartup, 5200);

    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        window.setTimeout(finishStartup, 900);
      });
    }
  }

  if (document.body) {
    initStartupOverlay();
  } else {
    document.addEventListener("DOMContentLoaded", initStartupOverlay, { once: true });
  }

  /* Global UI Hover & Select SFX
     Plays assets/media/ui-hover.wav on all hoverable interactive elements
     (while preserving assets/media/house-hover.mp3 on the island houses),
     and plays assets/media/ui-select.wav on clicking any clickable element
     (including the island houses).
     ---------------------------------------------------------------------- */
  function initUiSfx() {
    var HOVER_SRC = "assets/media/ui-hover.wav";
    var SELECT_SRC = "assets/media/ui-select.wav";
    var HOVER_VOLUME = 0.45;
    var SELECT_VOLUME = 0.65;

    var INTERACTIVE_SELECTOR = [
      "a[href]",
      "button",
      "summary",
      "select",
      "input[type='button']",
      "input[type='submit']",
      "input[type='reset']",
      "input[type='checkbox']",
      "input[type='radio']",
      "input[type='range']",
      "label[for]",
      "[role='button']",
      "[role='link']",
      "[role='tab']",
      "[role='menuitem']",
      "[role='option']",
      "[role='switch']",
      "[role='checkbox']",
      "[role='radio']",
      "[tabindex]:not([tabindex='-1'])",
      ".choice-list__option",
      ".section-card",
      ".dev-card",
      ".prompt-grid .card",
      ".mode-choice-card",
      ".item-tile",
      ".cat-chip",
      ".trait-chip",
      ".dialogue-choice",
      ".pokedex-cell",
      ".pcenter-slot",
      ".pcenter-party-btn",
      ".pcenter-arrow",
      ".pokedex-cat-btn",
      ".poke-icon-btn",
      ".portal-meadow__trigger",
      ".portal-enter-banner",
      "[data-easter-tree]"
    ].join(", ");

    // House elements & footer doors keep their dedicated hover SFX,
    // while still playing ui-select.wav on click.
    var HOUSE_HOVER_SELECTOR = ".island-hotspot, [data-building-pill], .ft-door";

    function createPool(src, volume, size) {
      var pool = [];
      var idx = 0;
      for (var i = 0; i < size; i++) {
        try {
          var el = new Audio(src);
          el.preload = "auto";
          el.volume = volume;
          pool.push(el);
        } catch (error) {
          /* ignore audio creation errors */
        }
      }
      return function play() {
        if (!pool.length) return;
        var audio = pool[idx];
        idx = (idx + 1) % pool.length;
        try {
          audio.pause();
          audio.currentTime = 0;
          var p = audio.play();
          if (p && typeof p.catch === "function") {
            p.catch(function () {});
          }
        } catch (error) {
          /* ignore autoplay or audio errors */
        }
      };
    }

    var playHoverRaw = createPool(HOVER_SRC, HOVER_VOLUME, 4);
    var playSelectRaw = createPool(SELECT_SRC, SELECT_VOLUME, 3);

    var lastHoverTime = 0;
    var lastSelectTime = 0;
    var lastHoveredEl = null;

    function playHover() {
      var now = Date.now();
      if (now - lastHoverTime < 40) return;
      lastHoverTime = now;
      playHoverRaw();
    }

    function playSelect() {
      var now = Date.now();
      if (now - lastSelectTime < 80) return;
      lastSelectTime = now;
      playSelectRaw();
    }

    function isDisabled(el) {
      if (!el) return true;
      if (el.disabled) return true;
      if (el.getAttribute("aria-disabled") === "true") return true;
      if (el.hidden) return true;
      return false;
    }

    function findInteractive(target) {
      if (!target || typeof target.closest !== "function") return null;
      var el = target.closest(INTERACTIVE_SELECTOR);
      if (!el || isDisabled(el)) return null;
      return el;
    }

    document.addEventListener(
      "pointerover",
      function (event) {
        if (event.pointerType === "touch") return;
        var el = findInteractive(event.target);
        if (!el) {
          lastHoveredEl = null;
          return;
        }
        if (el === lastHoveredEl) return;
        lastHoveredEl = el;
        // Keep dedicated house-hover.mp3 on island houses & building pills
        if (el.matches && el.matches(HOUSE_HOVER_SELECTOR)) return;
        playHover();
      },
      true
    );

    document.addEventListener(
      "pointerout",
      function (event) {
        if (!lastHoveredEl) return;
        var related = event.relatedTarget;
        if (related && lastHoveredEl.contains && lastHoveredEl.contains(related)) return;
        lastHoveredEl = null;
      },
      true
    );

    document.addEventListener(
      "click",
      function (event) {
        if (event.button && event.button !== 0) return;
        var el = findInteractive(event.target);
        if (!el) return;
        playSelect();
      },
      true
    );
  }

  /* Footer town doors
     Hovering a house door swings it open (CSS). Clicking fully opens the
     door, waits for the animation, then redirects to the linked profile.
     Ctrl/Cmd/Shift/middle-click keep normal new-tab behaviour.
     ---------------------------------------------------------------------- */
  function initFooterDoors() {
    var doors = document.querySelectorAll(".footer-town .ft-door");
    if (!doors.length) return;

    var reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var OPEN_DELAY = reducedMotion ? 0 : 420;

    // Synthesized wooden door / castle gate opening SFX on hover
    var doorAudioCtx = null;
    var lastDoorSfxTime = 0;

    function getDoorAudioCtx() {
      if (doorAudioCtx) return doorAudioCtx;
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        doorAudioCtx = new Ctx();
      } catch (error) {
        doorAudioCtx = null;
      }
      return doorAudioCtx;
    }

    function playDoorOpenSfx(isGate) {
      var nowMs = Date.now();
      if (nowMs - lastDoorSfxTime < 60) return;
      lastDoorSfxTime = nowMs;

      var ctx = getDoorAudioCtx();
      if (!ctx) return;
      if (ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }

      var now = ctx.currentTime;

      // 1. Crisp wooden/iron latch click
      var latchOsc = ctx.createOscillator();
      var latchGain = ctx.createGain();
      latchOsc.type = "triangle";
      latchOsc.frequency.setValueAtTime(isGate ? 185 : 320, now);
      latchOsc.frequency.exponentialRampToValueAtTime(isGate ? 72 : 120, now + 0.035);
      latchGain.gain.setValueAtTime(0.0001, now);
      latchGain.gain.linearRampToValueAtTime(isGate ? 0.16 : 0.12, now + 0.005);
      latchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      latchOsc.connect(latchGain);
      latchGain.connect(ctx.destination);
      latchOsc.start(now);
      latchOsc.stop(now + 0.045);

      // 2. Warm hinge creak / swing matching the 260ms open animation
      var creakStart = now + 0.025;
      var creakDur = isGate ? 0.28 : 0.21;

      var creakOsc = ctx.createOscillator();
      var creakFilter = ctx.createBiquadFilter();
      var creakGain = ctx.createGain();

      creakOsc.type = "sawtooth";
      var baseFreq = isGate ? 128 : 215;
      creakOsc.frequency.setValueAtTime(baseFreq, creakStart);
      creakOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, creakStart + creakDur * 0.55);
      creakOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, creakStart + creakDur);

      creakFilter.type = "bandpass";
      creakFilter.frequency.setValueAtTime(isGate ? 420 : 760, creakStart);
      creakFilter.frequency.linearRampToValueAtTime(isGate ? 680 : 1180, creakStart + creakDur * 0.6);
      creakFilter.Q.setValueAtTime(isGate ? 4.2 : 5.0, creakStart);

      creakGain.gain.setValueAtTime(0.0001, creakStart);
      creakGain.gain.linearRampToValueAtTime(isGate ? 0.13 : 0.095, creakStart + 0.04);
      creakGain.gain.exponentialRampToValueAtTime(0.0001, creakStart + creakDur);

      creakOsc.connect(creakFilter);
      creakFilter.connect(creakGain);
      creakGain.connect(ctx.destination);
      creakOsc.start(creakStart);
      creakOsc.stop(creakStart + creakDur + 0.02);
    }

    doors.forEach(function (door) {
      var isGate = door.classList.contains("ft-door--gate");
      door.addEventListener("mouseenter", function () {
        playDoorOpenSfx(isGate);
      });
      door.addEventListener("focus", function () {
        playDoorOpenSfx(isGate);
      });
      door.addEventListener("click", function (event) {
        if (event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        var href = door.getAttribute("href");
        if (!href) return;
        event.preventDefault();
        door.classList.add("is-open");
        window.setTimeout(function () {
          window.location.href = href;
        }, OPEN_DELAY);
      });
    });

    // Close doors again when returning via the back button (bfcache)
    window.addEventListener("pageshow", function () {
      doors.forEach(function (door) {
        door.classList.remove("is-open");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initChoiceForms();
    initPlanner();
    initMatchmaker();
    initMeaningQuiz();
    initIsland();
    initInnerSky();
    initHouseScenes();
    initPageTransition();
    initTreeEasterEgg();
    initUiSfx();
    initFooterDoors();
  });
})();
