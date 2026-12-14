/* ==========================================================================
   LEVEL UP YOUR SELF — shared JavaScript
   Loaded on every page with <script src="assets/js/main.js" defer>.
   Each feature below only runs if its HTML is present on the page.

   1. Mobile navigation menu
   2. Choice / response scaffold (Spiritual Self page)
   3. Personal development planner (Level Up page)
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

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initChoiceForms();
    initPlanner();
  });
})();
