/* ==========================================================================
   RecDiary · book.js
   Motor del libro: portada, render de capítulos, navegación y giro de página
   con animación 3D (una hoja que gira sobre el lomo).
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});

  const ORNAMENT = `
    <svg viewBox="0 0 54 12" aria-hidden="true">
      <path d="M2 6 H16 M38 6 H52" stroke="currentColor" stroke-width="1"/>
      <path d="M27 1 L29.4 5 L33.6 6 L29.4 7 L27 11 L24.6 7 L20.4 6 L24.6 5 Z" fill="currentColor"/>
      <circle cx="19" cy="6" r="1.2" fill="currentColor"/>
      <circle cx="35" cy="6" r="1.2" fill="currentColor"/>
    </svg>`;

  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const dom = {};
  let entries = [];
  let index = 0;
  let state = "closed";
  let locked = false;
  let callbacks = {};
  let touchStart = null;

  /* ------------------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------------------ */

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function chapterLabel(position) {
    return "Capítulo " + RD.toRoman(position + 1);
  }

  function isSinglePage() {
    return mobileQuery.matches;
  }

  function currentEntry() {
    return entries[index];
  }

  /* ------------------------------------------------------------------------
     Plantillas de página
     ------------------------------------------------------------------------ */

  function artFigure(entry) {
    return `<figure class="page__art">${RD.getArt(entry.art)}</figure>`;
  }

  function paragraphsHTML(entry) {
    return entry.body.map(function (paragraph, position) {
      const lead = position === 0 ? ' class="story__lead"' : "";
      return `<p${lead} style="--pi:${position}">${escapeHTML(paragraph)}</p>`;
    }).join("");
  }

  function deleteButtonHTML(entry) {
    if (!entry.user) return "";
    return `<button class="page__delete" type="button" data-action="delete-entry" data-entry-id="${escapeHTML(entry.id)}">Borrar esta página</button>`;
  }

  function renderLeftHTML(entry, position) {
    const mood = RD.getMood(entry.mood);
    const weather = RD.getWeather(entry.weather);
    return `
      <div class="page__inner page__inner--left" style="--accent:${escapeHTML(entry.accent)}">
        <p class="page__chapter">${chapterLabel(position)}</p>
        ${artFigure(entry)}
        <blockquote class="page__quote">“${escapeHTML(entry.quote)}”</blockquote>
        <ul class="page__meta">
          <li><span class="meta__label">Fecha</span><span class="meta__value">${escapeHTML(RD.formatDate(entry.date))}</span></li>
          <li><span class="meta__label">Lugar</span><span class="meta__value">${escapeHTML(entry.place)}</span></li>
          <li><span class="meta__label">Ánimo</span><span class="meta__value">${escapeHTML(mood.label)} ${escapeHTML(mood.symbol)}</span></li>
          <li><span class="meta__label">Cielo</span><span class="meta__value">${escapeHTML(weather.label)} ${escapeHTML(weather.symbol)}</span></li>
        </ul>
        <p class="page__folio">${RD.toRoman(position + 1)}</p>
      </div>`;
  }

  function renderRightHTML(entry, position) {
    return `
      <div class="page__inner page__inner--right" style="--accent:${escapeHTML(entry.accent)}">
        <div class="page__kicker"><span>${chapterLabel(position)}</span><span>RecDiary</span></div>
        <h2 class="page__title">${escapeHTML(entry.title)}</h2>
        <p class="page__date">${escapeHTML(RD.formatDate(entry.date))} · ${escapeHTML(entry.place)}</p>
        <div class="page__ornament" aria-hidden="true">${ORNAMENT}</div>
        <div class="story">${paragraphsHTML(entry)}</div>
        <p class="story__end">Fin del capítulo</p>
        ${deleteButtonHTML(entry)}
        <p class="page__folio">${RD.toRoman(position + 1)}</p>
      </div>`;
  }

  function renderSingleHTML(entry, position) {
    const mood = RD.getMood(entry.mood);
    const weather = RD.getWeather(entry.weather);
    return `
      <div class="page__inner page__inner--single" style="--accent:${escapeHTML(entry.accent)}">
        <div class="page__kicker"><span>${chapterLabel(position)}</span><span>RecDiary</span></div>
        <h2 class="page__title">${escapeHTML(entry.title)}</h2>
        <p class="page__date">${escapeHTML(RD.formatDate(entry.date))}</p>
        <div class="page__ornament" aria-hidden="true">${ORNAMENT}</div>
        ${artFigure(entry)}
        <ul class="page__chips">
          <li>${escapeHTML(entry.place)}</li>
          <li>${escapeHTML(mood.label)} ${escapeHTML(mood.symbol)}</li>
          <li>${escapeHTML(weather.label)} ${escapeHTML(weather.symbol)}</li>
        </ul>
        <div class="story">${paragraphsHTML(entry)}</div>
        <p class="story__end">Fin del capítulo</p>
        ${deleteButtonHTML(entry)}
        <p class="page__folio">${RD.toRoman(position + 1)}</p>
      </div>`;
  }

  function markEntering(page) {
    const inner = page.querySelector(".page__inner");
    if (inner) inner.classList.add("is-entering");
  }

  function paint(position, animate) {
    const entry = entries[position];
    if (!entry) return;

    if (isSinglePage()) {
      dom.pageLeft.innerHTML = "";
      dom.pageRight.innerHTML = renderSingleHTML(entry, position);
    } else {
      dom.pageLeft.innerHTML = renderLeftHTML(entry, position);
      dom.pageRight.innerHTML = renderRightHTML(entry, position);
    }

    if (animate) {
      markEntering(dom.pageLeft);
      markEntering(dom.pageRight);
    }
  }

  /* ------------------------------------------------------------------------
     Navegación y puntos de capítulo
     ------------------------------------------------------------------------ */

  function buildDots() {
    dom.dots.innerHTML = "";
    entries.forEach(function (entry, position) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.dataset.index = String(position);
      dot.setAttribute("aria-label", "Ir al " + chapterLabel(position).toLowerCase() + ": " + entry.title);
      dot.addEventListener("click", function () {
        goTo(position);
      });
      dom.dots.appendChild(dot);
    });
  }

  function updateNav() {
    if (!dom.prev) return;
    dom.prev.disabled = index <= 0;
    dom.next.disabled = index >= entries.length - 1;
    if (dom.counter) dom.counter.textContent = (index + 1) + " / " + entries.length;

    Array.prototype.forEach.call(dom.dots.children, function (dot, position) {
      const active = position === index;
      dot.classList.toggle("is-active", active);
      if (active) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function emitChange() {
    updateNav();
    if (typeof callbacks.onChange === "function") callbacks.onChange(index, entries);
  }

  /* ------------------------------------------------------------------------
     Abrir el diario
     ------------------------------------------------------------------------ */

  function open() {
    if (state === "open" || locked) return;
    state = "open";
    locked = true;

    dom.book.dataset.state = "open";
    dom.pages.inert = false;
    dom.pages.removeAttribute("aria-hidden");
    dom.cover.inert = true;
    dom.cover.setAttribute("aria-hidden", "true");
    dom.cover.setAttribute("tabindex", "-1");
    dom.nav.hidden = false;

    paint(index, true);
    RD.Effects.playOpen();
    emitChange();
    dom.pageRight.focus({ preventScroll: true });

    window.setTimeout(function () {
      dom.book.classList.add("is-open-done");
      locked = false;
    }, 980);
  }

  /* ------------------------------------------------------------------------
     Giro de página
     ------------------------------------------------------------------------ */

  let finishFlip = null;

  function createSheet(direction) {
    const sheet = document.createElement("div");
    sheet.className = "flip-sheet" + (direction === "prev" ? " flip-sheet--prev" : "");
    sheet.setAttribute("aria-hidden", "true");

    const front = document.createElement("div");
    front.className = "flip-sheet__face flip-sheet__face--front";
    const back = document.createElement("div");
    back.className = "flip-sheet__face flip-sheet__face--back";

    sheet.appendChild(front);
    sheet.appendChild(back);
    return { sheet: sheet, front: front, back: back };
  }

  function clonePageForSheet(pageElement) {
    const clone = pageElement.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach(function (node) {
      node.removeAttribute("id");
    });
    clone.classList.remove("is-entering");
    const inner = clone.querySelector(".page__inner");
    if (inner) inner.classList.remove("is-entering");
    clone.setAttribute("aria-hidden", "true");
    return clone;
  }

  function buildSheetPage(side, html) {
    const page = document.createElement("div");
    page.className = "page page--" + side;
    page.innerHTML = html;
    return page;
  }

  function animateSheet(sheet, direction) {
    const targetAngle = direction === "next" ? -180 : 180;
    return sheet.animate(
      [
        { transform: "rotateY(0deg)" },
        { offset: 0.5, transform: "rotateY(" + (targetAngle * 0.5) + "deg)" },
        { transform: "rotateY(" + targetAngle + "deg)" }
      ],
      { duration: 820, easing: "cubic-bezier(.32,.04,.2,1)", fill: "forwards" }
    );
  }

  function flipSpread(from, to, direction) {
    const target = entries[to];
    const parts = createSheet(direction);

    if (direction === "next") {
      parts.front.appendChild(clonePageForSheet(dom.pageRight));
      parts.back.appendChild(buildSheetPage("left", renderLeftHTML(target, to)));
      // La página derecha de destino espera debajo de la hoja.
      dom.pageRight.innerHTML = renderRightHTML(target, to);
      markEntering(dom.pageRight);
    } else {
      parts.front.appendChild(clonePageForSheet(dom.pageLeft));
      parts.back.appendChild(buildSheetPage("right", renderRightHTML(target, to)));
      // La página izquierda de destino queda al descubierto según se levanta la hoja.
      dom.pageLeft.innerHTML = renderLeftHTML(target, to);
      markEntering(dom.pageLeft);
    }

    dom.book.appendChild(parts.sheet);
    RD.Effects.playFlip(direction);

    finishFlip = function () {
      if (direction === "next") {
        dom.pageLeft.innerHTML = renderLeftHTML(target, to);
        markEntering(dom.pageLeft);
      } else {
        dom.pageRight.innerHTML = renderRightHTML(target, to);
        markEntering(dom.pageRight);
      }
      parts.sheet.remove();
      completeFlip(to);
    };
  }

  function flipSingle(from, to, direction) {
    const target = entries[to];
    const parts = createSheet(direction);

    parts.front.appendChild(clonePageForSheet(dom.pageRight));
    parts.back.appendChild(buildSheetPage("right", renderSingleHTML(target, to)));

    // La página de destino espera debajo mientras la hoja gira.
    dom.pageRight.innerHTML = renderSingleHTML(target, to);
    markEntering(dom.pageRight);

    dom.book.appendChild(parts.sheet);
    RD.Effects.playFlip(direction);

    finishFlip = function () {
      parts.sheet.remove();
      completeFlip(to);
    };
  }

  function completeFlip(to) {
    finishFlip = null;
    index = to;
    locked = false;
    emitChange();
  }

  function jumpWithoutFlip(to) {
    index = to;
    paint(index, true);
    emitChange();
  }

  function goTo(target, forcedDirection) {
    if (state !== "open" || locked) return;
    if (!Number.isInteger(target) || target < 0 || target >= entries.length) return;
    if (target === index) return;

    const direction = forcedDirection || (target > index ? "next" : "prev");

    if (reduceMotionQuery.matches) {
      jumpWithoutFlip(target);
      return;
    }

    locked = true;
    if (isSinglePage()) {
      flipSingle(index, target, direction);
    } else {
      flipSpread(index, target, direction);
    }

    const animation = animateSheet(dom.book.querySelector(".flip-sheet"), direction);
    let settled = false;
    const settle = function () {
      if (settled) return;
      settled = true;
      if (typeof finishFlip === "function") finishFlip();
    };
    animation.finished.then(settle, settle);
    // Red de seguridad por si el navegador pausa las animaciones (pestaña oculta).
    window.setTimeout(settle, 1400);
  }

  function next() {
    goTo(index + 1, "next");
  }

  function prev() {
    goTo(index - 1, "prev");
  }

  /* ------------------------------------------------------------------------
     Sincronización con la aplicación
     ------------------------------------------------------------------------ */

  function syncEntries(list, targetIndex, options) {
    entries = Array.isArray(list) ? list : RD.Store.getEntries();
    const fallback = entries.length - 1;
    const desired = typeof targetIndex === "number" ? targetIndex : index;
    index = Math.max(0, Math.min(desired, fallback));
    buildDots();
    const repaint = !options || options.repaint !== false;
    if (repaint || state !== "open") paint(index, false);
    updateNav();
    emitChange();
  }

  function handleLayoutChange() {
    if (locked) return;
    if (state === "open") paint(index, false);
  }

  function bindEvents() {
    dom.cover.addEventListener("click", open);
    dom.cover.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });

    dom.prev.addEventListener("click", prev);
    dom.next.addEventListener("click", next);

    dom.book.addEventListener("touchstart", function (event) {
      if (state !== "open" || locked || event.touches.length !== 1) {
        touchStart = null;
        return;
      }
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });

    dom.book.addEventListener("touchend", function (event) {
      if (!touchStart || event.changedTouches.length === 0) return;
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (dx < 0) next(); else prev();
    }, { passive: true });

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener("change", handleLayoutChange);
    } else if (mobileQuery.addListener) {
      mobileQuery.addListener(handleLayoutChange);
    }
  }

  function init(options) {
    callbacks = options || {};

    dom.book = document.getElementById("book");
    dom.pages = document.getElementById("book-pages");
    dom.pageLeft = document.getElementById("page-left");
    dom.pageRight = document.getElementById("page-right");
    dom.cover = document.getElementById("cover");
    dom.nav = document.getElementById("book-nav");
    dom.prev = document.getElementById("btn-prev");
    dom.next = document.getElementById("btn-next");
    dom.dots = document.getElementById("dots");
    dom.counter = document.getElementById("page-counter");

    if (!dom.book || !dom.pages || !dom.pageLeft || !dom.pageRight || !dom.cover) return;

    dom.pages.inert = true;
    dom.pages.setAttribute("aria-hidden", "true");

    entries = RD.Store.getEntries();
    index = 0;
    state = "closed";

    bindEvents();
    buildDots();
    paint(index, false);
    updateNav();
  }

  RD.Book = {
    init: init,
    syncEntries: syncEntries,
    open: open,
    goTo: goTo,
    next: next,
    prev: prev,
    getIndex: function () {
      return index;
    },
    getTotal: function () {
      return entries.length;
    },
    isOpen: function () {
      return state === "open";
    }
  };
})();
