import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";

const ROOT = path.resolve(import.meta.dirname, "..");

describe("KTILP Accessibility & CI Safeguards", () => {
  it("defines :focus-visible outlines and prefers-reduced-motion in globals.css", () => {
    const css = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
    assert.match(css, /:focus-visible\s*\{[\s\S]*?outline:\s*2px\s+solid/i);
    assert.match(css, /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)/i);
  });

  it("includes a visible skip-to-content link targeting #main-content and a matching <main> landmark", async () => {
    const layout = fs.readFileSync(path.join(ROOT, "src/app/layout.tsx"), "utf8");
    const page = fs.readFileSync(path.join(ROOT, "src/app/page.tsx"), "utf8");
    assert.match(layout, /href="#main-content"/);
    assert.match(page, /<main[^>]*\bid="main-content"/);

    // Ensure Tailwind v4 compiles a valid background-color (e.g. var(--color-brand-blue) or hex) for the skip link
    const rawCss = fs.readFileSync(path.join(ROOT, "src/app/globals.css"), "utf8");
    const compiled = await postcss([tailwindcss()]).process(rawCss, {
      from: path.join(ROOT, "src/app/globals.css"),
    });
    assert.doesNotMatch(layout, /focus:bg-\[--/);
    assert.match(
      compiled.css,
      /\.focus\\:bg-brand-blue[\s\S]*?background-color:\s*(var\(--color-brand-blue\)|#[0-9a-f]{3,8})/i,
    );
    assert.match(compiled.css, /main\[tabindex="-1"\]:focus-visible[\s\S]*?outline-offset:\s*-2px/i);
  });

  it("respects prefers-reduced-motion and cleans up RAF in SmoothScroll", () => {
    const smooth = fs.readFileSync(path.join(ROOT, "src/components/SmoothScroll.tsx"), "utf8");
    assert.match(smooth, /prefers-reduced-motion:\s*reduce/);
    assert.match(smooth, /MotionConfig[^>]*reducedMotion="user"/);
    assert.match(smooth, /cancelAnimationFrame\(/);
  });

  it("runs CI workflow on chore/* branch pushes", () => {
    const ci = fs.readFileSync(path.join(ROOT, ".github/workflows/ci.yml"), "utf8");
    assert.match(ci, /push:\s*\r?\n\s*branches:\s*\[[^\]]*"chore\/\*"[^\]]*\]/);
  });
});
