const fs = require("fs");
const path = require("path");
const { compile } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");

async function buildCSS() {
  const rootDir = path.resolve(__dirname, "..");
  const baseInputCss = `@import "tailwindcss";`;

  const compiler = await compile(baseInputCss, {
    from: path.join(rootDir, "app/globals.css"),
    base: rootDir,
    onDependency: () => {},
  });

  const scanner = new Scanner({
    sources: [
      { base: rootDir, pattern: "app/**/*.{ts,tsx,js,jsx}", negated: false },
      { base: rootDir, pattern: "components/**/*.{ts,tsx,js,jsx}", negated: false },
      { base: rootDir, pattern: "data/**/*.{ts,tsx,js,jsx}", negated: false },
      { base: rootDir, pattern: "public/**/*.{html,svg}", negated: false },
    ],
  });

  const candidates = Array.from(scanner.scan());
  const compiledTailwind = compiler.build(candidates);

  const customStyles = `
/* ==========================================================================
   VUQENTRA Brand Identity & Global Theme System
   Terracotta & Warm Sand Editorial Palette (Inspired by Velora Design System)
   ========================================================================== */

:root {
  /* Centralized Core Theme Variables */
  --background: #FBF8F3;
  --surface: #F5EFE6;
  --paper: #F8F4EC;
  --primary: #C85A32;
  --primary-dark: #B34A24;
  --secondary: #B34A24;
  --foreground: #1A1715;
  --muted: #5C544D;
  --accent: #D5A98C;
  --white: #FFFFFF;

  /* Homepage Design Tokens */
  --hp-ivory: #FBF8F3;
  --hp-sand: #F5EFE6;
  --hp-paper: #F8F4EC;
  --hp-white: #FFFFFF;
  --hp-espresso: #1A1715;
  --hp-muted: #5C544D;
  --hp-terracotta: #C85A32;
  --hp-terracotta-dark: #B34A24;
  --hp-border: rgba(26, 23, 21, 0.11);
  --hp-border-strong: rgba(26, 23, 21, 0.22);
  --hp-border-on-dark: rgba(251, 248, 243, 0.14);
  --hp-ink-on-dark: #FBF8F3;
  --hp-ink-on-dark-body: rgba(251, 248, 243, 0.78);
  --hp-ink-on-dark-muted: rgba(251, 248, 243, 0.60);

  /* Brand Named Variables */
  --color-warm-sand: #F5EFE6;
  --color-soft-beige: #EBE3D7;
  --color-terracotta: #C85A32;
  --color-deep-clay: #B34A24;
  --color-espresso: #1A1715;
  --color-warm-grey: #5C544D;
  --color-muted-peach: #D5A98C;
  --color-secondary: #B34A24;

  /* Backward Compatibility Aliases */
  --color-warm-ivory: #FBF8F3;
  --color-sage-green: #D5A98C;
  --color-forest-green: #C85A32;
  --color-forest-light: #C85A32;
  --color-forest-dark: #B34A24;
  --color-charcoal: #1A1715;
  --color-charcoal-muted: #5C544D;
  --color-white: #FFFFFF;

  /* Typography Stacks */
  --font-playfair: var(--font-playfair-display), 'Playfair Display', Georgia, Cambria, 'Times New Roman', serif;
  --font-inter: var(--font-inter-sans), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
  --font-mono: var(--font-inter);

  /* Elevation & Borders */
  --border-subtle: rgba(34, 30, 27, 0.08);
  --border-medium: rgba(34, 30, 27, 0.16);
  --border-accent: rgba(196, 104, 73, 0.28);
  --shadow-subtle: 0 4px 20px -2px rgba(34, 30, 27, 0.04);
  --shadow-elevated: 0 20px 40px -15px rgba(34, 30, 27, 0.08);
  --shadow-deep: 0 25px 50px -12px rgba(34, 30, 27, 0.12);
}

/* Explicit Baseline & Reset */
html {
  scroll-behavior: smooth;
  background-color: var(--hp-ivory);
  color: var(--hp-espresso);
  font-family: var(--font-inter);
}

body {
  background-color: var(--hp-ivory);
  color: var(--hp-espresso);
  font-family: var(--font-inter);
  overflow-x: hidden;
  min-height: 100vh;
}

/* Unified Site Typography (Playfair Display + Inter only) */
.font-serif {
  font-family: var(--font-playfair);
}

.font-sans {
  font-family: var(--font-inter);
}

.font-mono {
  font-family: var(--font-inter);
  font-variant-numeric: tabular-nums;
}

/* Background Color Utilities */
.bg-background { background-color: #F5F0E8; }
.bg-surface { background-color: #EBE3D7; }
.bg-warm-sand { background-color: #F5F0E8; }
.bg-soft-beige { background-color: #EBE3D7; }
.bg-terracotta { background-color: #C46849; }
.bg-deep-clay { background-color: #873F30; }
.bg-espresso { background-color: #221E1B; }
.bg-warm-grey { background-color: #736B63; }
.bg-muted-peach { background-color: #D5A98C; }
.bg-secondary { background-color: #B34A24; }

/* Backward Compatibility Backgrounds */
.bg-warm-ivory { background-color: #F5F0E8; }
.bg-sage-green { background-color: #D5A98C; }
.bg-forest-green { background-color: #C46849; }
.bg-charcoal { background-color: #221E1B; }

/* Text Color Utilities */
.text-foreground { color: #221E1B; }
.text-muted { color: #736B63; }
.text-primary { color: #C46849; }
.text-primary-dark { color: #873F30; }
.text-secondary { color: #B34A24; }
.text-accent { color: #D5A98C; }
.text-warm-sand { color: #F5F0E8; }
.text-soft-beige { color: #EBE3D7; }
.text-terracotta { color: #C46849; }
.text-deep-clay { color: #873F30; }
.text-espresso { color: #221E1B; }
.text-warm-grey { color: #736B63; }
.text-muted-peach { color: #D5A98C; }

/* Backward Compatibility Texts */
.text-warm-ivory { color: #F5F0E8; }
.text-sage-green { color: #D5A98C; }
.text-forest-green { color: #C46849; }
.text-forest-light { color: #C97757; }
.text-charcoal { color: #221E1B; }
.text-charcoal-muted { color: #736B63; }

/* Border Color Utilities */
.border-background { border-color: #F5F0E8; }
.border-surface { border-color: #EBE3D7; }
.border-warm-sand { border-color: #F5F0E8; }
.border-soft-beige { border-color: #EBE3D7; }
.border-terracotta { border-color: #C46849; }
.border-deep-clay { border-color: #873F30; }
.border-espresso { border-color: #221E1B; }
.border-warm-grey { border-color: #736B63; }
.border-muted-peach { border-color: #D5A98C; }
.border-secondary { border-color: #B34A24; }

/* Backward Compatibility Borders */
.border-warm-ivory { border-color: #F5F0E8; }
.border-soft-beige { border-color: #EBE3D7; }
.border-sage-green { border-color: #D5A98C; }
.border-forest-green { border-color: #C46849; }
.border-charcoal { border-color: #221E1B; }
.border-subtle { border-color: rgba(34, 30, 27, 0.08); }
.border-medium { border-color: rgba(34, 30, 27, 0.16); }

/* Editorial Text Selection */
::selection {
  background-color: #C46849;
  color: #FFFFFF;
}

/* Editorial Minimal Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #F5F0E8;
}
::-webkit-scrollbar-thumb {
  background: #EBE3D7;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #C46849;
}

/* Subtle Architectural Grid Pattern */
.bg-grid-pattern {
  background-size: 40px 40px;
  background-image: 
    linear-gradient(to right, rgba(34, 30, 27, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(34, 30, 27, 0.03) 1px, transparent 1px);
}

/* Subtle Dot Pattern */
.bg-dot-pattern {
  background-image: radial-gradient(rgba(34, 30, 27, 0.07) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Dark Editorial Section System (#1A1715 Espresso Ink + Restrained Terracotta Glow) */
.section-dark-editorial {
  position: relative;
  background-color: var(--hp-espresso);
  color: var(--hp-ink-on-dark);
  border-color: var(--hp-border-on-dark);
}

.dark-ambient-glow {
  background: radial-gradient(
    circle at center,
    rgba(200, 90, 50, 0.18) 0%,
    rgba(179, 74, 36, 0.07) 42%,
    transparent 72%
  );
}

.dark-editorial-card {
  background-color: rgba(251, 248, 243, 0.035);
  border: 1px solid var(--hp-border-on-dark);
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}

.dark-editorial-card:hover {
  background-color: rgba(251, 248, 243, 0.065);
  border-color: rgba(200, 90, 50, 0.5);
}

.dark-editorial-card-active {
  background-color: rgba(179, 74, 36, 0.14);
  border: 1px solid rgba(200, 90, 50, 0.75);
  box-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.45);
}

.dark-editorial-pill {
  background-color: rgba(251, 248, 243, 0.06);
  border: 1px solid var(--hp-border-on-dark);
  color: rgba(251, 248, 243, 0.88);
}

.text-dark-body {
  color: var(--hp-ink-on-dark-body);
}

.text-dark-muted {
  color: var(--hp-ink-on-dark-muted);
}

.border-dark-hairline {
  border-color: var(--hp-border-on-dark);
}

/* Homepage Token Utility Classes */
.bg-ivory { background-color: var(--hp-ivory); }
.bg-sand { background-color: var(--hp-sand); }
.bg-paper { background-color: var(--hp-paper); }
.bg-espresso-ink { background-color: var(--hp-espresso); }
.bg-terracotta-accent { background-color: var(--hp-terracotta); }
.bg-terracotta-accessible { background-color: var(--hp-terracotta-dark); }

.text-espresso-ink { color: var(--hp-espresso); }
.text-ink-muted { color: var(--hp-muted); }
.text-ivory { color: var(--hp-ivory); }
.text-terracotta-accent { color: var(--hp-terracotta); }
.text-terracotta-accessible { color: var(--hp-terracotta-dark); }

.border-ink-subtle { border-color: var(--hp-border); }
.border-ink-strong { border-color: var(--hp-border-strong); }
.border-terracotta-accessible { border-color: var(--hp-terracotta-dark); }

.hover-text-ivory:hover { color: var(--hp-ivory); }
.hover-text-espresso:hover { color: var(--hp-espresso); }
.hover-terracotta:hover { color: var(--hp-terracotta-dark); }
.group:hover .group-hover-terracotta { color: var(--hp-terracotta-dark); }
.group:hover .group-hover-bg-terracotta { background-color: var(--hp-terracotta-dark); color: var(--hp-white); }
.hover-bg-sand:hover { background-color: var(--hp-sand); }
.hover-bg-terracotta:hover { background-color: var(--hp-terracotta-dark); color: var(--hp-white); }
.hover-border-terracotta:hover { border-color: var(--hp-terracotta-dark); }

.btn-terracotta {
  background-color: var(--hp-terracotta-dark);
  color: var(--hp-white);
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}
.btn-terracotta:hover {
  background-color: var(--hp-espresso);
}

.btn-espresso-outline {
  background-color: var(--hp-white);
  color: var(--hp-espresso);
  border: 1px solid var(--hp-border-strong);
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}
.btn-espresso-outline:hover {
  border-color: var(--hp-terracotta-dark);
  color: var(--hp-terracotta-dark);
}

.hp-card {
  background-color: var(--hp-white);
  border: 1px solid var(--hp-border);
}

.hp-field {
  background-color: var(--hp-paper);
  border: 1px solid var(--hp-border);
  color: var(--hp-espresso);
}
.hp-field:hover {
  border-color: var(--hp-border-strong);
}
.hp-field:focus {
  outline: none;
  border-color: var(--hp-terracotta-dark);
  box-shadow: 0 0 0 3px rgba(179, 74, 36, 0.18);
}

.hp-nav-header {
  background-color: rgba(251, 248, 243, 0.94);
  border-bottom: 1px solid var(--hp-border);
}

.footer-wordmark {
  font-family: var(--font-playfair);
  font-size: clamp(3.75rem, 11vw, 8.25rem);
  line-height: 0.96;
  letter-spacing: -0.03em;
  font-weight: 400;
}

.stayora-app-shell {
  display: grid;
  grid-template-columns: 1fr;
}
@media (min-width: 640px) {
  .stayora-app-shell {
    grid-template-columns: 148px 1fr;
  }
}

.mypos-split-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}
@media (min-width: 420px) {
  .mypos-split-grid {
    grid-template-columns: 1.15fr 1fr;
  }
}

/* Continuous Marquee Animation with Pause on Hover */
@keyframes marquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
}

.pause-marquee:hover .animate-marquee,
.pause-marquee:focus-within .animate-marquee,
.animate-marquee:hover {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none !important;
    transform: none !important;
    flex-wrap: wrap;
    width: auto;
    justify-content: center;
  }
  .marquee-duplicate {
    display: none !important;
  }
}

/* Defer layout/paint work for offscreen homepage sections */
@supports (content-visibility: auto) {
  .below-fold-section {
    content-visibility: auto;
    contain-intrinsic-size: auto 700px;
  }
}
`;

  const finalCss = `${compiledTailwind}\n\n${customStyles}`;
  const outputPath = path.join(rootDir, "app/globals.css");
  fs.writeFileSync(outputPath, finalCss, "utf8");
  console.log(`✓ Tailwind compiled successfully! Generated ${finalCss.length} bytes into app/globals.css`);
}

buildCSS().catch((err) => {
  console.error("Failed to build CSS:", err);
  process.exit(1);
});
