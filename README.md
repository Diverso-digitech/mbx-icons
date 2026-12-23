# @mbx/icons

Outline icons drawn for the barber trade, shared by the MyBarber barber app,
client app, My Shop app, admin dashboard and website.

- 24 × 24 grid, stroke 1, round caps and joins, `currentColor`.
- 97 icons in five groups: tools of the trade, services, booking & schedule,
  money, MBX programs & people.
- Preview: [`docs/preview.html`](docs/preview.html) — search, size/stroke/colour
  controls, click to copy.

## Licence

Source-available, not open source. MBX's own apps use these icons freely;
**anyone else needs MBX's explicit written approval** before using, copying,
modifying or redistributing them. See [LICENSE](LICENSE) for the terms and
how to ask.

## Install

```bash
npm install github:Diverso-digitech/mbx-icons#v0.9.0
```

`dist/` is committed, so a git install needs no build step. Pin a tag; bump
the tag when icons change.

## Use

**Next.js (admin dashboard, website)** — same shape as lucide-react:

```tsx
import { Scissors, Deposit, MbxIcon } from '@mbx/icons/react';

<Scissors size={20} />                       // inherits CSS color
<Deposit size={16} color="var(--red)" />
<MbxIcon name={booking.statusIcon} size={18} />   // name is typed: MbxIconName
```

**Expo (barber, client, shop apps)** — needs `react-native-svg`, which all
three already have:

```tsx
import { Fade, MbxIcon } from '@mbx/icons/react-native';

<Fade size={24} color={colors.text} />       // pass color explicitly; there is no CSS to inherit
<MbxIcon name="walk-in" size={20} color={colors.muted} strokeWidth={2} />
```

Props on both: `name` (generic component only), `size`, `color`,
`strokeWidth` (grid units, default 1), `absoluteStrokeWidth` (keep the
stroke at N px whatever the size), plus any SVG prop.

**Motion (web only)** — a tiny brand-motion layer, the in-house answer to a
premium Lottie pack: pure CSS + inline SVG, no `lottie-web` runtime, no `.json`
payloads, nothing extra to licence.

```tsx
import { BarberPoleMotion, ScissorsSnip, ClipperBuzz } from '@mbx/icons/react/motion';

<BarberPoleMotion size={96} />                 // spinning pole — page / route loading
<ScissorsSnip size={28} />                     // snipping scissors — Book-button hover
<ClipperBuzz size={28} speed="140ms" />        // buzzing clipper — empty / tool states
```

Each component has no hooks and no event handlers, so it renders in a Server
Component and the animation runs entirely in CSS — effectively **zero shipped
JS**. One shared stylesheet is hoisted and de-duped by React 19's
`<style href precedence>` (older React degrades to a harmless inline tag), and
every animation pauses under `prefers-reduced-motion`. Retheme by setting
`--mbx-gold` / `--mbx-gold-2` / `--mbx-gold-deep` / `--mbx-cream` on any
ancestor; tune a loop with the `speed` prop. `size` is px (the pole's is its
height; the SVGs' is the side).

**Service categories** — every node of the admin taxonomy maps to an icon:

```tsx
import { categoryIcon, CATEGORY_ICONS } from '@mbx/icons';        // also re-exported from /react and /react-native

<MbxIcon name={categoryIcon(service.category.path)} />            // 'hair/braids/box-braids' → 'box-braids'
categoryIcon('hair/braids/some-new-node')                         // → 'braids' (nearest ancestor)
categoryIcon(null)                                                // → 'haircut' (fallback, overridable)
```

The map lives in `src/icons.mjs` next to the drawings and is checked at
build time, so a typo'd icon name fails the build rather than the app.

**Anything else** — raw assets:

```html
<svg width="24" height="24"><use href="/sprite.svg#mbx-barber-pole"/></svg>
```

```js
import { svg, names, META } from '@mbx/icons';   // markup strings, e.g. for email or S3
import icons from '@mbx/icons/icons.json';        // manifest for a picker UI
```

Files: `@mbx/icons/svg/<name>.svg`, `@mbx/icons/sprite.svg`.

## Frosted family

Preview: [`docs/frosted.html`](docs/frosted.html). One illustration per
`service_categories` node: a gradient object behind a frosted plate, on a pale
ground, for 48 px and up — roundels, empty states, the website. The 24-grid
outline set stays the UI set.

```ts
import { frostedForCategory, svg, png } from '@mbx/icons/frosted';

frostedForCategory('hair/braids/box-braids')   // 'box-braids'
frostedForCategory('hair/braids/new-node')     // 'braids' (nearest ancestor), null if nothing matches
svg('beard-shave', 96)                          // standalone <svg> markup (web, admin, email)
png('pedicure', 2)                              // 'png/pedicure@2x.png' → @mbx/icons/frosted/png/pedicure@2x.png
```

Files: `@mbx/icons/frosted/svg/<name>.svg`, `@mbx/icons/frosted/png/<name>@{1x,2x,3x}.png`
(128 / 256 / 384 px, transparent), and `@mbx/icons/frosted/roundel/<name>@{1x,2x,3x}.png` —
the **roundel rendition**: the icon inset on its own pale disc, so it reads the same inside the
client app's gold ring on the dark theme as on a white card, and nothing is clipped by a circular
mask. Use the roundel files for category images; use the plain PNGs on light surfaces. The Expo apps and the category roundel
pipeline take the PNGs; the SVGs rely on filters (`feGaussianBlur`,
`feDropShadow`) that react-native-svg does not render.

Source: [`src/frosted.mjs`](src/frosted.mjs). Each entry is `back` (solid
markup using `url(#g)` / `url(#g2)`), `glass` (plate paths) and optional white
`detail`. PNGs are rendered by the optional dev dependency `sharp`.

## 3D family

Preview: [`docs/3d.html`](docs/3d.html). Realistic 3D pictures of the services,
for 40 px and up: category tiles, the website, empty states. This family
replaces the frosted one, with the same 30 names.

```tsx
import haircut from '@mbx/icons/3d/webp/haircut.webp';   // web (Next.js), 272 px
import nails from '@mbx/icons/3d/png/nails@2x.png';       // apps, 128 / 256 / 384 px

import { names3d, icon3dForCategory } from '@mbx/icons/3d';
icon3dForCategory('hair/braids/new-node')     // 'braids' (nearest ancestor), null if nothing matches
```

In the Expo apps use the component, which brings its own pale ground:

```tsx
import { Mbx3dIcon, icon3dForCategory } from '@mbx/icons/3d/react-native';
<Mbx3dIcon name="haircut" size={44} radius={12} />   // a circle when radius is left out
```

`@mbx/icons/3d/roundel/<name>@{1x,2x,3x}.png` is the picture on its own pale disc.
The API uploads these as the category images.

Most objects are black, so always put them on a pale ground (`#eceded`), in the
dark theme too.

To add one, save the 640 px transparent render as `src/3d/<name>.png`, list it in
[`src/3d.mjs`](src/3d.mjs) and run `npm run build`.

## Adding or changing an icon

1. Edit [`src/icons.mjs`](src/icons.mjs). Reuse the primitives at the top
   (`BUST`, `HEAD_HIGH`, `CALENDAR`, `RING`, `BOTTLE`, `CAN`) so people,
   calendars and bottles stay one family.
2. Draw inside 2…22 on the 24 grid. Only `<path>`, `<circle>`, `<rect>`,
   `<line>`. Never set a colour; `fill="currentColor"` marks a deliberately
   solid piece (see `deposit`). A dot is a solid circle, r .9.
3. `npm run build`. It refuses duplicates, unknown categories, disallowed
   elements, hard-coded colours and coordinates off the grid.
4. Check `docs/preview.html` at 16 px and 48 px. It must still read at 16.
5. Commit `src/`, `dist/` and `docs/` together (`npm run check` fails if
   `dist/` is stale), tag a new version, bump the tag in each consumer.

## Naming

Names say what the icon *means* in the product, not what it draws:
`deposit` (a part-paid pie), `walk-in` (arrow into a door), `no-show`
(a dashed person). Tools are named after the tool.
