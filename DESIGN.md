---
name: Lutong Bahay
description: Calm, print-inspired Filipino cookbook and hardware manual design system for the offline Android recipe landing page.
colors:
  palayok-terracotta: "#a83e1e"
  palayok-terracotta-deep: "#8e3216"
  palayok-tint: "#f6e4dc"
  rice-paper: "#fcf9f4"
  unbleached-linen: "#f3ece2"
  surface-raised: "#ffffff"
  roasted-espresso: "#231b16"
  espresso-card: "#2d231d"
  espresso-soft: "#56473e"
  warm-cream: "#e2d7cb"
  hairline-sand: "#dfd4c6"
  hairline-strong: "#c8b8a6"
  bezel-dark: "#221a16"
  bezel-edge: "#3d3029"
  ulam-clay-bg: "#f7dfd7"
  ulam-clay-ink: "#7d2c15"
  sabaw-leaf-bg: "#dcece0"
  sabaw-leaf-ink: "#1e462a"
  sabaw-leaf-border: "#aac9b2"
  merienda-gold-bg: "#f6e4b4"
  merienda-gold-ink: "#4a350e"
  merienda-gold-border: "#c9a75a"
  merienda-gold-hover: "#f1d997"
typography:
  display:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.75rem, 5.2vw, 4.9rem)"
    fontWeight: 580
    lineHeight: 0.98
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.75rem)"
    fontWeight: 560
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.65rem)"
    fontWeight: 580
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-lead:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.08rem, 1.35vw, 1.32rem)"
    fontWeight: 400
    lineHeight: 1.52
    letterSpacing: "0em"
  label:
    fontFamily: "'Instrument Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
    fontFeature: "'tnum' 1"
rounded:
  sm: "10px"
  md: "16px"
  lg: "22px"
  bezel-outer: "30px"
  bezel-inner: "23px"
  pill: "999px"
spacing:
  xs: "0.5rem"
  sm: "0.85rem"
  md: "1.35rem"
  lg: "2.25rem"
  xl: "3.5rem"
  section: "4.75rem"
components:
  button-primary:
    backgroundColor: "{colors.palayok-terracotta}"
    textColor: "{colors.surface-raised}"
    rounded: "0.65em"
    padding: "0.78em 1.42em"
    height: "3.125em"
  button-primary-hover:
    backgroundColor: "{colors.palayok-terracotta-deep}"
  button-inverted:
    backgroundColor: "{colors.rice-paper}"
    textColor: "{colors.roasted-espresso}"
    rounded: "0.65rem"
    padding: "0.8rem 1.55rem"
    height: "3.2rem"
  button-sync:
    backgroundColor: "{colors.merienda-gold-bg}"
    textColor: "{colors.merienda-gold-ink}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1rem"
    height: "44px"
  button-sync-hover:
    backgroundColor: "{colors.merienda-gold-hover}"
  chip-choice:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.roasted-espresso}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "44px"
  chip-choice-active:
    backgroundColor: "{colors.roasted-espresso}"
    textColor: "{colors.rice-paper}"
  input-palengke:
    backgroundColor: "{colors.rice-paper}"
    textColor: "{colors.roasted-espresso}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  card-workbench:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.roasted-espresso}"
    rounded: "{rounded.md}"
    padding: "1.6rem"
  slab-install:
    backgroundColor: "{colors.roasted-espresso}"
    textColor: "{colors.rice-paper}"
    rounded: "26px"
    padding: "3.25rem"
---

# Design System: Lutong Bahay

## Overview

**Creative North Star: "The Kusina Ledger"**

Lutong Bahay reads like a well-kept Filipino kitchen notebook paired with a straightforward hardware manual. Warm paper planes, ruled hairlines, and crisp photography of the actual Android app do the convincing—never marketing gloss, ad-heavy food-blog clutter, or generic SaaS templates. Every element serves a cook deciding *ulam*, checking ingredients beside the stove, or downloading the offline APK before a *palengke* run.

Structure relies on calm tonal stepping from Rice Paper to Unbleached Linen and a single terracotta ink mark drawn directly from clay *palayok* cookware. When contrast needs to anchor the page—as in the closing Android install slab or phone hardware bezels—Roasted Espresso absorbs glare and lets pale paper typography and real Android screenshots carry focus. Neon gradients, decorative glass blur, fabricated review stars, and eyebrow kickers above headings are explicitly rejected.

**Key Characteristics:**
- Print-inspired `1280px` editorial spine organized by crisp `1px` warm sand hairlines instead of heavy drop-shadowed card walls
- Authentic palette sampled directly from the Android app's warm light and evening dark surfaces
- Single-family `Instrument Sans` typography scaled cleanly by weight, tight display tracking, and tabular numerals
- Real Android device artifacts (`PhoneFrame`, 9-screen filmstrip, and live `KusinaWorkbench`) presented at legible, inspectable sizes
- Grounded `44px` touch targets and transparent sideloading hierarchy built for both desktop review and Android mobile installs

## Colors

The palette is drawn directly from clay cookware, unbleached recipe paper, and the three starter dish categories inside the Android app, maintaining at least `4.5:1` contrast across all body text and interactive controls.

### Primary
- **Palayok Terracotta** (`#a83e1e`): Primary brand mark (`--mark`), wordmark, active ingredient checkboxes, progress fills, and primary download buttons.
- **Palayok Terracotta Deep** (`#8e3216`): Hover and pressed accent state (`--mark-hover`) for primary buttons and action triggers.
- **Palayok Tint** (`#f6e4dc`): Subtle warm terracotta wash (`--mark-tint`) reserved for soft highlights and accent tints.

### Secondary
- **Ulam Clay** (`#f7dfd7` fill / `#7d2c15` ink): Category pill for savory main dishes (*Ulam*).
- **Sabaw Leaf** (`#dcece0` fill / `#1e462a` ink / `#aac9b2` border): Category pill for broths (*Sabaw*), completed cooking steps, and inline workbench confirmation banners.
- **Merienda Gold** (`#f6e4b4` fill / `#4a350e` ink / `#c9a75a` border / `#f1d997` hover): Category pill for snacks (*Merienda*) and the tactile "Add Unchecked to Palengke List" sync trigger.

### Neutral
- **Rice Paper** (`#fcf9f4`): Primary page canvas (`--paper`), workbench sub-surfaces, and inverted foreground text on dark espresso surfaces.
- **Unbleached Linen** (`#f3ece2`): Recessed tonal stage (`--surface`) for hero device backdrops, screenshot showcases, settings split panels, and the horizontal screen filmstrip.
- **Surface Raised** (`#ffffff`): Crisp white foreground (`--surface-raised`) for active workbench cards, filter chips, and primary button text.
- **Roasted Espresso** (`#231b16`): Primary body ink (`--ink`), active filter chips, mobile navigation drawer, and the closing Android install slab.
- **Espresso Card** (`#2d231d`): Elevated secondary dark panel inside the closing espresso install slab for the 3-step APK guide.
- **Espresso Soft** (`#56473e`): Secondary explanatory prose (`--ink-soft`), table headers, metadata counters, and captions on light grounds.
- **Warm Cream** (`#e2d7cb`): Secondary prose and metadata text on Roasted Espresso surfaces (never cool gray).
- **Hairline Sand** (`#dfd4c6`) & **Hairline Strong** (`#c8b8a6`): Structural `1px` section dividers (`--line`), table rules, input borders, and interactive control outlines (`--line-strong`).
- **Bezel Dark** (`#221a16`) & **Bezel Edge** (`#3d3029`): Hardware phone frame housing (`--bezel` / `--bezel-edge`) framing all Android screenshots.

### Named Rules
**The Warm Paper Ground Rule.** Keep the page canvas in Rice Paper (`#fcf9f4`) and step recessed stages to Unbleached Linen (`#f3ece2`); never drop pure cool grays (`#f5f5f5`, `#888888`) onto warm paper or espresso surfaces.

**The Dish-Tag Coding Rule.** Reserve Ulam Clay, Sabaw Leaf, and Merienda Gold strictly for recipe categories and direct kitchen-state feedback (completed steps and Palengke sync)—never as decorative marketing badges.

**The Evening Espresso Contrast Rule.** On Roasted Espresso (`#231b16`) surfaces, pair primary text in Rice Paper (`#fcf9f4`) and secondary copy in Warm Cream (`#e2d7cb`) with `rgba(252, 249, 244, 0.16)` hairlines so dark surfaces feel like warm evening kitchen lighting rather than stark black.

## Typography

**Display / Body / Label-Mono Fonts:** Self-hosted variable `Instrument Sans` (`400`–`700`, linked via `public/font.css` with `system-ui, -apple-system, sans-serif` fallback). One geometric-humanist sans family carries every surface, deriving editorial authority from decisive scale jumps, semi-bold weight stops (`560`–`680`), and slightly tightened display tracking rather than mixing ornamental script or monospace costumes.

### Hierarchy
- **Display** (`580`, `clamp(2.75rem, 5.2vw, 4.9rem)`, `0.98` line-height, `-0.032em` tracking, `text-wrap: balance`): Hero `<h1>` title (`Lutong Bahay`) only.
- **Headline** (`560`, `clamp(1.7rem, 3vw, 2.75rem)` / `clamp(1.85rem, 3.2vw, 2.9rem)` on install slab, `1.06` line-height, `-0.025em` tracking): Section `<h2>` anchors across the editorial spine.
- **Title** (`580`–`620`, `clamp(1.3rem, 2vw, 1.65rem)` for workbench dishes; `1.12rem`–`1.2rem` for brand mark and sub-panels, `1.2` line-height): Component headings and recipe card titles.
- **Body Lead** (`400`, `clamp(1.08rem, 1.35vw, 1.32rem)`, `1.52` line-height, `42ch` measure): Hero intro paragraph.
- **Body** (`400`, `1rem`–`1.12rem`, `1.55`–`1.58` line-height, `46ch`–`54ch` measure): Editorial explanations, install steps, and cooking instructions.
- **Label & Metadata** (`560`–`640`, `0.74rem`–`0.9rem`, `1.25` line-height, `font-variant-numeric: tabular-nums`): Category tags, timing strips, checklist counts, release specs, and step indices.

### Named Rules
**The Single-Family Rhythm Rule.** Build hierarchy through scale, `560`–`680` weight steps, and `-0.025em` to `-0.032em` display tracking in `Instrument Sans`—never add a second decorative display serif or fake monospace styling.

**The Tabular Kitchen Numerals Rule.** Apply `font-variant-numeric: tabular-nums` to all timers, ingredient counts, release sizes (`5.3 MB`), and numbered install steps so live ticks and metadata never jitter horizontally.

## Layout

- **Editorial Container:** Centered `1280px` max-width column with fluid horizontal gutters (`clamp(1.25rem, 4vw, 3.5rem)`), unifying the top navigation, hero split, story sections, and closing install slab on one vertical alignment rail.
- **Section Rhythm:** Each story chapter opens with a `1px solid` Hairline Sand top rule and `4.75rem` vertical padding (`3rem` below `900px`), creating calm ledger-like cadence without alternating box clutter.
- **Grid Topologies:**
  - Opening hero: `1.05fr / 0.95fr` asymmetric split collapsing to `1fr` at `860px`.
  - Split section headers: `0.95fr / 1.05fr` heading-left / context-right pairing.
  - Editorial walkthrough spreads (*Anong Ulam?* and *Step-by-step*): `0.85fr / 1.15fr` with sticky left copy (`position: sticky; top: 2rem`) beside a 2-phone Unbleached Linen stage.
  - Interactive `KusinaWorkbench`: `1.3fr / 0.95fr` recipe-left / Palengke-right split collapsing at `960px`.
  - Closing install slab: `1.05fr / 0.95fr` primary APK panel left / 3-step guide right collapsing at `860px`.
- **Breakpoints:** `960px` (workbench stack), `900px` (editorial spreads & section rhythm), `860px` (hero, settings, and install slab stack), `700px` (responsive table-to-card reflow), `640px` (phone duo stack), `600px` (desktop nav to mobile menu toggle), `480px` (4-cell timing strip to 2×2).
- **Touch Floor:** Every interactive link, button, chip, checklist row, and modal icon maintains a minimum `44px` tap target height.

## Elevation & Depth

Structure is driven by **tonal stepping and `1px` hairlines**, not floating cards everywhere. Rice Paper holds reading surfaces; Unbleached Linen recesses visual stages; Raised White lifts only active interactive workspace panels; and Roasted Espresso anchors the closing install slab. Soft, warm-tinted ambient shadows are earned exclusively by physical phone frames, interactive workbench cards, tactile buttons, and modal overlays.

**Shadow Vocabulary:**
- **Device Frame** (`0 22px 46px rgba(35, 27, 22, 0.14), 0 4px 12px rgba(35, 27, 22, 0.07)`): Grounds full-size Android `PhoneFrame` showcases against Unbleached Linen stages.
- **Filmstrip Miniature** (`0 12px 26px rgba(35, 27, 22, 0.14)`): Lifts the `168px` horizontal filmstrip frames cleanly inside their recessed tray.
- **Workbench Card** (`0 10px 28px rgba(35, 27, 22, 0.06)`): Subtly separates the active recipe and Palengke List panels from their linen surround.
- **Tactile Primary Button Bevel** (`inset 0 0.11em 0.08em -0.04em rgb(255 255 255 / 0.34), inset 0 -0.16em 0.1em -0.04em rgb(0 0 0 / 0.24), 0 0.13em 0.24em rgb(35 27 22 / 0.16)`): Gives the primary terracotta CTA physical depth on hover and press.
- **Overlay & Drawer** (`0 12px 32px rgba(24, 18, 15, 0.22)` mobile menu; `0 24px 64px rgba(0, 0, 0, 0.35)` lightbox dialog): Separates transient overlays from the underlying ledger.

### Named Rules
**The Earned Shadow Rule.** Use tonal background shifts and `1px` Hairline Sand borders for layout grouping; apply ambient warm shadows only to hardware bezels, interactive workbench panels, primary buttons, and modal overlays.

## Shapes

Corners follow a gentle, warm kitchenware curve—never razor-sharp `0px` corners on containers and never overly squishy blobs.

- **Small Controls (`10px` radius, `--radius-sm`):** Inputs, sync/pick buttons, timing strips, and checklist rows.
- **Medium Panels (`16px` radius, `--radius-md`):** Workbench cards and the dark install guide box.
- **Large Stages (`22px` radius, `--radius-lg`; `clamp(18px, 2.2vw, 26px)` on install slab):** Unbleached Linen showcase backdrops, filmstrip tray, lightbox modal, and closing slab.
- **Hardware Bezels (`30px` outer / `23px` inner on full frames; `18px` / `13px` on filmstrip):** Concentric nested radii (`padding: 8px` full, `5px` miniature) so inner screen corners track the outer dark bezel cleanly.
- **Pills (`999px` radius):** Category dish tags, filter choice chips, inspect hints, progress tracks, and step number badges.

## Components

### Primary Terracotta Button (`.ts-button`)
A tactile, clay-fired primary CTA used for direct APK downloads and hero conversion.
- **Anatomy:** Rounded `0.65em` rectangle, minimum height `3.125em`, `0.78em 1.42em` padding, Palayok Terracotta fill (`#a83e1e`), crisp white text (`#ffffff`, `560` weight), layered with a subtle top highlight and bottom shadow bevel via `::before`.
- **States:** Hover deepens to `#8e3216` with a `-1px` lift (`230ms cubic-bezier(0.23, 1, 0.32, 1)`); active depresses `+1px` (`90ms`); focus shows a `2.5px` Roasted Espresso outline with a `4px` Rice Paper halo; disabled lowers opacity to `0.62`.

### Inverted Paper CTA (`.install-cta`)
High-contrast light action built specifically for the Roasted Espresso closing slab.
- **Anatomy:** Rounded `0.65rem` button, `3.2rem` min-height, `0.8rem 1.55rem` padding, Rice Paper fill (`#fcf9f4`), Roasted Espresso text (`#231b16`, `600` weight), soft drop shadow.
- **States:** Hover lifts `-1px` at `0.94` opacity; focus renders a `2.5px` Rice Paper ring with `3px` offset.

### Text Link Action (`.text-link`)
Secondary editorial action paired beside primary buttons (`Try the live demo`, `Get the offline APK`).
- **Anatomy:** `44px` minimum height, `560` weight, Roasted Espresso text underlined with a `1.5px` Hairline Strong rule offset `0.28em`.
- **States:** Hover shifts both text and underline to Palayok Terracotta (`#a83e1e`).

### Palengke Sync Button (`.wb-sync-btn`)
Distinctive warm-gold utility trigger inside `KusinaWorkbench` for exporting missing recipe ingredients.
- **Anatomy:** `10px` radius, `44px` min-height, `0.65rem 1rem` padding, Merienda Gold fill (`#f6e4b4`), `#4a350e` ink, `1px solid #c9a75a` border, leading basket icon.
- **States:** Hover deepens to `#f1d997`; disabled drops to `0.6` opacity with `not-allowed` cursor when all ingredients are checked.

### Filter Chips & Dish Category Pills (`.choice-btn`, `.dish-tag`)
Compact, scannable pills mirroring the Android inventory filters and dish badges.
- **Filter Chips:** `999px` pill, `44px` height, `0 15px` padding, Surface Raised fill (`#ffffff`), `1px solid` Hairline Strong border. Hover highlights border in Palayok Terracotta; `aria-pressed="true"` flips to Roasted Espresso fill with Rice Paper text.
- **Dish Category Pills:** Non-interactive `999px` tags (`4px 11px` padding, `0.8rem`, `600` weight) colored strictly by category (`ulam`, `sabaw`, `merienda`).

### Quick-Add Staple Input (`.palengke-input`)
Calm, legible single-line text input paired with the terracotta `Add` button inside the Palengke List.
- **Anatomy:** `10px` radius, `44px` height, `0 12px` padding, Rice Paper fill (`#fcf9f4`), `1px solid` Hairline Strong border, Espresso Soft placeholder (`#56473e`).
- **States:** Keyboard focus applies the global `2.5px solid` Palayok Terracotta outline with `3px` offset.

### Top Navigation (`.hero-nav` & `.menu-mobile-panel`)
Full-width hairline-anchored header inside the `1280px` spine.
- **Anatomy:** Left brand link pairing the `28px` `PalayokIcon` with `1.2rem` `680`-weight terracotta wordmark; right horizontal links (`Demo`, `Screens`, `Install`, `44px` height, Espresso Soft shifting to terracotta on hover). Below `600px`, links collapse into a `Menu` toggle opening a `12px`-radius Roasted Espresso dropdown panel with `44px` Rice Paper rows and `Escape` dismissal.

### Hardware Phone Frame & Horizontal Filmstrip (`PhoneFrame`, `.screen-filmstrip`)
Signature product-proof components framing all 9 real Android screenshots (`1220×2712` aspect).
- **PhoneFrame:** Bezel Dark (`#221a16`) housing with `1.5px` Bezel Edge (`#3d3029`), `8px` bezel padding, `30px` outer / `23px` inner radius, and an accessible full-button trigger revealing a bottom-right `Inspect` pill on hover/focus (`-3px` lift) to launch `LightboxModal`.
- **Screen Filmstrip:** Full-width Unbleached Linen tray (`22px` radius, `scroll-snap-type: x proximity`, thin warm-sand scrollbar) holding nine `168px` miniature-bezel frames (`18px` / `13px` radii) with terracotta section tags and titles beneath; hovering a tile lifts the bezel `-4px` and highlights its border in Palayok Terracotta.

### Interactive Kusina Workbench (`KusinaWorkbench`)
Live browser preview of the Android app's core loop—*Anong Ulam?* filter/randomizer bar on top, paired with a `1.3fr / 0.95fr` split placing the active recipe checklist, built-in `tabular-nums` Cooking Timer, and Sabaw Leaf completed step cards beside the grouped *Palengke List*.

### Espresso Install Slab (`.install-slab`)
Dark closing band anchoring Android APK conversion (`#231b16` container, `26px` radius) with the Inverted Paper CTA and `PalayokIcon` metadata row on the left and a `#2d231d` numbered 3-step sideload guide card on the right.

### Lightbox Modal (`LightboxModal`)
Keyboard- and screen-reader-accessible full-size screenshot viewer (`role="dialog"`, `aria-modal="true"`, `Escape` to close, Left/Right arrows to step through all 9 screens, automatic focus restoration on close) framed on Rice Paper over a `rgba(24, 18, 15, 0.78)` backdrop.

## Do's and Don'ts

### Do:
- **Do** keep the page grounded in Rice Paper (`#fcf9f4`) with Unbleached Linen (`#f3ece2`) stages and `1px solid #dfd4c6` dividers aligned to the `1280px` spine.
- **Do** showcase real Android screenshots inside concentric dark bezels (`30px` outer / `23px` inner radius) with keyboard-accessible lightbox inspection.
- **Do** preserve `Instrument Sans` across all roles, using `-0.032em` / `-0.025em` display tracking and `tabular-nums` on timers, counts, and APK specs.
- **Do** pair Roasted Espresso (`#231b16`) dark surfaces exclusively with Rice Paper (`#fcf9f4`) headings and Warm Cream (`#e2d7cb`) secondary text.
- **Do** maintain `44px` minimum tap targets, visible `:focus-visible` rings, and `prefers-reduced-motion: reduce` overrides on all transitions.

### Don't:
- **Don't** place kicker or eyebrow labels above headings (`<h1>`, `<h2>`, or card titles).
- **Don't** introduce cool neutral grays, neon gradients, gradient text, decorative glass blur, or one-sided accent border bars.
- **Don't** fabricate user testimonials, star ratings, download counts, or Google Play badges—rely on the 9 real screenshots, honest preview labels, and plain APK specs.
- **Don't** scatter drop shadows onto static containers or nest cards inside cards; reserve shadows for hardware bezels, workbench panels, primary buttons, and overlays.
- **Don't** strip out authentic Tagalog culinary terminology (*Anong Ulam?*, *Palengke List*, *Kusinero*, *Ulam*, *Sabaw*, *Merienda*, *Panghimagas*) or use generic icons in place of the custom `PalayokIcon`.
