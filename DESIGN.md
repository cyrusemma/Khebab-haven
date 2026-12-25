# The Joint Khebab: design notes

The food photos do the selling. They are dark and full of fire, so everything around them stays white, quiet and easy to read.

## Name

Always **The Joint Khebab**. "The Joint" is fine where space is tight, such as under the app icon. The food is a "khebab", with the h.

## Colours (`tailwind.config.js`)

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#1E1A17` | Text, footer, staff header. `ink-soft` is for secondary text, `ink-wash` for quiet panels |
| `ember` | `#C8400A` | The logo, the main action on a screen and selected options. The only accent |
| `leaf` | `#1D6B37` | Open, done, in stock |
| `alert` | `#B3202A` | Errors, closed, sold out |

## Type

Hanken Grotesk everywhere, semibold or bold for headings, never heavier. Sentence case. The font ships with the app, so it works offline.

## Food photos (`src/assets/food`)

Real photos only, no drawings. Import the file in `src/data/initialData.ts` and set it as the product's `image`. Use WebP, about 1000px wide (1400px for the hero and the featured combo), with no text in the picture. An item without a photo is listed without one; never borrow another dish's photo.

## Logo

`public/favicon.svg` is the source for the PNG icons. Keep the maskable icon's artwork inside the middle 80%.
