// SPDX-License-Identifier: AGPL-3.0-or-later
// Author: Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { CODEX_DATA } from "../data/postulates.js";
import { UI_STRINGS } from "../i18n.js";
test("260 postulates and trilingual keys exist", () => { assert.equal(CODEX_DATA.POSTULATES.length, 260); assert.ok(UI_STRINGS.es && UI_STRINGS.en && UI_STRINGS.fr); });
test("SPDX, authorship and theme toggle exist", () => { for (const f of ["app.js", "i18n.js", "data/postulates.js", "tests/integrity.test.js"]) { const c = fs.readFileSync(f, "utf8"); assert.ok(c.includes("SPDX-License-Identifier: AGPL-3.0-or-later")); assert.ok(c.includes("Pedro Sordo Martínez")); } assert.ok(fs.readFileSync("styles.css", "utf8").includes("data-theme")); });
