import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("KTILP Accessibility & CI Safeguards", () => {
  it("defines :focus-visible outlines and prefers-reduced-motion in globals.css", () => {
    const css = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
    assert.match(css, /:focus-visible\s*\{[\s\S]*?outline:\s*2px\s+solid/i);
    assert.match(css, /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)/i);
  });

  it("includes a skip-to-content link targeting #main-content and a matching <main> landmark", () => {
    const layout = fs.readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8");
    const page = fs.readFileSync(path.join(ROOT, "src/app/page.tsx"), "utf8");
    assert.match(layout, /href="#main-content"/);
    assert.match(page, /<main[^>]*\bid="main-content"/);
  });

  it("runs CI workflow on chore/* branch pushes", () => {
    const ci = fs.readFileSync(path.join(ROOT, ".github/workflows/ci.yml"), "utf8");
    assert.match(ci, /push:\s*\r?\n\s*branches:\s*\[[^\]]*"chore\/\*"[^\]]*\]/);
  });
});
