# Rogues Gallery userscript

A Tampermonkey / Violentmonkey userscript for [roguesgallerytx.com](https://roguesgallerytx.com) that:

- switches the whole site to a shadcn/ui-style dark theme (zinc palette, Geist font)
- cleans up the embedded **Manage Comics** pages (subscriptions, comic detail, upcoming issues): tighter header, readable tables, decision info (price, dates, subscribe) above the synopsis, and card layouts on mobile
- adds a lightbox: click any comic cover to view it full size, ← / → to step through covers, Esc to close

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
   In recent Chrome versions, open the extension's **Details** page and turn on **Allow User Scripts**.
2. Build the script (below), then open `dist/rogues-gallery.user.js` in the extension's editor, or drag the file into the browser to get the install prompt.

## Develop

```bash
npm install
npm run dev     # serves a dev userscript that reloads from source; install it once from the URL Vite prints
npm run build   # type-checks and writes dist/rogues-gallery.user.js
```

## Layout

```
src/
  main.ts                    entry: injects styles at document-start, starts the lightbox on Manage Comics pages
  styles/
    index.css                imports the modules below in cascade order
    tokens.css               shadcn color, radius and font variables
    site/theme.css           site-wide dark mode (overrides the Shapes theme's color-scheme vars)
    mc/                      Manage Comics, one file per area; each keeps its own mobile rules
      base.css               font, container, links, focus ring, grid gutter fix
      page-layout.css        hides the store hero on Manage Comics pages
      header.css             breadcrumb, search, sub-nav, page title
      controls.css           buttons, delete icon, qty input, selects
      tabs.css               My Subscriptions / Pulled / Billed / Shipping tabs
      subscriptions-table.css
      browse.css             publisher listings, pagination
      product-detail.css     comic detail layout, attributes, subscribe actions
      covers.css             variant covers grid
      upcoming-issues.css
      modal.css              subscribe / pre-order dialog
  lightbox/
    index.ts                 overlay, keyboard handling, focus trap
    covers.ts                which images count as covers, and their captions
    lightbox.css
```

The Manage Comics markup can't be changed, so most layout fixes work by targeting its existing classes and structure with `:has()`, grid and flex `order`. Expect to adjust selectors if Manage Comics changes their markup.
