# KTILP — Learn Apply Grow

Interactive Next.js 16 platform showcasing KTILP's Udemy courses across English fluency, communication, business storytelling, productivity, mindfulness, emotional intelligence, and application security.

---

## Tech Stack

- **Framework:** Next.js 16.2.4 (App Router), React 19.2.4, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis smooth scroll, Lucide icons
- **3D Hero Visualization:** Three.js, `@react-three/fiber`, `@react-three/drei`

---

## Project Structure

```text
KTILP/
├── .github/workflows/ci.yml   # CI pipeline (typecheck, lint, test, build)
├── src/
│   ├── app/                   # App Router layout, global styles, and landing page
│   ├── components/            # Navbar, Hero, Benefits, Courses, Testimonials, FAQ, Footer
│   │   └── canvas/            # Three.js / R3F HeroScene orb and floating course tags
│   └── lib/catalog.mjs        # Course & FAQ catalog data and validation helpers
└── tests/
    └── catalog.test.mjs       # Node.js unit tests (3 tests)
```

---

## Local Development & Verification

```bash
# Install dependencies
npm ci

# Start local dev server
npm run dev

# Run verification checks
npx tsc --noEmit
npm run lint
npm test
npm run build
```
