# Verification against the visible interface

## Scenarios

Check the following in the product's available browser/test environment. Use existing tooling; no particular browser automation vendor is required by this skill.

| Scenario | Observable result |
|---|---|
| Desktop, expanded/collapsed sidebar | Labels/icons align; main content follows the rail smoothly |
| 360px and 390px viewport | No document-level horizontal overflow; controls and actions remain usable |
| Around 760px | Navigation changes once; no duplicate desktop/mobile controls or hidden focus targets |
| Mobile drawer open/close | Smooth slide both ways; background isolated; focus returns after close |
| Select with long options | Entire option readable; checkmark/chevron not overlapped; scroll stays inside popup |
| Single-select open → choose → close | Choice persists; popup does not flash/reopen; page scroll stays put |
| Multi-select three choices | All remain checked; popup stays open; query does not remount the menu |
| Select inside sheet | Popup stays above sheet; selection does not close/restart the parent sheet |
| Date inside sheet, small height | Calendar and dismissal reachable; keyboard does not hide actions |
| Filter while table refreshes | Previous rows remain stable with busy state; no whole-region flicker |
| Pagination and selection | Counts match semantics; stale selection cannot delete a new filter's results |
| Modal pending/error/cancel/reopen | One request; no lost input; closing timer cannot close a reopened dialog |
| Light/dark/system themes | No brand-tinted dark canvas; text and menu options remain readable |
| Keyboard only | Visible focus; Escape; correct arrows/Tab; no hidden focus traps |
| Reduced motion | Short fade instead of a large slide; closing lifecycle still completes |
| Empty/loading/error | Clear recovery/action, no decorative filler, no misleading success |

## Visual checks

Inspect a complete page at desktop and mobile, plus at least one floating menu and an open sheet. Compare typography, density, spacing, control widths, and action placement. Check that icons share stroke/size, green fills have white labels, and status/count displays avoid pale badge backgrounds.

Confirm that text contrast is sufficient for the actual token pairs. The included action/accent separation is a baseline; changing a brand or compositing colors changes the result. Disabled controls are distinct from normal secondary copy.

If measuring overflow, compare document scroll width to client width. Table-local overflow can be intentional. Check the virtual keyboard and a physical mobile browser when available; desktop viewport emulation does not prove touch/keyboard behavior on Android or iOS.

## Runtime checks

Run the project's build/type checks after meaningful code changes and relevant behavior tests. Prefer tests of retained state, meaningful actions, selection semantics, cancellation, and focus restoration. Avoid snapshots or assertions that merely duplicate class names and CSS declarations.

The starter preview has no production backend. Its filters, dialogs, theme, pagination, and navigation are examples. Do not report those as tests of another application's API or authorization.

## Report

State the concrete visual/interaction changes, the checks actually performed, and material limits. Keep untested physical devices or unavailable workflows explicit. Do not describe a local preview as a deployed site, or a written skill as tested across every AI provider.
