# Play Staples Shopify Online Store 2.0 Integration

This folder connects the responsive React storefront (`src/`) to Shopify Online Store 2.0 so merchants can edit colors, typography copy, section headings, contact details, delivery terms, and product checkout links directly in the Shopify Theme Editor.

## Included Files

- `shopify/config/settings_schema.json` appends global Theme Settings for brand colors (`--ps-paper`, `--ps-ink`, `--ps-accent-yellow`, `--ps-accent-red`, `--ps-muted-ink`), Shopify storefront checkout URL, currency symbol, marquee announcement copy, and workshop contact details.
- `shopify/sections/playstaples-app.liquid` mounts `<div id="root"></div>`, emits `<script type="application/json" id="shopify-theme-settings">`, maps Shopify collection product handles to `variantMap`, and exposes editable section settings and Philosophy Pillar blocks in the Theme Editor.

## How Runtime Theme Editing Works

1. Build the bundle locally with:
   ```powershell
   npm.cmd run build
   ```
2. Copy the compiled JavaScript and CSS files from `dist/assets/` into your Shopify theme's `assets/` folder (or upload them in the Shopify Code Editor and enter their filenames in the `Play Staples Storefront` section settings).
3. Copy `shopify/config/settings_schema.json` keys into your Shopify theme's `config/settings_schema.json` and copy `shopify/sections/playstaples-app.liquid` to `sections/playstaples-app.liquid`.
4. Add `playstaples-app` to a Shopify Online Store 2.0 template (for example `templates/index.json`) and assign your catalog collection so every product handle matches its Shopify variant ID.
5. Open the Shopify Theme Editor and update settings or Philosophy Pillar blocks. `src/config/ThemeContext.tsx` reads `#shopify-theme-settings` on load and listens for `shopify:section:load` and `shopify:section:select` events for live editor updates without recompiling React.

## Checkout Links

When `variantMap` maps a product ID (such as `kaali-peeli`, `konkan-ghats`, or `ansh-kumar-car-01-1-1`) to a Shopify numeric variant ID, clicking checkout in `CartDrawer.tsx` redirects to:

`https://<your-store>/cart/<variant_id>:<quantity>,...`

When `variantMap` has no matching Shopify variant ID (for example during standalone local preview), checkout shows the built-in studio order summary state.
