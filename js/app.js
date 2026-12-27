/* ==========================================================================
   RecDiary · app.js
   Punto de entrada: tema, sonido, índice, diálogo de escritura, atajos de
   teclado y avisos. Conecta el almacén, el libro y los efectos.
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});

  const MOOD_ACCENTS = {
    asombro: "#b5523b",
    alegria: "#c06a2e",
    nostalgia: "#3f6f8a",
    calma: "#2f6f68",
    misterio: "#7a4a8a",
    valentia: "#9a4038"
  };

  let tocOpen = false;
  let toastTimer = null;
  let pendingGoto = null;
  let pendingGotoTimer = null;
  const deleteConfirmation = { id: null, timer: null };

  const elements = {};

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  /* ------------------------------------------------------------------------
     Avisos
     ------------------------------------------------------------------------ */

  function showToast(message) {
    if (!elements.toast) return;
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      elements.toast.classList.remove("is-visible");
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     Tema y sonido
     ------------------------------------------------------------------------ */

  function applyTheme(theme) {
    const isNight = theme === "night";
    document.documentElement.dataset.theme = isNight ? "night" : "day";
    if (elements.themeBtn) {
      elements.themeBtn.setAttribute("aria-label", isNight ? "Cambiar a modo día" : "Cambiar a modo noche");
      elements.themeBtn.setAttribute("title", isNight ? "Cambiar a modo día" : "Cambiar a modo noche");
    }
    if (elements.themeColor) {
      elements.themeColor.setAttribute("content", isNight ? "#141b3d" : "#6b2f3a");
    }
  }

  function toggleTheme() {
    const nextTheme = RD.Store.getTheme() === "night" ? "day" : "night";
    RD.Store.setTheme(nextTheme);
    applyTheme(nextTheme);
    showToast(nextTheme === "night"
      ? "Buenas noches. Las estrellas ya están encendidas."
      : "Buenos días. El sol vuelve a la ventana.");
  }

  function applySound(enabled) {
    if (!elements.soundBtn) return;
    elements.soundBtn.classList.toggle("is-muted", !enabled);
    elements.soundBtn.setAttribute("aria-label", enabled ? "Silenciar sonido" : "Activar sonido");
    elements.soundBtn.setAttribute("title", enabled ? "Sonido de páginas activado" : "Sonido de páginas silenciado");
    elements.soundBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
  }

  function toggleSound() {
    const enabled = !RD.Store.isSoundEnabled();
    RD.Store.setSoundEnabled(enabled);
    applySound(enabled);
    if (enabled) RD.Effects.playChime();
    showToast(enabled ? "Sonido activado." : "Sonido silenciado.");
  }

  /* ------------------------------------------------------------------------
     Índice
     ------------------------------------------------------------------------ */

  function buildTOC() {
    if (!elements.tocList) return;
    const entries = RD.Store.getEntries();
    elements.tocList.innerHTML = entries.map(function (entry, position) {
      const mood = RD.getMood(entry.mood);
      const tag = entry.user ? '<span class="toc__tag">Tu página</span>' : "";
      return `
        <li class="toc__item" data-index="${position}">
          <button type="button" data-goto="${position}">
            <span class="toc__num">${RD.toRoman(position + 1)}</span>
            <span class="toc__info">
              <span class="toc__name">${escapeHTML(entry.title)}</span>
              <span class="toc__meta">${escapeHTML(RD.formatDate(entry.date))} · ${escapeHTML(entry.place)}${tag}</span>
            </span>
            <span class="toc__mood" aria-hidden="true">${escapeHTML(mood.symbol)}</span>
          </button>
        </li>`;
    }).join("");
    updateTOCCurrent();
  }

  function updateTOCCurrent() {
    if (!elements.tocList) return;
    const current = RD.Book.getIndex();
    Array.prototype.forEach.call(elements.tocList.children, function (item, position) {
      const active = position === current;
      item.classList.toggle("is-current", active);
      const button = item.querySelector("button");
      if (button) {
        if (active) {
          button.setAttribute("aria-current", "true");
        } else {
          button.removeAttribute("aria-current");
        }
      }
    });
  }

  function setTOCOpen(open) {
    if (open === tocOpen) return;
    tocOpen = open;
    const { tocPanel, scrim, btnToc, btnTocClose, tocList } = elements;
    if (!tocPanel) return;

    if (open) {
      scrim.hidden = false;
      window.requestAnimationFrame(function () {
        scrim.classList.add("is-visible");
      });
      tocPanel.classList.add("is-open");
      tocPanel.setAttribute("aria-hidden", "false");
      btnToc.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");

      const target = tocList.querySelector(".toc__item.is-current button") || tocList.querySelector("button") || btnTocClose;
      window.setTimeout(function () {
        if (tocOpen && target && target.isConnected) target.focus();
      }, 120);
    } else {
      btnToc.focus({ preventScroll: true });
      scrim.classList.remove("is-visible");
      tocPanel.classList.remove("is-open");
      tocPanel.setAttribute("aria-hidden", "true");
      btnToc.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
      window.setTimeout(function () {
        if (!tocOpen) scrim.hidden = true;
      }, 380);
    }
  }

  function goToFromTOC(position) {
    setTOCOpen(false);
    if (RD.Book.isOpen()) {
      RD.Book.goTo(position);
      return;
    }
    pendingGoto = position;
    RD.Book.open();
    window.clearTimeout(pendingGotoTimer);
    pendingGotoTimer = window.setTimeout(function () {
      const target = pendingGoto;
      pendingGoto = null;
      if (target == null) return;
      if (target !== RD.Book.getIndex()) RD.Book.goTo(target);
    }, 1050);
  }

  function trapFocus(container, event) {
    if (event.key !== "Tab") return;
    const focusables = Array.prototype.filter.call(
      container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (node) {
        return !node.disabled && node.offsetParent !== null;
      }
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Escribir una página nueva
     ------------------------------------------------------------------------ */

  function chooseArt(mood, weather) {
    if (weather === "viento") return "viento";
    if (weather === "lluvia") return "farolillos";
    if (weather === "noche") return "estrellas";
    if (weather === "niebla" || mood === "misterio") return "biblioteca";
    if (weather === "sol" && mood === "asombro") return "bosque";
    return "tinta";
  }

  function makeQuote(firstParagraph) {
    const clean = firstParagraph.replace(/\s+/g, " ").trim();
    const match = clean.match(/^[^.!?…]+[.!?…]?/);
    let sentence = (match ? match[0] : clean).trim();
    if (sentence.length > 118) {
      sentence = sentence.slice(0, 115);
      const lastSpace = sentence.lastIndexOf(" ");
      if (lastSpace > 60) sentence = sentence.slice(0, lastSpace);
      sentence += "…";
    }
    if (!/[.!?…"'»]$/.test(sentence)) sentence += ".";
    return sentence;
  }

  function showFormError(message, fieldName) {
    if (!elements.writerError) return;
    elements.writerError.textContent = message;
    elements.writerError.hidden = false;
    if (fieldName && elements.writerForm && elements.writerForm.elements[fieldName]) {
      elements.writerForm.elements[fieldName].focus();
    }
  }

  function hideFormError() {
    if (elements.writerError) elements.writerError.hidden = true;
  }

  function openWriter() {
    if (!elements.writer) return;
    if (tocOpen) setTOCOpen(false);
    hideFormError();
    if (elements.writerForm && !elements.writerForm.elements.date.value) {
      elements.writerForm.elements.date.value = todayISO();
    }
    if (typeof elements.writer.showModal === "function") {
      if (!elements.writer.open) elements.writer.showModal();
    } else {
      elements.writer.setAttribute("open", "");
    }
    document.body.classList.add("no-scroll");
    window.setTimeout(function () {
      if (elements.writer.open && elements.writerForm) elements.writerForm.elements.title.focus();
    }, 70);
  }

  function closeWriter() {
    if (!elements.writer) return;
    if (typeof elements.writer.close === "function" && elements.writer.open) {
      elements.writer.close();
    } else {
      elements.writer.removeAttribute("open");
      document.body.classList.remove("no-scroll");
    }
  }

  function handleWriterSubmit(event) {
    event.preventDefault();
    const form = elements.writerForm;
    if (!form) return;

    const data = new FormData(form);
    const title = String(data.get("title") || "").trim();
    const date = String(data.get("date") || "").trim();
    const place = String(data.get("place") || "").trim();
    const mood = String(data.get("mood") || "asombro");
    const weather = String(data.get("weather") || "noche");
    const rawBody = String(data.get("body") || "").trim();
    const paragraphs = rawBody.split(/\n+/).map(function (line) {
      return line.trim();
    }).filter(Boolean);

    if (title.length < 2) {
      showFormError("Ponle un título a tu historia (al menos 2 letras).", "title");
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date + "T12:00:00").getTime())) {
      showFormError("Elige una fecha válida para tu página.", "date");
      return;
    }
    if (rawBody.length < 18 || paragraphs.length === 0) {
      showFormError("Escribe un poco más: tu historia necesita al menos una frase larga (18 caracteres).", "body");
      return;
    }

    const entry = {
      id: "user-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
      title: title.slice(0, 70),
      date: date,
      place: place ? place.slice(0, 48) : "Un rincón del mundo",
      mood: RD.MOODS[mood] ? mood : "asombro",
      weather: RD.WEATHERS[weather] ? weather : "noche",
      art: chooseArt(mood, weather),
      accent: MOOD_ACCENTS[mood] || "#2f6f68",
      quote: makeQuote(paragraphs[0]),
      body: paragraphs.map(function (paragraph) {
        return paragraph.slice(0, 1200);
      })
    };

    const result = RD.Store.addEntry(entry);
    if (!result.ok) {
      showFormError("No se pudo añadir la página. Revisa los campos e inténtalo de nuevo.");
      return;
    }

    const entries = RD.Store.getEntries();
    const lastIndex = entries.length - 1;

    form.reset();
    hideFormError();
    closeWriter();
    buildTOC();

    if (!RD.Book.isOpen()) {
      RD.Book.syncEntries(entries, lastIndex, { repaint: true });
      RD.Book.open();
    } else {
      RD.Book.syncEntries(entries, RD.Book.getIndex(), { repaint: false });
      RD.Book.goTo(lastIndex);
    }

    RD.Effects.playChime();
    showToast(result.saved
      ? "Tu página ya forma parte del diario."
      : "Página añadida, aunque este navegador no permite guardarla.");
  }

  /* ------------------------------------------------------------------------
     Borrar una página escrita por el lector
     ------------------------------------------------------------------------ */

  function resetDeleteButton(button) {
    if (button && button.isConnected) {
      button.textContent = "Borrar esta página";
      button.classList.remove("is-confirming");
    }
  }

  function handleBookClick(event) {
    const button = event.target.closest('[data-action="delete-entry"]');
    if (!button) return;
    const id = button.dataset.entryId;
    if (!id) return;

    if (deleteConfirmation.id === id) {
      window.clearTimeout(deleteConfirmation.timer);
      deleteConfirmation.id = null;
      deleteConfirmation.timer = null;

      const current = RD.Book.getIndex();
      const result = RD.Store.removeEntry(id);
      if (!result.ok) return;
      const entries = RD.Store.getEntries();
      const newIndex = Math.min(current, entries.length - 1);
      RD.Book.syncEntries(entries, newIndex, { repaint: true });
      buildTOC();
      showToast("Página borrada del diario.");
      return;
    }

    window.clearTimeout(deleteConfirmation.timer);
    deleteConfirmation.id = id;
    button.textContent = "¿Seguro? Pulsa otra vez";
    button.classList.add("is-confirming");
    deleteConfirmation.timer = window.setTimeout(function () {
      deleteConfirmation.id = null;
      deleteConfirmation.timer = null;
      resetDeleteButton(button);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Teclado
     ------------------------------------------------------------------------ */

  function handleKeydown(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;

    const target = event.target;
    const tagName = target && target.tagName ? target.tagName.toLowerCase() : "";
    const typing = tagName === "input" || tagName === "textarea" || tagName === "select" || (target && target.isContentEditable);

    if (event.key === "Escape") {
      if (tocOpen) {
        event.preventDefault();
        setTOCOpen(false);
      }
      return;
    }

    if (typing || tocOpen || (elements.writer && elements.writer.open)) return;
    if (!RD.Book.isOpen()) return;

    const total = RD.Book.getTotal();
    if (event.key === "ArrowRight") {
      event.preventDefault();
      RD.Book.next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      RD.Book.prev();
    } else if (event.key === "Home") {
      event.preventDefault();
      RD.Book.goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      RD.Book.goTo(total - 1);
    }
  }

  /* ------------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------------ */

  function cacheElements() {
    elements.themeBtn = document.getElementById("btn-theme");
    elements.soundBtn = document.getElementById("btn-sound");
    elements.themeColor = document.querySelector('meta[name="theme-color"]');
    elements.toast = document.getElementById("toast");
    elements.tocPanel = document.getElementById("toc-panel");
    elements.tocList = document.getElementById("toc-list");
    elements.scrim = document.getElementById("scrim");
    elements.btnToc = document.getElementById("btn-toc");
    elements.btnTocClose = document.getElementById("btn-toc-close");
    elements.btnWrite = document.getElementById("btn-write");
    elements.btnWriteToc = document.getElementById("btn-write-toc");
    elements.writer = document.getElementById("writer");
    elements.writerForm = document.getElementById("writer-form");
    elements.writerError = document.getElementById("writer-error");
    elements.btnWriterClose = document.getElementById("btn-writer-close");
    elements.btnWriterCancel = document.getElementById("btn-writer-cancel");
    elements.bookEl = document.getElementById("book");
  }

  function bindUI() {
    elements.themeBtn.addEventListener("click", toggleTheme);
    elements.soundBtn.addEventListener("click", toggleSound);

    elements.btnToc.addEventListener("click", function () {
      setTOCOpen(!tocOpen);
    });
    elements.btnTocClose.addEventListener("click", function () {
      setTOCOpen(false);
    });
    elements.scrim.addEventListener("click", function () {
      setTOCOpen(false);
    });
    elements.tocPanel.addEventListener("keydown", function (event) {
      trapFocus(elements.tocPanel, event);
    });
    elements.tocList.addEventListener("click", function (event) {
      const button = event.target.closest("[data-goto]");
      if (!button) return;
      goToFromTOC(Number(button.dataset.goto));
    });

    elements.btnWrite.addEventListener("click", openWriter);
    elements.btnWriteToc.addEventListener("click", function () {
      setTOCOpen(false);
      window.setTimeout(openWriter, 180);
    });
    elements.btnWriterClose.addEventListener("click", closeWriter);
    elements.btnWriterCancel.addEventListener("click", closeWriter);
    elements.writerForm.addEventListener("submit", handleWriterSubmit);
    elements.writerForm.addEventListener("input", hideFormError);
    elements.writer.addEventListener("close", function () {
      document.body.classList.remove("no-scroll");
    });
    elements.writer.addEventListener("click", function (event) {
      if (event.target === elements.writer) closeWriter();
    });

    elements.bookEl.addEventListener("click", handleBookClick);
    document.addEventListener("keydown", handleKeydown);
  }

  function start() {
    cacheElements();
    RD.Store.load();

    applyTheme(RD.Store.getTheme());
    applySound(RD.Store.isSoundEnabled());
    RD.Effects.initScene();

    RD.Book.init({
      onChange: function () {
        updateTOCCurrent();
      }
    });

    buildTOC();
    bindUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
