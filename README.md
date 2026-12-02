# Rogues Gallery Web Userscript

<img width="3714" height="2182" alt="CleanShot 2026-12-02 at 12 59 17 PM@2x" src="https://github.com/user-attachments/assets/ca26621d-5b14-4fba-a8c1-42d2747912b8" />

A userscript for [roguesgallerytx.com](https://roguesgallerytx.com) that:

- switches the whole site to a shadcn/ui-style dark theme
- cleans up the embedded **Manage Comics** pages (subscriptions, comic detail, upcoming issues): tighter header, readable tables, decision info (price, dates, subscribe) above the synopsis, and card layouts on mobile
- adds a lightbox: click any comic cover to view it full size

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
   In recent Chrome versions, open the extension's **Details** page and turn on **Allow User Scripts**.
2. Build the script (below), then open `dist/rogues-gallery.user.js` in the extension's editor, or drag the file into the browser to get the install prompt.
3. Always verify the contents of a tamper/violentmonkey script as they can run JavaScript on your pages.

## Develop

```bash
npm install
npm run dev     # serves a dev userscript that reloads from source
npm run build   # type-checks and writes dist/rogues-gallery.user.js
```

The Manage Comics markup can't be changed, so most layout fixes work by targeting its existing classes and structure with `:has()`, grid and flex `order`. Stability is unknown at this time, but don't be afraid to make changes as needed.
