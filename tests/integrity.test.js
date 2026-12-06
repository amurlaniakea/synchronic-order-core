// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { CODEX_DATA } from "../data/postulates.js";
import { UI_STRINGS } from "../i18n.js";
test("260 postulates, i18n, theme and html integrity", () => { assert.equal(CODEX_DATA.POSTULATES.length, 260); assert.ok(UI_STRINGS.es && UI_STRINGS.en && UI_STRINGS.fr); const idx = fs.readFileSync("index.html", "utf8"); assert.ok(idx.includes("data-theme") && idx.includes("lang-switcher") && idx.includes("MagoPredator")); });
