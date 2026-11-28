# TIAP.es — multilingual GitHub / Netlify website

**Status: integrated GitHub/Netlify handoff, with the original official logo and all 17 approved photos. NOT CLEARED FOR PUBLIC LAUNCH until the remaining legal/contact/form items below are finished.**

## What is included

- 6 pages in **Spanish, Catalan, English and Armenian**: 24 full pages.
- Visible ES / CA / EN / HY language buttons on the homepage and every page. Language switching preserves the current page; Spanish is default at `/es/`.
- Responsive header/footer, CTA, clear navigation, real photo slots and reusable layout.
- Searchable, expandable catalogue: **237 applications in 24 categories for each language**, using the supplied source files and permanent IDs.
- Two distinct Netlify Forms per language: **General Contact** and **Apply for a Study**. Separate intake names and independent form-specific confirmation states.
- Correct Study logic: technical feasibility BEFORE TIAP options are proposed; shaping stays within the approved proposed job; external actions subject to human approval by default.
- SEO-friendly language routes and hreflang; robots noindex until launch readiness.
- Original approved copy and full translation archive in `docs/approved_source`.

## GitHub and Netlify

1. Put the **contents** of this folder at the root of a GitHub repository.
2. In Netlify, import the repository with **no build command** and **publish directory `site`** (as in `netlify.toml`).
3. Deploy a preview and verify `/es/`, `/ca/`, `/en/`, `/hy/`. Do NOT make production public until launch blockers are resolved.

This is pure static HTML/CSS/JavaScript. No build framework, runtime dependencies, API keys or secrets are required. The original PNGs are preserved and optimized WebP images are already integrated; there are no deployment-time image-processing dependencies.

## Required before launch — important

1. **Photographs — COMPLETED:** all 17 approved PNG photo masters are saved in `docs/approved_source/original-images/` and optimized WebP versions are deployed in `site/assets/photos/`. Exact sizes and checksums are recorded in `docs/approved_source/PHOTO_ASSET_FINAL_REGISTER.csv`.
2. **Official logo — COMPLETED:** the original user-provided `TIAP_Logo_Con_Descriptor_Transparente.png` is archived in `docs/approved_source/` unchanged. The website uses a transparently trimmed version of that exact artwork at `site/assets/brand/tiap-logo.png`. Favicons are cropped from its infinity ribbon without redesigning the identity.
3. **Contact details:** set the verified address, email, phone, WhatsApp deep link, Instagram profile in `site/assets/js/site.js` under `CONTACT_DATA`; do not insert invented data.
4. **Legal:** replace localized placeholder routes `/[lang]/privacy/`, `/[lang]/legal-notice/`, `/[lang]/cookies/` with final legally reviewed information and actual legal business name, VAT/ID, data controller details, retention and tracking disclosures as relevant.
5. **Forms:** enable form submission in `site/assets/js/site.js` only after legal/privacy text is published and Netlify form notifications are configured. The `FORMS_ENABLED` switch defaults to `false` to prevent normal UI submissions while contact/legal details are incomplete. Keep the staging site access-restricted; client-side disabling is not a substitute for server-side access control.
6. **SEO release:** remove `noindex,nofollow` meta tags, update `robots.txt` to allow crawling, adjust any staging-only references, and regenerate sitemap if needed.
7. **Quality control:** review Armenian and specialist translated catalogue terms with a native editor. Some catalogue translations are intentionally condensed summaries of the original English entries; preserve all 237 IDs.

## Image paths

All 17 generated photo assets are integrated and referenced by HTML in optimized `.webp` format. Their approved original PNG masters remain in `docs/approved_source/original-images/` for future recropping. Header logo and favicon are integrated from the supplied approved asset.

## Language selector

**ES · CA · EN · HY** remains visible in the header on desktop and mobile, including the homepage. Switching language preserves the equivalent page route. Default landing language is Spanish at `/es/`.

## Test commands

Run `python3 verify_handoff.py` to check multilingual routes, entry counts, expected assets, and locale paths. The original logo and all photographs are integrated; remaining launch blockers are legal/contact/form release, live testing and SEO release.

## Locked naming

Public brand: **TIAP** (not INTEGRAL TIAP).
Official descriptor: **Trabajador IA Personalizado** (unchanged across languages).
Slogan: **La IA trabaja. Tú mantienes el control.**
No public pricing, no robot mascot imagery, no claims of guaranteed business outcomes.

## Handoff rules for a GitHub developer

- **Do not redesign the brand**, replace the approved logo, add a robot mascot, or rename TIAP to the former brand.
- The approved website copy lives in `docs/approved_source` and is rendered under `site/`. Keep all four locales and their six routes.
- The language buttons **ES / CA / EN / HY must remain visible on the homepage and all six pages**.
- Keep the 237 catalogue IDs stable and preserve feasibility, permission, and quality claims in all translations.
- Do not invent phone numbers, addresses, social profiles, legal details, prices, outcomes, or form submission confirmations.
- Complete and test all launch blockers before removing the search-engine restrictions.


## V2 corrections (28 November 2026)

See `docs/RELEASE_CORRECTIONS_V2.md` and `docs/RELEASE_V2_QA.txt`.
The full approved original TIAP logo is retained, and header uses a crop without its lower descriptor. Home and What Is TIAP begin with `TIAP — Trabajador IA Personalizado`. Contact/Study copy, legal language routing and confirmation-flow issues corrected. Forms and indexing stay disabled before approved legal/contact setup. Catalogue localized descriptions still need a full non-condensed translation review.


## V5 - Navigation / Homepage Update (28 Nov 2026)

- Catalogue: 5 groups -> 24 business areas -> 237 application titles; selecting an application opens its own full text. Mouse hover on desktop and tap on mobile. Right-side keyword search preserved.
- Homepage: only one Apply for a Study action (in hero). Other homepage calls to action link to How It Works, What TIAP Can Do, or Benefits for Business.
- On mobile only, four navigation buttons appear immediately below the header on the homepage: What Is TIAP?, How It Works, What TIAP Can Do, Benefits for Business.
- Other pages, contact forms, legal placeholders, approved photos, and branding remain unchanged.
- Staging safeguard: forms disabled; search engines blocked until business/legal details completed.

Upload the V5 update ZIP preserving paths and overwrite existing files; no need to reupload photos or documents.
