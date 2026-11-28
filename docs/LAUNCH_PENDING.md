# TIAP.es — items still required to launch publicly

**Asset integration is COMPLETE.** The site is a deployable four-language preview, not production release.

1. Fill in verified TIAP business address, email, phone, WhatsApp and Instagram in `site/assets/js/site.js` -> `CONTACT_DATA`. Do not invent details.
2. Write and legally review the actual controller/legal notice, privacy policy, cookie policy and retention terms (all four languages). All current legal routes are explicitly labeled placeholders.
3. Configure and test Netlify Forms, including form routing, spam controls and notifications; after publishing the privacy information change `FORMS_ENABLED` to `true`. IMPORTANT: test both paths with real Netlify POST and confirmation redirects, since there is no live backend in a static check.
4. Review the Spanish/Catalan/Armenian copy with qualified native speakers; 237 application entries per language are present, but localized summaries may be more concise than full English source.
5. Test across desktop/mobile browsers; review contrast, accessible focus and the catalog search with a physical keyboard and screen reader.
6. Remove `noindex,nofollow` and staging robots restrictions only when the production site is ready. Set verified canonical hosting and optionally add sitemap.
7. Verify deployment with Netlify preview and custom domain `tiap.es`; do not launch merely because the preview builds.

**Do not** change the approved TIAP identity, brand descriptor `Trabajador IA Personalizado`, six-page IA, study feasibility logic, four-language selector, or the submitted photographs without explicit approval.
