# Design System Strategy: Operational Precision

## 1. Overview & Creative North Star
The shipyard is an environment of immense scale, industrial complexity, and high stakes. This design system rejects the "playful SaaS" aesthetic in favor of **The Digital Foreman**. 

The Creative North Star is **"Structural Clarity."** We treat the UI not as a website, but as a high-precision instrument. We move beyond generic templates by utilizing intentional asymmetry—placing heavy data-density against expansive negative space—to mimic the blueprint of a vessel. The experience must feel authoritative, calm, and unshakable, using a sophisticated editorial scale that elevates safety data from mere numbers to actionable intelligence.

---

## 2. Colors & Surface Philosophy
Our palette is rooted in the "Industrial Navy" and "Steel" of maritime engineering. We use these colors to create a sense of deep reliability.

### The "No-Line" Rule
To achieve a high-end, bespoke feel, **1px solid borders for sectioning are strictly prohibited.** We define boundaries through background color shifts. A `surface-container-low` section sitting on a `surface` background creates a clean, architectural break without the visual clutter of "boxes within boxes."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked technical drawings.
*   **Base Layer:** `surface` (#f7f9fc) for the main application canvas.
*   **Secondary Layer:** `surface-container-low` (#f2f4f7) for sidebars or secondary utilities.
*   **Tertiary Layer (Focus):** `surface-container-lowest` (#ffffff) for primary content cards and data tables.
By nesting a `lowest` (brightest) card on a `low` (muted) background, we create "natural lift" that guides the eye without needing heavy-handed shadows.

### Signature Textures
To avoid a "flat" corporate look, use subtle linear gradients (e.g., `primary` #000a1e to `primary_container` #002147) at a 145-degree angle for primary CTAs and global navigation headers. This adds a "machined metal" depth that feels premium and intentional.

---

## 3. Typography
We utilize a dual-typeface system to balance industrial authority with data-heavy utility.

*   **Display & Headlines (Manrope):** Chosen for its geometric stability and modern warmth. Use `display-lg` (3.5rem) and `headline-md` (1.75rem) for high-level safety KPIs to create an editorial, "Safety Report" feel.
*   **Body & Labels (Inter):** The workhorse. Inter’s high x-height and neutral tone ensure that even at `body-sm` (0.75rem) in a dense manifest or incident log, the text remains perfectly legible.
*   **Hierarchy as Authority:** We use tight tracking (-0.02em) on headlines to give them a "printed" feel, while labels (`label-md`) use slightly increased letter-spacing (+0.05em) for maximum clarity in low-light shipyard environments.

---

## 4. Elevation & Depth
In this design system, depth is a functional tool, not a decoration.

### The Layering Principle
Achieve hierarchy by "stacking" surface tiers. Place `surface-container-highest` elements (like active modals) against a `surface-dim` backdrop to create focus. 

### Ambient Shadows
Shadows must be invisible until noticed. When an element must "float" (e.g., a critical alert pop-over), use a highly diffused shadow:
*   **Blur:** 24px - 40px
*   **Opacity:** 4% - 6%
*   **Color:** Use a tinted version of `on_surface` (#191c1e) to ensure the shadow feels like a natural obstruction of light, not a gray smudge.

### The "Ghost Border" Fallback
If contrast testing requires a boundary, use a **Ghost Border**: `outline-variant` (#c4c6cf) at **15% opacity**. This provides a hint of structure while maintaining the "no-line" aesthetic.

---

## 5. Components

### Buttons
*   **Primary:** A deep gradient from `primary` to `primary_container`. High contrast text (`on_primary`).
*   **Secondary:** `surface-container-lowest` with a Ghost Border.
*   **Tertiary:** No background, `primary` text. Used for low-emphasis actions like "Cancel."
*   **Rounding:** Use `md` (0.375rem) to maintain a crisp, industrial edge.

### Cards & Lists (The "White Space" Mandate)
**Forbid the use of divider lines.** Separate list items using `spacing-4` (0.9rem) of vertical white space or subtle alternating background shifts (`surface` to `surface-container-low`). This keeps the interface breathable even when displaying 50+ rows of data.

### Industrial Status Chips
*   **Warning (Amber):** Use `tertiary_fixed_dim` (#fbbc00) with `on_tertiary_fixed` (#261a00) text.
*   **Success (Emerald):** Use `secondary` (#206393) or emerald tones for safe states, ensuring they are distinct from primary navigation blues.

### Operational Inputs
Input fields use `surface-container-lowest` with a 1px Ghost Border. Upon focus, the border disappears, replaced by a 2px `secondary` (#206393) bottom-accent only, mimicking a digital form-filler.

---

## 6. Do’s and Don’ts

### Do:
*   **Use Asymmetry:** Place a large `display-sm` metric in the top left, balanced by a wide `surface-container-low` data table.
*   **Trust the Scale:** Use the `Spacing Scale`. If an element feels cramped, jump two levels (e.g., move from `spacing-4` to `spacing-8`).
*   **Embrace Glassmorphism:** For floating "Replay" controls, use a backdrop-blur (12px) with 80% opacity on a `surface` color to keep the shipyard map visible underneath.

### Don’t:
*   **No "Social" Patterns:** Avoid rounded "pill" buttons (9999px) or playful bouncy animations. Interactions should be "Snap-to-Grid" and immediate.
*   **No Neon:** Do not use vibrant gradients or high-saturation accent colors outside of the defined `tertiary` (Amber) and `error` tokens.
*   **No Clutter:** If a screen has more than three distinct "sections," use `surface-container` shifts instead of adding more cards or boxes.