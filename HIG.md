# HIG Notes

Why sws-ui looks and behaves the way it does. Each rule cites the printed page in Apple's *Macintosh Human Interface Guidelines* (1992), via the distilled digests in [apple-hig-1992](https://github.com/saywebsolutions/apple-hig-1992).

To look up any rule here, or review your own pages against the whole book, install the [hig-1992 MCP server](https://github.com/saywebsolutions/apple-hig-1992#2-mcp-server-mcp) and ask Claude.

The book is about 1992 Macintosh software, not web pages. Where a rule is translated to the web, the **Applied** column says how, and that translation is ours, not the book's.

## Principles

| HIG says | Page | Applied |
|---|---|---|
| Be consistent with platform standards and people's expectations | 8 | Bootstrap 3 class names, so existing markup and habits carry over. System font stack, so text matches each platform. |
| Make actions forgiving; warn before irretrievable loss | 10 | A click outside a modal does nothing. Caution alerts are for possible loss. |
| Dim unavailable actions rather than removing them | 11 | Disabled buttons, nav items, menu items, pagination and checkboxes stay in place, dimmed. |
| Aesthetic integrity: simple graphics, few elements | 11 | One accent color, one radius, one spacing scale, no gradients, flat surfaces. |
| Give a mouse method and a keyboard method | 25 | Native controls throughout. Visible `:focus-visible` ring. Modal and dropdown close with Escape. |
| Don't convey important information by color alone | 25, 263 | Alerts carry distinct shapes (circle, triangle, octagon, check). Errors carry words and a ⚠ glyph. Table row states add a start bar. Labels carry words. |
| Let users choose colors | 25, 258 | Light and dark follow the visitor's setting; every color is a token a site can override. |

## Buttons

| HIG says | Page | Applied |
|---|---|---|
| Highlight a button while it's pressed | 205 | `:active` darkens the button. |
| On color screens, selection darkens rather than inverts | 260 | Pressed and active states darken. |
| The default button is the most likely action, unless that action is dangerous | 206 | `.btn-primary` marks the default action (the one Return triggers). Docs say one per form or dialog and never on a destructive action. The book's 3-pixel ring is Mac-specific; a filled button marks it here. |
| Keep buttons that can lose data apart from safe ones | 201 | `.btn-danger` is red words on a plain button, so it can't be mistaken for the default. `.pull-left` in a modal footer or `.btn-toolbar` separates it. |
| Name buttons with verbs, three words at most, title case | 206 | Guidance in the docs; CSS can't enforce it. |
| Ellipsis only when a button needs more input | 207 | Guidance in the docs. |
| Unavailable buttons appear dimmed | 207 | `opacity: 0.45`, not removed. |

## Dialogs and alerts

| HIG says | Page | Applied |
|---|---|---|
| Center a dialog horizontally, one-fifth of the free space above it | 150 | `.modal` uses `top: 20%` with `translateY(-20%)`, which puts exactly (viewport − height) / 5 above it. Verified in a browser. |
| Movable modal dialogs have no close box; they close by a button | 185–186 | Web modals are closest to movable modals, so `.modal` has no close box. |
| Action button lower right, Cancel to its left | 196 | `.modal-footer` and `.btn-toolbar` align buttons to the end; docs put the action last. |
| Map Escape to Cancel | 206 | Native `<dialog>`: Escape closes with no value, which reads as Cancel. |
| Return triggers the default button | 206 | The default button is the modal form's only submit button, so Return in any field triggers it. Other buttons are `type="button"` with `data-dismiss="modal"`. |
| Note, caution and stop alerts | 195–196 | `.alert-info` (note), `.alert-warning` (caution), `.alert-danger` (stop). |
| Messages say what went wrong, why, and what the user can do | 199, 310–311 | Docs examples follow it; `.help-block` sits under each field for the fix. |

## Controls and lists

| HIG says | Page | Applied |
|---|---|---|
| Users can click a radio button or checkbox label | 210 | `.radio label` and `.checkbox label` wrap the input. |
| Separate groups of radio buttons and checkboxes | 211–212 | Docs group them in `fieldset` + `legend`. |
| A checkbox label must imply its opposite, otherwise use radios | 212 | Guidance in the docs. |
| A pop-up menu is as wide open as closed, or wider | 89 | `.dropdown-menu` has `min-width: max(100%, 10rem)`. |
| Truncate long names in the middle, keeping the end | 221 | `.text-middle`, two spans: the first truncates, the second stays. |
| Pair icons with text labels | 228 | The navbar toggle says "Menu" beside its three bars. |
| When more than one element accepts typing, show which one does | 198 | One focus indicator, keyboard-visible. |

## Color

| HIG says | Page | Applied |
|---|---|---|
| Use as few colors as possible | 264 | One accent plus three status colors, each with a tint. |
| Colors look best against neutral gray | 265 | Surfaces are neutral grays, no tinted backgrounds. |
| Avoid light blue for text and thin lines | 265 | The light-mode accent is a deep blue (`#1f53c4`). Dark mode uses a lighter blue because it must contrast with a dark background; the build check holds it above 4.5:1. |
| Small areas make color hard to see | 265 | Status meaning never rests on a small colored mark alone. |

## Not from the HIG

These choices are ours, not the book's: 16px base text, the 4px spacing scale, WCAG AA contrast targets (4.5:1 text, 3:1 control borders and focus), `prefers-reduced-motion` support, and Bootstrap 3's breakpoints.
