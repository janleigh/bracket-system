# Design System Specification: High-Octane Esports

## 1. Overview & Creative North Star: "Kinetic Brutalism"

The Creative North Star for this design system is **Kinetic Brutalism**. 

Moving away from the sterile, rounded interfaces of traditional SaaS, this system embraces the aggressive, high-stakes energy of professional esports. It is built on a foundation of sharp angles, high-contrast tonal shifts, and intentional "clashes" between deep charcoals and fiery reds. 

This is not a "quiet" system. It is an editorial powerhouse that utilizes extreme typographic scales and overlapping geometric containers to simulate the layered, fast-paced environment of a tournament broadcast. We break the template by using asymmetric layouts where primary calls-to-action are framed by angular "shards" rather than standard boxes.

---

## 2. Colors: Tonal Warfare

The palette is anchored in deep shadows (`#131313`) and ignited by high-voltage reds and metallic golds.

### The "No-Line" Rule
To maintain a premium, cinematic feel, **1px solid borders are strictly prohibited** for sectioning. Boundaries must be defined through background color shifts or subtle light-leaks. For instance, a `surface-container-low` (`#1C1B1B`) card should sit on a `surface` (`#131313`) background to create a visible but seamless transition.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of carbon-fiber and glass plates. 
- **Base Level:** `surface` (`#131313`) for the primary backdrop.
- **Content Blocks:** `surface-container` (`#201F1F`) for major layout sections.
- **Interactive Layers:** `surface-container-high` (`#2A2A2A`) for elevated elements like cards or modals.

### The "Glass & Gradient" Rule
Floating elements (modals, dropdowns, tooltips) must utilize Glassmorphism. Use semi-transparent variants of `surface-container-highest` with a `backdrop-blur` (12px–20px) to allow the "energy" of the background color to bleed through. 

### Signature Textures
Main CTAs and Hero headers must utilize a linear gradient transitioning from `primary` (`#FFB3B0`) to `primary-container` (`#BE1E2D`) at a 45-degree angle. This mimics the light-catch on polished armor.

---

## 3. Typography: The Aggressor Scale

The typography is a dialogue between the industrial precision of **Space Grotesk** and the accessible clarity of **Manrope**.

*   **Display & Headlines (Space Grotesk):** These are your "shouting" levels. Use `display-lg` (3.5rem) for tournament titles. The aggressive, geometric nature of Space Grotesk should be emphasized with uppercase styling and tight letter-spacing (-0.02em) to mimic the look of competition branding.
*   **Titles & Body (Manrope):** Manrope provides the "intellectual" layer. It is used for player stats, match descriptions, and technical data. It balances the aggression of the headlines with high readability.
*   **Labels (Space Grotesk):** Small caps or all-caps `label-md` (0.75rem) should be used for status indicators (e.g., "LIVE", "UPCOMING") to maintain the tournament aesthetic even at small scales.

---

## 4. Elevation & Depth: Tonal Layering

Traditional shadows are replaced by **Tonal Layering** and **Ambient Glows**.

*   **The Layering Principle:** Instead of standard drop shadows, depth is achieved by "stacking" surface tiers. A `surface-container-lowest` (`#0E0E0E`) input field carved into a `surface-container-high` (`#2A2A2A`) card creates a "molded" look that feels integrated rather than floating.
*   **Ambient Glows:** When an element needs to "pop," use a highly diffused glow using the `primary` (`#FFB3B0`) color at 5-10% opacity. This mimics the internal lighting of high-end PC builds.
*   **The "Ghost Border" Fallback:** If a container requires further definition, use a "Ghost Border": the `outline-variant` (`#5B403F`) at 15% opacity. Never use 100% opaque lines.
*   **Sharp Angles:** Every container has a `0px` radius. To add "gamer-centric" flair, use CSS `clip-path` to create chamfered (clipped) corners on hero buttons and active navigation items.

---

## 5. Components: The Arsenal

### Buttons
*   **Primary:** Sharp edges (`0px`), `primary-container` background, `on-primary-container` text. Apply a subtle 2px bottom-edge border in `secondary` (`#E9C349`) to simulate a physical mechanical key.
*   **Secondary:** Outlined with a "Ghost Border." On hover, fill with `primary` at 10% opacity and activate the Ambient Glow.

### Cards & Lists
*   **Rule:** No divider lines. Use `1.75rem` (8) spacing to separate list items, or alternate background colors between `surface-container` and `surface-container-low`.
*   **Layout:** Cards should use asymmetric padding (e.g., `2.25rem` on the left, `1.75rem` on the right) to create a sense of movement.

### Input Fields
*   **Styling:** Inset appearance using `surface-container-lowest`. Focus states should trigger a sharp 2px "shard" of `secondary` (`#E9C349`) color in the top-right corner of the field.

### Tournament Brackets (Custom Component)
*   Connect match nodes with 2px thick paths using `outline-variant`. Active match paths should glow using `tertiary` (`#E9C400`).

---

## 6. Do's and Don'ts

### Do
*   **Do** use aggressive overlapping. Let a player's portrait (transparent PNG) break the boundary of its container and overlap a headline.
*   **Do** use "High-Visibility" secondary accents. Use `secondary` (`#E9C349`) specifically for "Win" conditions, gold totals, or MVP highlights.
*   **Do** embrace the dark. Ensure the contrast between `surface` and `on-surface` remains high for accessibility, but keep the overall environment moody.

### Don't
*   **Don't** use rounded corners. The design system is built on a `0px` scale; rounding any corner breaks the aggressive "esports" visual language.
*   **Don't** use centered layouts for everything. Use left-heavy or staggered grids to maintain high energy.
*   **Don't** use standard grey shadows. If a shadow is needed, tint it with `primary-container` to keep the color story cohesive.