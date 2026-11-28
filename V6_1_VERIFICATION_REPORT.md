# TIAP V6.1 — Two minor website corrections

Base: TIAP V6 (no redesign).

1. Standardized the outdated main invitation on Contact pages and on Legal Notice / Privacy / Cookies navigation CTAs in all 4 languages. Internal `#apply-for-study` anchors and Netlify form names are intentionally unchanged.
   - EN: Discuss Your Business Needs
   - ES: Hablemos de las necesidades de tu empresa
   - CA: Parlem de les necessitats de la teva empresa
   - HY: Քննարկենք ձեր բիզնեսի կարիքները
   - The word Study remains in copy referring to the subsequent feasibility study and in study-form labels/internal IDs.
2. Benefits pages: moved existing seventh card to the end of the grid. Cards now display in order 1, 2, 3, 4, 5, 6, 7 in all 4 languages without changing any benefit text or card icon.

## Verification

- 36 HTML pages (6 business pages + 3 legal placeholders, in each of 4 languages) inspected.
- 1112 internal links resolve (including fragment checks where applicable).
- 7 benefit cards per language, with original content unchanged and numbering 1–7.
- All 4 language header/mobile CTAs have the required wording and lead to the original `/contact/#apply-for-study` target.
- The only changed website files are 20 HTML files: 4 Contact, 4 Benefits, and 12 legal pages.
- Original CSS, JavaScript, 237-application catalogue per language, images, branding and other 16 page files unchanged byte-for-byte.
- Both forms still disabled, and robots `noindex,nofollow` remains on all pages.
- Automated/static verification only. Live mobile/desktop browser and Netlify deployment must be checked after GitHub update.

## How to deploy

Unzip the UPDATE_ONLY archive and upload its `site/` folder contents to GitHub at the same paths, replacing the existing files. Commit to `main`. With your Netlify/GitHub integration, Netlify should update the preview automatically. Do not copy the V6.1 zip itself into the repository.

Suggested commit: `TIAP V6.1 - Standardize contact CTA and correct benefits order`

This update is based on the V6 source package. Make sure V6 was committed before uploading V6.1, otherwise the V6.1 patch will also overwrite the earlier versions of these 20 pages.
