# The Joint Khebab: design notes

The look comes from hand-painted Ghanaian kiosks: flat paint, fat lettering, no gradients or glows. The one showpiece is the khebab stick, drawn from the real ingredients. Keep everything around it plain.

## Name

Always **The Joint Khebab**. "The Joint" is fine where space is tight, such as under the app icon. The food is a "khebab", with the h.

## Colours (`tailwind.config.js`)

| Token | Hex | Use |
| --- | --- | --- |
| `kiosk` | `#FFC629` | Header and hero. `kiosk-pale` sits behind food and marks a selected option |
| `onion` | `#3B0D2A` | All text, dark panels, staff header. `onion-soft` is for secondary text |
| `pepper` | `#C4231C` | The main action on a screen, and errors |
| `leaf` | `#1D6B37` | Open, done, in stock |

## Type

- `font-sign` (Bowlby One): the wordmark, the hero and order status headlines. Nothing else.
- Hanken Grotesk: everything else, including prices, because Bowlby One has no ₵.
- Sentence case. No all-caps labels.

Both fonts ship with the app, so it works offline.

## Food drawings (`src/components/FoodArt.tsx`)

A stick is a list of pieces, such as `['beef', 'onion', 'pepper']`. Extras add a piece, and spice adds pepper specks. To use a real photo, set `image` on the product and it replaces the drawing.

## Logo

`public/favicon.svg` is the source for the PNG icons. Keep the maskable icon's artwork inside the middle 80%.
