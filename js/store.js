/* ==========================================================================
   RecDiary · store.js
   Persistencia local: páginas escritas por el lector, tema y sonido.
   ========================================================================== */

(function () {
  "use strict";

  const RD = (window.RecDiary = window.RecDiary || {});
  const STORAGE_KEY = "recdiary.v1";
  const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  const state = {
    userEntries: [],
    theme: "day",
    sound: true
  };

  function isText(value, max) {
    return typeof value === "string" && value.trim().length > 0 && value.length <= max;
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    if (!isText(raw.id, 80) || !isText(raw.title, 90) || !isText(raw.quote, 220)) return null;
    if (!ISO_DATE.test(raw.date || "")) return null;
    if (!Array.isArray(raw.body) || raw.body.length === 0) return null;

    const body = raw.body.filter(function (paragraph) {
      return typeof paragraph === "string" && paragraph.trim().length > 0;
    }).map(function (paragraph) {
      return paragraph.trim().slice(0, 1200);
    });
    if (body.length === 0) return null;

    const art = RD.ART_LABELS && RD.ART_LABELS[raw.art] ? raw.art : "tinta";
    const mood = RD.MOODS && RD.MOODS[raw.mood] ? raw.mood : "asombro";
    const weather = RD.WEATHERS && RD.WEATHERS[raw.weather] ? raw.weather : "noche";

    return {
      id: raw.id,
      user: true,
      title: raw.title.trim().slice(0, 90),
      date: raw.date,
      place: typeof raw.place === "string" && raw.place.trim() ? raw.place.trim().slice(0, 60) : "Un rincón del mundo",
      mood: mood,
      weather: weather,
      art: art,
      accent: typeof raw.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.accent) ? raw.accent : "#2f6f68",
      quote: raw.quote.trim().slice(0, 220),
      body: body
    };
  }

  function load() {
    let raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.warn("RecDiary: localStorage no está disponible; el diario funcionará sin guardar cambios.", error);
      return;
    }
    if (!raw) return;

    try {
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;
      if (Array.isArray(saved.userEntries)) {
        state.userEntries = saved.userEntries.map(normalizeEntry).filter(Boolean).slice(0, 60);
      }
      if (saved.theme === "day" || saved.theme === "night") state.theme = saved.theme;
      if (typeof saved.sound === "boolean") state.sound = saved.sound;
    } catch (error) {
      console.warn("RecDiary: los datos guardados estaban dañados y se ignoraron.", error);
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.warn("RecDiary: no se pudo guardar en localStorage.", error);
      return false;
    }
  }

  function getEntries() {
    const builtIn = RD.entries || [];
    return builtIn.concat(state.userEntries);
  }

  function addEntry(entry) {
    const normalized = normalizeEntry(entry);
    if (!normalized) return { ok: false, saved: false };
    state.userEntries.push(normalized);
    const saved = persist();
    return { ok: true, saved: saved, entry: normalized };
  }

  function removeEntry(id) {
    const before = state.userEntries.length;
    state.userEntries = state.userEntries.filter(function (entry) {
      return entry.id !== id;
    });
    if (state.userEntries.length === before) return { ok: false, saved: true };
    return { ok: true, saved: persist() };
  }

  function getTheme() {
    return state.theme;
  }

  function setTheme(theme) {
    if (theme !== "day" && theme !== "night") return;
    state.theme = theme;
    persist();
  }

  function isSoundEnabled() {
    return state.sound;
  }

  function setSoundEnabled(enabled) {
    state.sound = Boolean(enabled);
    persist();
  }

  RD.Store = {
    load: load,
    getEntries: getEntries,
    addEntry: addEntry,
    removeEntry: removeEntry,
    getTheme: getTheme,
    setTheme: setTheme,
    isSoundEnabled: isSoundEnabled,
    setSoundEnabled: setSoundEnabled
  };
})();
