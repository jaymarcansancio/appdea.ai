# Design System Specification: The Precision Engine

## 1. Overview & Creative North Star
### The Creative North Star: "The Editorial Architect"
This design system rejects the cluttered, "dashboard-heavy" aesthetic of traditional SEO tools in favor of an **Editorial Architect** approach. It treats keyword data not as a spreadsheet, but as a high-end technical journal.

The goal is to move beyond the "template" look by using **intentional asymmetry**—where data density on the right is balanced by generous, breathing whitespace on the left—and **tonal depth**. We are building a high-end developer tool that feels like a bespoke IDE: reliable, fast, and intellectually authoritative. By utilizing sophisticated layering instead of rigid borders, we create a UI that feels integrated and fluid rather than a collection of disconnected boxes.

---

## 2. Colors & Surface Architecture
The palette is rooted in deep navies and slates, providing a "stable" foundation, while the tertiary electric blue acts as a precision laser for user focus.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off the UI. Containers must be defined solely through background color shifts.
* **Background (`#f7f9fb`):** The canvas.
* **Surface Container Low (`#f2f4f6`):** Secondary regions or sidebars.
* **Surface Container Lowest (`#ffffff`):** Primary content cards and focal points.
This creates a "natural" boundary that feels sophisticated and modern.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper.
* **The Foundation:** `surface`
* **The Secondary Layer:** `surface-container-low` (used for background grouping)
* **The Content Layer:** `surface-container-lowest` (used for the primary data cards)
* **The Interaction Layer:** `surface-container-high` (used for hover states or active selections)

### The "Glass & Gradient" Rule
To elevate the tool from "standard" to "premium," use Glassmorphism for floating elements (like Search Modals or Tooltips).
* **Token:** Use `surface_container_lowest` at 80% opacity with a `backdrop-blur: 12px`.
* **Signature Textures:** For primary CTAs, do not use a flat color. Use a subtle linear gradient from `primary` (`#000000`) to `primary_container` (`#131b2e`) at 135 degrees. This adds a "weighted" metallic feel to actions.

---

## 3. Typography
We employ a dual-font strategy to balance technical precision with editorial authority.

* **Display & Headlines (Manrope):** Used for data summaries and page titles. The wide apertures of Manrope feel modern and "designed."
* *Headline-LG:* 2rem. Use `on_surface` (`#191c1e`) with a `-0.02em` letter spacing for an authoritative, "printed" look.
* **Body & Labels (Inter):** The workhorse for data. Inter’s tall x-height ensures readability in keyword tables.
* *Body-MD:* 0.875rem. The default for keyword lists.
* *Label-SM:* 0.6875rem. Used for metadata (search volume, difficulty). Always pair with `on_surface_variant` (`#45464d`) to keep the hierarchy clear.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, not structural scaffolding.

* **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a soft, natural lift without the "heaviness" of a traditional shadow.
* **Ambient Shadows:** If a card must "float" (e.g., a keyword detail drawer), use a shadow with a blur of `40px` and an opacity of `4%` using the `on_surface` color. It should feel like a soft glow of light, not a dark smudge.
* **The Ghost Border:** If a boundary is required for accessibility, use the `outline_variant` token at **15% opacity**. Never use a 100% opaque border.
* **Motion Depth:** When hovering over a keyword row, transition the background to `surface_container_high` over 200ms with a slight `0.2rem` (Token 1) vertical shift to simulate a physical lift.

---

## 5. Components

### Buttons & Actions
* **Primary:** Gradient of `primary` to `primary_container`. Roundedness `md` (0.75rem). No border.
* **Secondary:** `surface_container_highest` background with `on_surface` text.
* **Tertiary (The "Action" Accent):** Use `on_tertiary_container` (`#008cc7`) for text-only buttons to highlight "Export" or "Analyze" functions.

### Keyword Data Cards
* **Constraint:** Forbid divider lines between data points.
* **Execution:** Use Spacing Token `4` (0.9rem) to separate columns. Use background shifts (`surface_container_low`) to group related metrics like "Trend" and "CPC."

### Input Fields
* **Style:** `surface_container_lowest` background. Roundedness `md`.
* **State:** On focus, transition the background to `surface_container_high` and apply a `px` "Ghost Border" using the `tertiary` color at 40% opacity.

### Logic Chips (Keyword Filters)
* **Style:** `surface_container_high` background. Text in `label-md`.
* **Selection:** When active, the chip shifts to `tertiary_fixed` (`#c9e6ff`) with `on_tertiary_fixed` text.

### Data Visualization (The "Pulse" Component)
For keyword trends, use the `tertiary` electric blue. Use a 2px stroke width with a subtle `tertiary_container` fill gradient underneath to give the data "mass."

---

## 6. Do’s and Don’ts

### Do
* **Do** use asymmetrical margins. A larger left-hand margin (Spacing Token 12) creates an editorial, "premium" feel.
* **Do** use `surface-dim` for "Empty State" illustrations to keep them from distracting from the primary data.
* **Do** use the `full` roundedness scale (9999px) for status indicators (e.g., "Low Difficulty") to distinguish them from clickable buttons.

### Don't
* **Don't** use pure black (#000000) for text. Use `on_surface` (`#191c1e`) to avoid eye strain.
* **Don't** use 1px lines to separate list items. Use Spacing Token `1.5` (0.3rem) of vertical whitespace and tonal shifts instead.
* **Don't** use high-contrast drop shadows. If it looks like a shadow, it’s too dark. It should look like "ambient occlusion."
* **Don't** use "Default" Inter. Always adjust tracking (letter-spacing) by -1% for titles to give it a custom-tuned appearance.