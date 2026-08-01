# Pro-Lombard Design System

## Direction

Refined, trust-led financial service: warm paper canvas, graphite surfaces, and gold used only as a precise accent.

## Colors

| Token | Value | Use |
| --- | --- | --- |
| `--color-canvas` | `#F6F1E8` | Page background |
| `--color-surface` | `#FFFDF8` | Cards and controls |
| `--color-ink` | `#1C1B18` | Primary text and dark surfaces |
| `--color-ink-soft` | `#645F56` | Supporting text |
| `--color-gold` | `#C79A2B` | Decorative and primary-action accent |
| `--color-gold-deep` | `#8A6500` | Accessible gold text and links |
| `--color-border` | `#E4DDCF` | Borders |

Component-specific translucent and elevation colors are also defined in `style.css` as named tokens; new components must reuse or extend those tokens rather than introduce anonymous color values.

## Typography

- Display: Cormorant Garamond, 500–700.
- Interface text: Manrope, 400–700.
- Body: 16px / 1.65.
- Section titles: `clamp(2rem, 3.3vw, 2.8rem)`.

## Spacing and Shape

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radii: 10px controls, 16px list items, 24px content surfaces.
- Buttons and inputs: 50px minimum height.
- Maximum content width: 1200px.
