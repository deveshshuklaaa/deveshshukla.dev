# Design

`look-a-mockup.dc.html` is the approved Look A mockup for the bento homepage. The site follows it. The earlier Mission Control design system doc was removed in the rebuild.

## Design tokens

Defined in `src/styles/tokens.css` as CSS custom properties on `:root`.

- **Surfaces:** `--ground` `#f3f2ee` page, `--tile` `#ffffff` cards, `--surface-sunk` `#f7f6f2`, `--border` `#e3e1da`
- **Text:** `--ink` `#131316`, `--muted` `#5b5a63`
- **Accent:** `--accent` `#2b59ff`, `--accent-ink` `#1a3fd1`, `--accent-soft` `#eef2ff`, `--accent-soft-ink` `#1f3fbf`, `--highlight` `#e4ebff`
- **Dark tiles:** `--dark` `#121216`, `--dark-2` `#1b1b21`, `--dark-muted` `#a9a8b2`, `--dark-text` `#f3f2ee`
- **Demo colour:** `--demo` `#ff7a3d`
- **Radius and spacing:** `--radius-tile` 24px, `--radius-control` 12px, `--gap` 16px
- **Fonts:** `--font-display` Space Grotesk, `--font-body` Inter, `--font-mono` JetBrains Mono (all self-hosted)
- **Width:** `--content-max` 1320px

Tile variants (`light`, `dark`, `accent`) are set in `src/components/Tile.module.css`. Grid: four columns from 1041px, two columns from 661px, one column at 660px and below.
