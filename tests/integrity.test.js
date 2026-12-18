// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { CODEX_DATA } from "../data/postulates.js";
test("260 postulates, Spanish only, theme, html, DOI, demo link and README image integrity", () => { assert.equal(CODEX_DATA.POSTULATES.length, 260); const idx = fs.readFileSync("index.html", "utf8"); assert.ok(idx.includes("data-theme") && !idx.includes("lang-switcher") && idx.includes('<html lang="es"') && idx.includes("MagoPredator")); const readme = fs.readFileSync("README.md", "utf8"); const cff = fs.readFileSync("CITATION.cff", "utf8"); assert.ok(readme.includes("10.5281/zenodo.24907767") && cff.includes("10.5281/zenodo.24907767")); const demoIdx = readme.indexOf("https://amurlaniakea.github.io/synchronic-order-core/"); const imgIdx = readme.indexOf("assets/image_1cdac3f8.jpg"); assert.ok(demoIdx > -1 && imgIdx > -1 && demoIdx < imgIdx && fs.existsSync("assets/image_1cdac3f8.jpg")); });

test("every onclick handler in index.html is defined", () => { const idx = fs.readFileSync("index.html", "utf8"); const names = new Set([...idx.matchAll(/onclick="(\w+)\(/g)].map((m) => m[1])); assert.ok(names.size > 0); for (const n of names) assert.ok(new RegExp("function\\s+" + n + "\\b").test(idx), "missing function: " + n); });
