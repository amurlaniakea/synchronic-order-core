// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { CODEX_DATA } from "../data/postulates.js";
import { UI_STRINGS } from "../i18n.js";
test("260 postulates, i18n, theme, html, DOI and README image integrity", () => { assert.equal(CODEX_DATA.POSTULATES.length, 260); assert.ok(UI_STRINGS.es && UI_STRINGS.en && UI_STRINGS.fr); const idx = fs.readFileSync("index.html", "utf8"); assert.ok(idx.includes("data-theme") && idx.includes("lang-switcher") && idx.includes("MagoPredator")); const readme = fs.readFileSync("README.md", "utf8"); const cff = fs.readFileSync("CITATION.cff", "utf8"); assert.ok(readme.includes("10.5281/zenodo.24907768") && cff.includes("10.5281/zenodo.24907768")); assert.ok(readme.includes("assets/image_1cdac3f8.jpg") && fs.existsSync("assets/image_1cdac3f8.jpg")); });
