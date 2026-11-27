# Motion and overlay lifecycle

## Timing vocabulary

| Interaction | Duration | Motion |
|---|---|---|
| Color/hover | 150ms | Background, border, text only |
| Chevron | 180ms | Rotate 0 → 180deg |
| Menu enter | 180ms | Fade + -4px → 0 vertical offset |
| Menu exit | 120ms | Fade + 0 → -3px offset |
| Tab panel enter | 180ms | Fade + 3px → 0, on tab change only |
| Dialog enter/exit | 240ms | Fade + 12px offset; optional subtle scale |
| Mobile sheet enter/exit | 240ms | Translate from/to 100% below |
| Desktop sidebar collapse | 260ms | Width and main margin together |
| Mobile sidebar drawer | 280ms | Horizontal translate + scrim fade |

Main entry easing: `cubic-bezier(.22,.8,.24,1)`. Exit: `cubic-bezier(.4,0,1,1)`. Menus use `cubic-bezier(.2,.8,.2,1)` on entry and ease-in on exit.

Use `animation-fill-mode: both`. Otherwise an exiting element can briefly return to its opaque base style before unmounting. For a positioned menu, animate its inner content, not the outer wrapper whose transform belongs to the positioning engine.

## Positioned dropdown: the important failure mode

A Popper/Floating UI/Radix-style component first measures, positions, and then reveals the content. Some libraries temporarily inject inline `animation: none` before placement. A global `animation: ... !important` defeats this and can animate at the wrong location, flash, or restart after measurement.

Keep one authoritative animation declaration. Do not layer conflicting “force animation” overrides in multiple stylesheets. Preserve the library's inline style and positioned state. Give content its own tiny translate/fade; avoid scaling option text, which can visibly resample while measurements change on mobile.

When using Radix-like `data-state` attributes, the CSS recipe is:

```css
.select-popup[data-state="open"] {
  animation: cd-control-in 180ms cubic-bezier(.2,.8,.2,1) both;
}
.select-popup[data-state="closed"] {
  animation: cd-control-out 120ms ease-in both;
  pointer-events: none;
}
```

Do not add `!important` to those animation declarations. Map the bundled stylesheet's `cd-popup` class onto the primitive's content if reusing it.

Use the library's trigger-width and available-height variables for menu sizing. Portal into a layer above the modal without changing its anchor transform. Long options scroll inside the menu. Restore focus with the primitive's supported mechanism; avoid a second competing global focus trap.

## Closing is a state, not an immediate unmount

For a modal, keep an explicit state such as `open → closing → closed`. Opening/closing interactions stay controlled by the user, while the rendered element remains mounted during exit.

1. Mark the closing overlay non-interactive (`inert`, `aria-hidden`, and no pointer events as appropriate). Cancel callbacks/work that would update a previous screen.
2. Run the closing animation. Keep body scroll lock and background isolation until it finishes.
3. On the overlay's own animation-end, unmount/close it and release the lock. Do not react to a descendant menu's animation-end. Include a bounded timeout fallback for interrupted/cancelled animations.
4. Restore focus to a connected, relevant opener with `preventScroll`. For nested overlays, restore into the remaining active overlay, not behind it.
5. Handle reopening during exit by cancelling stale cleanup. A stale timer must not close the newly opened dialog.

Use the project's tested presence primitive if available. Do not hand-build another presence layer merely to follow this example.

The bundled preview uses native `<dialog>` with `showModal()` for modal semantics, a retained closing attribute, animation-end cleanup, and a timeout fallback. It is a small behavior reference, not a replacement for a production primitive in every framework.

## Mobile sheet

Anchor to the bottom, use `100dvh` constraints, leave room for the safe area, and give the body its own scroll region. Header/footer remain usable while the body scrolls. Use 20px top corners. Translation is relative to the sheet, not a short fixed pixel distance. The backdrop fades independently.

Avoid toggling `display:none` before the exit animation. Avoid re-keying the sheet because a form field changes, or replaying its enter animation on each query result.

## Sidebar and account dropdown

Keep the desktop sidebar and main offset on the same duration/easing. Use horizontal transforms on mobile; moving the document margin at that breakpoint makes the entire page jump. The scrim should disappear only after its opacity transition, and should not intercept touches when closed.

Account-menu enter/exit follows the compact-menu timing. Theme selection should change theme once, not toggle it on both pointerdown and click. Preserve menu state while a radio option updates. Keep initial theme application before first paint to avoid a separate theme flash.

## Reduced motion

Use a short opacity transition (about 80–100ms) and no large translation/scale. Keep visual acknowledgement and exit retention. Respect an explicit “motion off” preference. Do not override reduced motion to force full slides. The bundled stylesheet centralizes shorter timings so JavaScript fallbacks can use the computed duration.

## Flicker triage

When a menu blinks, check these before adding CSS:

- A positioned content animation is forced with `!important`.
- No `both`/`forwards` fill on exit; content becomes visible before removal.
- A query's loading branch unmounts the parent panel or sheet.
- A key depends on the selected value, filter, timestamp, or request version.
- Option changes trigger a form submit because a trigger lacks `type="button"`.
- `onPointerDown`, `onTouchEnd`, and `onClick` each toggle the same state.
- Two focus managers repeatedly pull focus between a dialog, popup, or scanner.
- Body scroll locking changes page width, or the virtual keyboard moves the anchor.
- A `transition: all` catches height, width, or anchor position updates.
- Polling replaces/re-animates content instead of updating stable nodes.

Verify the actual open → choose → close sequence, including a menu nested inside a mobile sheet. A still screenshot alone does not establish that an animation is stable.
