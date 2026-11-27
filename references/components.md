# Components and behavior

## Navigation and account menu

Group sidebar destinations under short muted captions; one line icon family, 18px, with consistent stroke weight. Use actual links for navigation and `aria-current="page"`. Keep role-specific menus focused on what that account can do. Do not expose inaccessible pages merely to fill a sidebar.

The account menu contains identity, theme selection, relevant account actions, and sign-out. It has open/close motion, Escape support, outside dismissal, predictable arrow-key behavior, and focus restoration. Do not duplicate the same account action in multiple nearby places without a reason.

## Page head and actions

Place the title and short description together. Keep a single primary action; supporting actions use neutral pills or plain links. On mobile, let the title/action group wrap deliberately; preserve compact pairs within one row when they fit. Do not spread a segmented mode selector and its primary toggle into unrelated vertical corners.

## Panels, summaries, and charts

Use four metrics only when there are four useful values. A primary number needs a clear label and optional explanation, not a pastel number badge. Use charts for composition, comparison, and trends; expose values in text or an accessible equivalent. Charts should answer a specific product question, not occupy an empty dashboard card.

Quick actions should take the user directly to a useful task. Recent activity is appropriate when changes themselves matter. Do not add both merely because a template has space.

## Tables

- Give rows readable primary text and a subdued second line only when helpful. Right-align row actions and numeric comparisons where appropriate.
- Use minimal horizontal separators, quiet header text, consistent cell padding, and tabular numerals for counts.
- Support loading, empty, no-results, pending update, and error states. Distinguish an empty collection from filters with no matching data.
- Preserve the populated table during a filter/query transition. Keep the new filter visible, mark the region busy, and prevent stale destructive selections from applying to a different dataset. Avoid dimming the whole region on each update: repeated opacity changes also look like blinking.
- Reset the page when the filter changes; do not reset document scroll. A direct user navigation may have its own scroll behavior.
- Default page size 10, with 10 / 25 / 50 / 100 / All when the data source can support it. On a large server dataset, implement All deliberately or explain the supported limit.
- Define selection semantics explicitly. A header checkbox normally selects the current page; offer “select all matching results” separately if supported. Show selected count and clear action. Never imply that twenty loaded rows are the complete matching dataset.
- Place bulk actions next to the table they affect. A separate bulk-management page is unnecessary unless the task genuinely spans multiple resources.
- Keep a table's horizontal overflow inside a labelled region. A wide table must not widen the entire mobile page.

## Filters and custom selects

Use one padded toolbar. Search and compact filters align on their centers. Avoid a lone label above one filter while adjacent controls sit on the row baseline. A full form field can use a top label; a compact toolbar control can use an accessible name with its visible current value.

Separate distinct concepts with clear short labels. A scope level and a specific role, for example, should not share nearly identical wording. Only enable dependent filters after enough context is selected; clear invalid child values when the parent changes.

Short select triggers fit their value plus a small gap and chevron. The menu is at least trigger width, with a constrained viewport, readable full options, selected checkmark, keyboard navigation, and touch-sized choices. Place the arrow about 10px inside the right edge. Support long values without covering the arrow.

Prefer an established accessible select/popover primitive in the current stack. Style its portal as well as the trigger. Keep the floating menu in the correct layer above sheets. Do not use a white native option popup with gray-on-white unreadable text in a dark theme; where native selects remain, test the platform's actual rendering.

Multi-select: use labelled checkboxes, a stable selected summary, optional clear/apply controls, and an independently scrollable options region. Keep the menu open between selections; debounce expensive filtering or apply the batch explicitly. Avoid fetch-triggered unmounts or changing the popup's key after every check.

Date: provide a styled trigger and calendar with selected/today/month states, a clear field label, keyboard access, and an appropriate empty state. A calendar inside a mobile sheet must remain visible above the keyboard; avoid forcing its positioning wrapper to a contradictory fixed transform.

## Forms

Two balanced columns on desktop, one column on narrow screens; all fields align at the same top edge. Keep labels close to their fields. Full-width descriptions and action footers span the grid. Show useful inline errors near the field and keep valid input when submission fails.

Use correct input types and autocomplete. Login stays focused: identity, password, remember-me where supported, and one submit action. Do not add decorative story columns that reduce the form's clarity.

Saving shows one pending state and preserves the form. Success feedback is concise. Do not place implementation details into product copy. Keep status, time, and numbers in the user's locale; operational timestamps generally need hours and minutes, not seconds.

## Tabs

Use a neutral segmented control for switching a small number of peer modes. Use an underline tab row for multiple views inside a content panel. Both require selected semantics, keyboard support, and an associated panel. Keep motion subtle and animate a view transition only when the selected view changes; do not replay its animation on a polling refresh.

The active underline is 2px and neutral. Do not use green on every selected element. For mobile, allow a tab row to scroll without clipping the active indicator or moving a related action button to a separate, arbitrary row.

## Dialogs and mobile sheets

Use a dialog for focused editing/confirmation. Use a smaller confirmation for consequential actions, naming the item/count and result. The submit action is explicit (“Delete 3 records”, “Save changes”); cancel remains easy to find. Avoid the browser's default `alert()`/`confirm()` for application flow.

Desktop dialogs are centered; mobile dialogs become bottom sheets. Include a clear title, close control, scrollable body, and stable footer. Stack at most a necessary nested popup, not multiple full-screen dialogs for a simple workflow. Read [motion-and-overlays.md](motion-and-overlays.md) before implementation.

## Status, feedback, and states

```html
<span class="cd-status" data-tone="success"><i aria-hidden="true"></i>Active</span>
```

Status uses text plus a 5–6px solid dot. Normal counts are plain numerals; they are not colored pills. A colored background can serve a selected interactive control or a genuinely important alert; it is not a default badge recipe.

Use toasts for brief confirmations, inline messages for actionable failures, and `role="status"`/appropriate live announcements for asynchronous feedback. Never hide a failed action behind an optimistic toast.

## Product-specific workflows

Borrow the presentation, not unrelated business rules. Scanner focus handling, QR dimensions, audio feedback, profile fields, and export formats depend on the actual product. If a scanner is present, overlays and editing fields must temporarily own focus; closing them restores scanner readiness without fighting the dropdown's own focus management. If sound exists, mute must stop active/queued feedback and audio must not block network work.
