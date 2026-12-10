# sws-ui

The Say Web Solutions design system. A small, plain-CSS take on Bootstrap 3: the same class names you already know, modern CSS underneath, and every design decision held to the 1992 *Macintosh Human Interface Guidelines*.

- **6.4 KB** gzipped CSS, **0.9 KB** gzipped optional JS, no dependencies
- Light and dark themes from one set of tokens
- Every text color pair checked for WCAG AA contrast at build time
- Each rule's reasoning, with HIG page cites, in [HIG.md](HIG.md)
- A companion MCP server checks your own pages against the same guidelines ([below](#check-your-pages-against-the-hig))

Live reference: https://saywebsolutions.github.io/sws-ui/

## Use

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/saywebsolutions/sws-ui@v0.1.0/dist/sws.min.css">
<!-- Only if you use the navbar menu, modals, tabs, dismissible alerts or dropdowns -->
<script src="https://cdn.jsdelivr.net/gh/saywebsolutions/sws-ui@v0.1.0/dist/sws.js" defer></script>
```

Or copy `dist/` into your site.

## Theme

Every color is a `light-dark()` pair on `:root`. Override any token:

```css
:root {
  --sws-accent: light-dark(#0b6e4f, #6fd3b0);
  --sws-radius: 4px;
}
```

The visitor's system setting picks light or dark. Force one with `<html data-theme="light">` or `"dark"`.

## What's in it

| Area | Classes |
|---|---|
| Grid | `container` `container-fluid` `row` `col-{xs,sm,md,lg}-{1-12}` `col-*-offset-*` |
| Type | `h1`–`h6` `lead` `small` `page-header` `list-unstyled` `list-inline` `text-{left,right,center,nowrap,truncate,middle}` `text-{muted,primary,success,warning,danger}` |
| Buttons | `btn` `btn-{default,primary,danger,link}` `btn-{sm,lg,block}` `btn-group` `btn-toolbar` `active` `disabled` |
| Forms | `form-group` `form-control` `control-label` `help-block` `checkbox` `radio` `checkbox-inline` `radio-inline` `input-{sm,lg}` `input-group` `input-group-addon` `input-group-btn` `form-inline` `has-error` `has-success` |
| Tables | `table` `table-{striped,bordered,hover,condensed,responsive}` row `active` `success` `warning` `danger` |
| Navs | `nav` `nav-{tabs,pills,stacked}` `tab-content` `tab-pane` `navbar` `navbar-{header,brand,toggle,collapse,nav,right,text,inverse,static-top,fixed-top}` `dropdown` `dropdown-menu` `breadcrumb` `pagination` |
| Feedback | `alert` `alert-{info,warning,danger,success}` `alert-dismissible` `close` `label` `label-*` `badge` |
| Containers | `panel` `panel-{heading,title,body,footer,primary}` `well` `modal` `modal-{sm,lg,header,title,body,footer}` |
| Utilities | `pull-left` `pull-right` `center-block` `clearfix` `show` `hidden` `invisible` `sr-only` `sr-only-focusable` `hidden-{xs,sm,md,lg,print}` `img-{responsive,rounded,circle}` |

## Coming from Bootstrap 3

Most markup works unchanged. The differences, each on purpose:

- **Modal** is a native `<dialog class="modal">` with `.modal-header`, `.modal-body` and `.modal-footer` directly inside. No `.modal-dialog` or `.modal-content` wrappers, no close box, and a click outside doesn't close it. Escape means Cancel.
- **Dropdown** is `<details class="dropdown"><summary class="btn">…</summary><ul class="dropdown-menu">…</ul></details>`. It opens without JS; `sws.js` closes it on outside click and Escape.
- **`.btn-danger`** is red words on a plain button, filling red only on hover, so it never looks like the default action.
- **`.btn-primary`** means the default action, the one Return triggers. Use one per form or dialog.
- **Grid** is flexbox, so columns in a row are equal height. No `push`/`pull`.
- **Left out:** glyphicons, carousel, popovers, tooltips, scrollspy, affix, jumbotron, media object, progress bars, `form-horizontal`, `pager`, `btn-xs`. Add them in your site if you need them.

## Check your pages against the HIG

sws-ui gets its components right, but the HIG also covers what you put in them: button names, alert wording, when to use a modal. [apple-hig-1992](https://github.com/saywebsolutions/apple-hig-1992) is an MCP server and Claude skill that searches all 1,359 page-cited rules in the book and reviews designs against them.

```bash
git clone https://github.com/saywebsolutions/apple-hig-1992.git
cd apple-hig-1992/mcp && npm install
claude mcp add --scope user hig-1992 -- "$PWD/run.sh"   # needs nvm; see its README otherwise
```

Then ask Claude things like:

- "Review the signup form in `contact.html` against the HIG."
- "Which button should be the default in this delete dialog?" The `hig_search` tool returns the p. 206 rules: no default button when the likely action is dangerous.
- "Write the alert for a payment that failed." The `hig_alert_message` prompt drafts one using the book's language rules.

## Build

```bash
nvm use        # Node 22, or any Node 18+
npm run build  # writes dist/
npm run check  # also prints every contrast pair and fails below target
```

Source is plain CSS in `src/`, concatenated in file order. `build.mjs` generates the grid columns, minifies, and checks contrast. No dependencies.

## License

MIT. Design guidance from Apple Computer, *Macintosh Human Interface Guidelines* (Addison-Wesley, 1992), distilled in [apple-hig-1992](https://github.com/saywebsolutions/apple-hig-1992). Bootstrap 3 inspired the class names; no Bootstrap code is included.
