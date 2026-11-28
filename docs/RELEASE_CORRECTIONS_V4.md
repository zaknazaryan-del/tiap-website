# TIAP.es V4 — Business-area browse menu reliability

The catalogue page now uses a native, two-level browser menu. A click on `Browse business areas` opens five primary groups without relying on JavaScript. On desktop, hovering over a group opens its list of subcategories (24 total); on touch screens, tapping the group opens its subcategories vertically. The previous desktop hover gap has been closed so the submenu stays visible while moving the cursor from a group to its subcategories. A click on a subcategory filters the 237 applications while preserving combined keyword search on the right. `All applications in this group` and `All business areas` reset to the proper filter scope. Clear filters resets both menus and the search.

The catalogue pages explicitly load `/assets/css/site.v4.css` and `/assets/js/site.v4.js`, bypassing stale cached V3 assets. The other pages, photographs, logo, forms, and translations are not changed.

Upload the **contents** of the update ZIP to the repo root, preserving paths. Do not upload the ZIP as a file. Commit to main; Netlify rebuilds automatically. Refresh the browser afterward. Forms remain disabled while contact/legal information is pending.
