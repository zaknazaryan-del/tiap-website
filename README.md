# TIAP.es — V6 Improvement Handoff (preview update)

**Source:** Existing V5 multilingual static website. This is an additive/refinement update, **not a redesign**.

## Files
- `site/` — deploy with Netlify publish directory `site`; build command empty.
- `docs/ENGLISH_MASTER_V6_FOR_APPROVAL.md` — revised complete English website body content for textual review.
- `docs/V6_CHANGELOG_AND_QA.md` — exact changes, checks, unresolved blockers.

## Business decisions respected
- Brand and product TIAP; descriptor **Trabajador IA Personalizado** unchanged; original infinity logo and photos retained.
- One TIAP = one coherent profession/job, irrespective of individual tasks, monthly volume or geography.
- Initial conversation normally around ten minutes; technical feasibility and business value assessed **before presenting suitable TIAP proposals**.
- The technical team validates a *refinement within the selected proposed job* before signing; this does not reopen basic feasibility for an unrelated job.
- Manager specifies work, quality and approvals; external actions require approval by default; only explicitly authorized work runs automatically.
- No public prices, guarantees of sales or savings, fabricated deployments, robot mascot or invented legal/contact information.

## Publication status
**NOT cleared for live production launch.** Contact and legal details unfinished; both forms disabled; robots.txt and page noindex restrictions remain. The 237 non-English catalogue descriptions remain condensed versus the detailed English source and need fuller translation and native proofreading. This update does not modify the business domain DNS or Netlify settings.

## Deployment
1. Keep a recoverable GitHub checkpoint of V5.
2. Upload the contents of the V6 update ZIP, keeping the folder paths and replacing files with identical paths.
3. Commit to `main` and verify the Netlify deploy on its preview URL in all four languages.
4. Check catalogue hover/touch functionality, mobile shortcuts, CTA, images, legal pages and form disabled state before accepting V6.

The full V6 ZIP can also be used for a fresh checkout. No external build dependencies.
