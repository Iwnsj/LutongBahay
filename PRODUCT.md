# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Everyday Filipino home cooks and households deciding daily *ulam*, cooking at home beside the stove, and shopping for ingredients at the *palengke* (wet market) or grocery where mobile signal is often unreliable or unavailable.
- **Visitor job on this web landing page:** Understand how the offline Android app works, verify it through real screenshots and an interactive kitchen preview, and safely download and install the direct APK (`LutongBahay.apk`).

## Product Purpose

**Lutong Bahay** is an offline-first Filipino recipe inventory for Android that keeps meal planning, active cooking, and market shopping in one local app—with no account sign-up, no ads, and no internet connection required.

This landing page introduces the app, lets visitors test the core workflow live in the browser via the starter-dish preview, inspects all nine real Android screens, and guides Android users through downloading and sideloading the release APK. Success means a visitor trusts the app's offline utility and completes the APK download on Android.

## Positioning

Built specifically around the everyday Filipino home-cooking cycle—solving the daily *"Anong ulam?"* question, tracking prep and cook steps at the stove, and checking off dish-grouped ingredients at a crowded *palengke*—all backed by 100% local SQLite storage. Unlike cloud recipe platforms, ad-heavy food blogs, or plain notes apps, Lutong Bahay connects meal randomizing, live cooking checklists and timers, and grouped market lists into a single closed offline loop that never demands logins or connectivity.

## Operating Context

- **App usage environments:**
  - *Beside the stove:* Busy hands, evening kitchen lighting (Warm Dark Mode), active timer, and a phone screen that needs to stay awake while following steps.
  - *At the palengke or grocery:* Crowded, offline or poor-signal spaces requiring fast staple entry and clear dish-grouped checklists.
- **Landing page environments:** Desktop and Android mobile browsers. Because the app is distributed as a direct APK rather than through Google Play, the install flow must clearly prepare Android visitors for browser/file-manager "install unknown apps" prompts and standard Google Play Protect checks.

## Capabilities and Constraints

### Confirmed App Capabilities (`v1.0.0`, Kotlin + local SQLite)

- **Offline Recipe Inventory:** Browse saved dishes with Favorites, *Ulam*, *Sabaw*, *Merienda*, and *Panghimagas* filters, configurable sort order (e.g., Newest First), and Add Recipe support.
- **Starter Vault:** Ships with 3 ready-to-cook Filipino starter dishes (*Lumpiang Shanghai*, *Sinigang na Baboy*, *Chicken Adobo*); any user-added dish joins the same randomizer pool and market sync.
- **Anong Ulam? Randomizer:** Filter by All, *Ulam*, *Sabaw*, *Merienda*, or *Panghimagas*, then roll a dish with direct *Cook This* and *Shuffle Again* actions.
- **Step-by-Step Cooking & Timer:** Recipe detail screen displays Prep, Cook, Total time, and Servings above a live ingredient checklist, one-tap export of unchecked ingredients to the *Palengke List*, a built-in Cooking Timer, and tappable numbered instruction cards.
- **Palengke List:** Groups exported recipe ingredients under their dish (e.g., `For Lumpiang Shanghai`) and supports manual quick-add for everyday staples (*mantika*, *patis*, garlic, etc.).
- **Kusina Settings:** *Kusinero* Profile name, Warm Dark Mode, Keep Screen On While Cooking, Show Filipino Cooking Tips, and Default Sort Order.

### Confirmed Landing Page Capabilities & Technical Constraints

- **Runnable Vite + React web app:** Includes an interactive `KusinaWorkbench` web preview of the 3 starter dishes, a 9-screen gallery with keyboard-accessible lightbox, and direct APK download wired through `src/config.js` (`GITHUB_RELEASE_URL` fallback to `./resources/app-release.apk`, synced via `scripts/sync-resources.mjs`).
- **Platform scope:** Distributed app is **Android only** (`LutongBahay.apk`, `v1.0.0`, `5.3 MB`).
- **Distribution status:** Direct APK download for now (bundled APK or GitHub Releases); Google Play listing is planned or undecided for later.

### Explicitly Undecided / Unstated Facts (Do Not Invent)

- Minimum supported Android OS / API version.
- Google Play release timeline or listing URL.
- Public GitHub repository or GitHub Releases URL (`GITHUB_RELEASE_URL` is currently empty in `src/config.js`).
- Creator bio, team attribution, support email, or privacy policy link.

## Brand Commitments

- **Name:** Lutong Bahay
- **Language & terminology:** Natural English paired with authentic Tagalog culinary terms—preserve *Anong Ulam?*, *Palengke List*, *Kusinero*, *Kusina*, *Ulam*, *Sabaw*, *Merienda*, *Panghimagas*, *Mabuhay, Kusinero*, and Filipino ingredient names (*singkamas*, *patis*, *mantika*, *laurel*, *labanos*, *kangkong*, *siling haba*).
- **Brand mark:** Custom *Palayok* (clay pot) icon (`src/components/PalayokIcon.jsx` and SVG favicon in `index.html`).
- **Voice:** Grounded, practical, warm home-kitchen utility—plain and direct without hype.

## Evidence on Hand

- **Real Android app screenshots (9 total):**
  - `Resources/1242.jpg` — Welcome & Home (*Mabuhay, Kusinero*, starter count, Recently Viewed Chicken Adobo, Filipino Kusina Tip)
  - `Resources/1243.jpg` — Recipe Inventory (3 recipes saved, filters, Lumpiang Shanghai & Sinigang na Baboy cards, Add Recipe)
  - `Resources/1244.jpg` — Anong Ulam? filter sheet
  - `Resources/1245.jpg` — Anong Ulam? rolled result (Chicken Adobo, 55 min, 4 servings)
  - `Resources/1246.jpg` — Empty Palengke List with quick-add staple input
  - `Resources/1247.jpg` — Lumpiang Shanghai recipe top (Prep 25 min, Cook 15 min, Total 40 min, 6 servings, 14-item checklist)
  - `Resources/1248.jpg` — Lumpiang Shanghai recipe lower section (Add Unchecked to Palengke List, Cooking Timer, 6-step instructions)
  - `Resources/1249.jpg` — Populated Palengke List (`For Lumpiang Shanghai`, 0/14 items)
  - `Resources/1250.jpg` — Kusina Settings (Profile, Dark Mode, Keep Screen On, Tips, Default Sort Order)
- **Release binary:** `Resources/app-release.apk` (`5.3 MB`, synced to `public/resources/app-release.apk`).
- **Verified recipe data:** Lumpiang Shanghai's 14 ingredients and 6 steps reflect screenshots `1247.jpg`–`1249.jpg`; Chicken Adobo and Sinigang na Baboy steps/ingredients in `src/data/appData.js` are explicitly labeled as interactive web preview sample data.
- **Absences not to fabricate:** No user reviews or testimonials, no download counts or ratings, no press mentions, no Google Play Store badges, and no unverified Android compatibility specs.

## Product Principles

1. **Offline reliability is the core promise:** Every capability centers on zero-account, zero-ad local SQLite storage that works beside the stove or inside a crowded *palengke* with no signal.
2. **One continuous kitchen workflow:** Keep dinner decision (*Anong Ulam?*), active cooking (checklists, timer, step progress), and market prep (*Palengke List*) connected as one seamless flow.
3. **Preserve authentic Filipino kitchen language:** Keep natural English paired with everyday Tagalog culinary terms instead of sterile translation.
4. **Real proof over marketing claims:** Ground the landing page in the 9 actual Android screenshots, transparent web-preview labeling, and honest sideloading guidance—never invented social proof.
5. **Clear sideloading trust:** Because the APK installs directly outside Google Play, state version, file size, Android-only support, and standard Android install prompts plainly.

## Accessibility & Inclusion

- No formal compliance certification target is established, but existing accessibility semantics must be preserved: skip-to-content link, semantic landmarks (`main`, `nav`, `footer`), `aria-live="polite"` workbench announcements, `aria-pressed` toggles, `role="progressbar"`, keyboard-navigable lightbox modal with focus restoration (`Escape`, arrow keys), and descriptive `alt` text for all 9 app screenshots.
