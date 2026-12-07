// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import { CODEX_DATA } from "./data/postulates.js";
import { UI_STRINGS } from "./i18n.js";
const state = { lang: "es", theme: "dark", q: "" };
export function setLang(l) { state.lang = UI_STRINGS[l] ? l : "es"; document.documentElement.lang = state.lang; render(); }
export function toggleTheme() { state.theme = state.theme === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", state.theme); render(); }
export function setQuery(v) { state.q = (v || "").toLowerCase().trim(); render(); }
export function render() { const t = UI_STRINGS[state.lang]; document.getElementById("app-title").textContent = t.title; document.getElementById("theme-btn").textContent = state.theme === "dark" ? t.light : t.dark; const list = CODEX_DATA.POSTULATES.filter((p) => !state.q || p.text.toLowerCase().includes(state.q) || String(p.kin).includes(state.q) || p.code.includes(state.q)); document.getElementById("counter").textContent = `${list.length} ${t.count}`; document.getElementById("grid").innerHTML = list.map((p) => `<article class="card"><div class="card-meta"><span>Kin ${p.kin}</span><span>${p.code} · S.${p.section}</span></div><p>${p.text}</p></article>`).join(""); }
window.addEventListener("DOMContentLoaded", () => { document.getElementById("lang-select").addEventListener("change", (e) => setLang(e.target.value)); document.getElementById("theme-btn").addEventListener("click", toggleTheme); document.getElementById("q-input").addEventListener("input", (e) => setQuery(e.target.value)); render(); });
