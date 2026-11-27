/* ============================================================
   Portafolio — interacciones mínimas y progresivas
   Tema, filtro de casos, modales y copia de email.
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------- Tema ----------------------------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = themeToggle && themeToggle.querySelector(".theme-toggle__icon");
  var themeLabel = themeToggle && themeToggle.querySelector(".theme-toggle__label");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var THEME_KEY = "portfolio-theme";

  function applyTheme(theme) {
    var isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Activar modo claro" : "Activar modo oscuro");
    }
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    if (themeLabel) themeLabel.textContent = isDark ? "Claro" : "Oscuro";
    if (themeColor) themeColor.setAttribute("content", isDark ? "#0B1120" : "#F8FAFC");
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (e) { /* almacenamiento no disponible */ }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* -------------------------- Filtro de casos --------------------- */
  var filterButtons = document.querySelectorAll("[data-filter]");
  var projectCards = document.querySelectorAll(".project-card");
  var filterStatus = document.getElementById("filter-status");

  function applyFilter(filter) {
    var visible = 0;
    projectCards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var match = filter === "all" || tags.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) visible += 1;
    });

    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === filter));
    });

    if (filterStatus) {
      filterStatus.textContent = "Mostrando " + visible + (visible === 1 ? " caso" : " casos");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"));
    });
  });

  /* ------------------------------ Modales ------------------------- */
  var lastFocused = null;

  function openModal(id) {
    var dialog = document.getElementById(id);
    if (!dialog) return;
    lastFocused = document.activeElement;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeModal(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  document.querySelectorAll("[data-modal-open]").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.getAttribute("data-modal-open"));
    });
  });

  document.querySelectorAll(".case-dialog").forEach(function (dialog) {
    dialog.querySelectorAll("[data-modal-close]").forEach(function (button) {
      button.addEventListener("click", function () {
        closeModal(dialog);
      });
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeModal(dialog);
    });

    dialog.addEventListener("close", function () {
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    });
  });

  /* -------------------------- Copiar email ------------------------ */
  var copyButton = document.getElementById("copy-email");
  var copyStatus = document.getElementById("copy-status");
  var statusTimer;

  function setCopyStatus(message, isError) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    copyStatus.style.color = isError ? "var(--muted)" : "var(--positive-text)";
    clearTimeout(statusTimer);
    statusTimer = setTimeout(function () {
      copyStatus.textContent = "";
    }, 3500);
  }

  function legacyCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (e) { /* navegador sin soporte */ }
    document.body.removeChild(textarea);
    return copied;
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-email") || "";
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          setCopyStatus("✓ Email copiado al portapapeles");
        }).catch(function () {
          setCopyStatus(legacyCopy(email) ? "✓ Email copiado al portapapeles" : "No se pudo copiar: " + email, true);
        });
        return;
      }
      setCopyStatus(legacyCopy(email) ? "✓ Email copiado al portapapeles" : "No se pudo copiar: " + email, true);
    });
  }

  /* ------------------------------- Año ---------------------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
