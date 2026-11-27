# Design system

## Visual hierarchy

Use a light page canvas with slightly more defined panels, and a dark canvas with lighter charcoal panels. Brand color identifies selected actions, progress, and meaningful status. Most text, icons, tabs, and navigation remain neutral.

Prefer space and a single border to a shadow. Shadows belong mainly on floating menus. Give a page one clear title, a short optional description, and an action group. Put dense data inside panels. Do not pad an operational dashboard as though it were a marketing landing page.

## Canonical tokens

`assets/calm-dashboard.css` is the executable source of these values. Set `data-theme="light"` or `data-theme="dark"` on the HTML element before first paint. Without an attribute, the included CSS follows the operating system preference. Persist explicit user choice in the product's existing preference store.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--cd-bg` | `#fbfbfb` | `#161616` | Page |
| `--cd-surface` | `#ffffff` | `#1c1c1c` | Panel, menu, dialog |
| `--cd-sidebar` | `#ffffff` | `#111111` | Navigation |
| `--cd-surface-alt` | `#f5f5f5` | `#232323` | Inputs, secondary sections |
| `--cd-text` | `#252525` | `#e0e0e0` | Main text |
| `--cd-muted` | `#707070` | `#999999` | Supporting text |
| `--cd-line` | `#25252512` | `#ffffff0f` | Panel separator |
| `--cd-input-line` | `#e5e5e5` | `#363636` | Input edge |
| `--cd-brand` | `#16ab50` | `#22c65f` | Bright accent |
| `--cd-action` | `#12813b` | `#12813b` | Filled primary action |
| `--cd-on-action` | `#ffffff` | `#ffffff` | Primary label |
| `--cd-link` | `#12813b` | `#41cf77` | Accent text |

The action/accent split is deliberate: the reference application's bright green works well as an accent, while the deeper action fill keeps small white labels readable. Check contrast again when substituting a brand palette, including hover states. Do not switch the primary label to black just to preserve an excessively bright fill.

Semantic success, warning, and danger use solid indicators plus text. They are distinct from the configurable brand. Never rely only on color to communicate state.

## Type and spacing

| Element | Size / line height | Weight |
|---|---|---|
| Body | 14 / 21px | 400 |
| Page heading | 24 / 32px | 600 |
| Mobile page heading | 22 / 28px | 600 |
| Panel heading | 16 / 24px | 550–600 |
| Row name | 13–14 / 20px | 500 |
| Secondary/meta | 12–13 / 18–20px | 400 |
| Primary metric | 28–30 / 36px | 600 |
| Caption | 11–12 / 16–18px | 400 |

Use a 4px spacing rhythm: 4, 8, 12, 16, 20, 24, 32. Panel and toolbar padding is normally 20px desktop / 16px mobile. Main content has 24–32px desktop padding and 16px mobile padding. Separate related sections by 16–24px. Use real gaps, not blank elements or arbitrary margins that depend on label length.

Page title tracking may be about -0.45px. Keep ordinary text tracking close to normal. Use title-style capitalization for navigation and page titles, preserving the product's language conventions. Longer sentences remain sentence case.

## Shell

- Sidebar: 272px expanded, 64px collapsed, independently scrollable navigation. Brand row and top bar approximately 56px tall.
- Collapsed links keep accessible names and an available tooltip; a tooltip is not the accessible name.
- At around 760px, remove the desktop rail and use a drawer up to `min(322px, 85vw)`. Preserve labels. The modal drawer isolates the background and restores focus when closed.
- A small fixed mobile bottom navigation is optional when there are a few frequent destinations. Provide an understandable route to the full navigation. Avoid duplicating every sidebar item.
- The header keeps utilities only: menu toggle, help if meaningful, account. Put the page title in the page body once.
- Main grids use `minmax(0, 1fr)` and child `min-width: 0` so long content cannot force document overflow.

## Shape and density

- Buttons: 36px compact visual height; pill radius; 13px text; 8×14px padding. On touch layouts, make the hit target at least 44px, including icon actions.
- Toolbar selects: content width, 36px visual height, 8px label/chevron gap. Do not make a short sort filter hundreds of pixels wide.
- Form fields: 40px desktop / 44px touch, 14px radius, 9×14px padding; floating menus use 12px radius.
- Navigation items: 32–36px desktop, 44px touch. Active state is a neutral surface with a slightly stronger label, not a full green rectangle.
- Panels: 12px corners; one subtle edge. Dialog: 16px desktop. Mobile sheet: 20px top corners and a flat bottom edge.
- Avoid large empty areas inside a compact form, mismatched label stacks in a filter row, and unnecessary nested cards.

## Applying another brand

Change accent, link, action, hover, and focus tokens together. Keep backgrounds, typography, density, layout, and motion intact. Do not tint dark mode with the brand. Choose success/warning/error hues for meaning independently from the brand.

Use product-specific avatars only when the available data makes their meaning clear. Neutral initials are the fallback. If a product explicitly uses gender coloring, known male/female values can use blue `#2563eb` / pink `#db2777` with white initials; never infer that value from a name.
