# Xgo Shopping Hub — Temu-style edition — v1000.0

A NEW separate app variant. It does **not** overwrite the original Xgo Shopping Hub (`../xgo-shopping-hub/`), which is unchanged.

Joel asked: "Can you make an app look like temu for this" — for the Top 50 shopping apps.

## Design

Temu-STYLE only — layout inspiration from marketplace apps, original Xgo code throughout:

- Bright orange header, search bar front and centre
- Category chips, product-style grid cards for the 50 apps
- Deal-style badges (honest rank tiers: No. 1 pick / Top 3 / Top 10 / Top 25 / Top 50 — no invented prices or deals)
- Bottom navigation (Home / Favourites / Compare / About)

No Temu name, logo, branding, text, images or assets are copied. The only mention is the plain note shown in the header and footer: "Temu-style layout, inspired by marketplace apps, not affiliated with Temu".

## Contents

All 50 top shopping apps in rank order 1–50, text names only, no logos, each with rank, name, category and a short description:

1 TEMU, 2 SHEIN, 3 amazon, 4 shop, 5 AliExpress, 6 Vinted, 7 Klarna, 8 Alibaba.com, 9 Walmart, 10 whatnot, 11 ebay, 12 Etsy, 13 Lidl, 14 Nike, 15 Capital One, 16 IKEA, 17 Target, 18 Costco, 19 DHgate.com, 20 Zara, 21 depop, 22 H&M, 23 zalando, 24 afterpay, 25 fetch, 26 sam's club, 27 adidas, 28 wayfair, 29 Poshmark, 30 OfferUp, 31 Hacoo, 32 Home Depot, 33 affirm, 34 Best Buy, 35 StockX, 36 Bath & Body Works, 37 Sephora, 38 Lowe's, 39 Walgreens, 40 JD, 41 Dollar General, 42 Back Market, 43 Ulta, 44 Decathlon, 45 Groupon, 46 Dick's Sporting Goods, 47 Payback, 48 GOAT, 49 REWE, 50 ASOS.

Categories are Xgo's plain-English groupings (Marketplace, Fashion, Grocery, Grocery & General, Electronics, Beauty, Home, Second-hand, Payments, Savings, Sport, Handmade & Vintage), taken from the original Shopping Hub directory. Rankings are a snapshot from the Business of Apps Top 50 chart Joel shared (based on app installs in Tier-1 West countries), not a live chart.

## Features

- **Search** — by app name, category or description, with a Clear button
- **Category filter** — chips with per-category counts
- **Sort** — by rank (1–50) or by name (A–Z)
- **Favourites** — heart any app; saved in this browser only (`xgo_shopping_hub_temu_favs_v1`), with a favourites-only view and counts in the header toggle and bottom nav
- **Tap for detail** — a sheet with rank, category, badge and description; favourite / compare from the sheet; closes with Escape and returns focus
- **Compare up to 3** — from cards or the detail sheet; a tray above the bottom nav shows the picks, and the compare sheet shows rank, category, description and badge side by side, with per-app Remove buttons; a 4th pick is blocked with a message
- **Bottom nav** — Home (reset + top), Favourites, Compare, About
- **Accessibility** — skip link, keyboard-operable cards (Enter/Space), `aria-pressed` on chips/favourites/compare, `aria-live` result count, reduced-motion support

## Honest limits

Directory only. No prices, stock, checkout, real Temu products or prices, and no store links — no URLs are included at all, so nothing is invented or guessed. Not affiliated with Temu or any listed app. No brand logos or brand assets are shown; app names appear as text only, with a coloured initial tile. Single file, works offline: no fetch, XHR, WebSocket, external resources, images or web fonts.

## Files

- `index.html` — the whole app, single file. Open it in a browser.
- `test.js` — jsdom regression tests (see Test below).
- `README.md` — this file.

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODEOWNERS` · `CODE_OF_CONDUCT.md` · `CONTRIBUTING.md` · `LICENSE` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Test

Run: `node test.js` (jsdom is loaded from `/tmp/ned-slim-test/node_modules/jsdom` if it is not installed locally; `npm install jsdom` once also works).

Re-tested 14 Dec 2026: **16/16 jsdom checks pass, 0 JS errors** — exact 1–50 name/order match, 50 cards, search, category filter, rank/name sort, detail for #50 ASOS, Escape close, favourites add/remove/persist, compare cap at 3 with 4th blocked, compare sheet with 2 apps, bottom-nav Favourites filter, disclaimer note, no external resources / no URLs / no fetch-XHR-WebSocket, `node --check` PASS on the extracted inline script. Nothing published to GitHub or a payment checkout.

Subscription: A$20/month via the official Stripe checkout in this package. Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.


## New specifications (28 Dec 2026) — v1000.0

Local upgrade to the Xgo new specifications; not published/pushed in this run. Separate and single-purpose.

- **Version:** v1000.0, shown in the app and page title.
- **Navigation:** left-hand scrolling icon rail; every rail button works (Top, the main sections, and Help/limits).
- **Phone-first:** responsive layout checked for no horizontal overflow at 390px wide; everything stays in line.
- **Honest demo limits:** Temu-style layout demo/directory only — not affiliated with Temu, not a shop, no checkout, prices or live stock; separate from the original Xgo Shopping Hub.
- **Local / privacy:** Favourites/compare choices stay in this browser on this device (localStorage); no network calls, logos or shop links.
- **How to use:** open `index.html` in a browser, use the left icon rail to jump between sections, and read the Help/limits note at the top. Run `node test.js` for the test suite.
- **Guide/promo:** step-by-step guide (`guide.png`) and promo video (`promo.mp4`) are referenced where they exist in the GitHub package; they are not added locally in this run.
- **Licence / permission rules:** All Rights Reserved © Joel Garland / Xgo (see `LICENSE`). Ask first / open an issue before coding, pull request only, at least 1 approval, and moelzy merges.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Shopping Hub Temu Style uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: It does not overwrite the original Xgo Shopping Hub (../xgo-shopping-hub/), which is unchanged.
