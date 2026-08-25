---
name: Kebab Haven
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#e6beb2'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#ad897e'
  outline-variant: '#5c4037'
  surface-tint: '#ffb59e'
  primary: '#ffb59e'
  on-primary: '#5e1700'
  primary-container: '#ff571a'
  on-primary-container: '#521300'
  inverse-primary: '#ae3200'
  secondary: '#ffbc7c'
  on-secondary: '#4b2800'
  secondary-container: '#fe9400'
  on-secondary-container: '#633700'
  tertiary: '#c6c7c2'
  on-tertiary: '#2f312e'
  tertiary-container: '#90918d'
  on-tertiary-container: '#282a27'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#ffb59e'
  on-primary-fixed: '#3a0b00'
  on-primary-fixed-variant: '#852400'
  secondary-fixed: '#ffdcbf'
  secondary-fixed-dim: '#ffb874'
  on-secondary-fixed: '#2d1600'
  on-secondary-fixed-variant: '#6a3b00'
  tertiary-fixed: '#e3e3de'
  tertiary-fixed-dim: '#c6c7c2'
  on-tertiary-fixed: '#1a1c19'
  on-tertiary-fixed-variant: '#454744'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  button-text:
    fontFamily: Sora
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-margin-mb: 16px
  container-margin-dt: 80px
  gutter: 16px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system for this brand is rooted in the high-energy, sensory experience of Ghanaian street food, elevated through a premium, "dark kitchen" aesthetic. It targets a modern, urban audience that appreciates the raw authenticity of charcoal grilling but expects a sophisticated, frictionless digital experience.

The visual style is **Corporate Modern with Tactile Accents**. It utilizes a deep, monochromatic base to allow photography of glowing embers and succulent meats to provide the primary visual warmth. The interface should feel fast, reliable, and high-end, evoking the heat of the grill against the cool of the night.

## Colors
The palette is dominated by "The Smoulder"—a combination of **Rich Black** and **Deep Charcoal**. This provides a high-contrast foundation for the **Fire-Accent** (Warm Orange), which is reserved strictly for primary actions, price points, and active status indicators. 

**Cream-Text** replaces pure white to reduce eye strain in low-light environments and to add a touch of organic warmth. Success and Error states use high-saturation tones to cut through the dark background without muddying the fire-inspired primary palette.

## Typography
The typography strategy pairs the geometric, tech-forward **Sora** for headings with the clean, highly legible **Hanken Grotesk** for long-form content. 

Headlines should be set with tight letter-spacing to create a "heavy" visual weight reminiscent of bold street signage. Button text is always uppercase and tracked out slightly to ensure maximum readability against vibrant background colors. Use `display-lg-mobile` for all hero sections on handheld devices to maintain impact without overwhelming the viewport.

## Layout & Spacing
This design system uses a **Fluid Grid** model based on a 4px baseline shift. 

- **Mobile:** Uses a 4-column layout with 16px side margins. Elements are stacked vertically to prioritize thumb-reach.
- **Desktop:** Shifts to a 12-column layout with generous 80px margins to evoke a "fine dining" editorial feel.
- **Rhythm:** Use "Tight" spacing (`stack-sm`) for related metadata (e.g., price next to title) and "Spacious" spacing (`stack-md`) between distinct content sections like "Popular Add-ons" and "Description".

## Elevation & Depth
Hierarchy is established through **Tonal Layering** rather than traditional shadows. 

1. **Level 0 (Base):** Rich Black (#0A0A0A) for the main canvas.
2. **Level 1 (Cards):** Deep Charcoal (#121212) with a 1px `border-subtle` to define edges.
3. **Level 2 (Modals/Popovers):** Surface Charcoal (#1A1A1A) with a deep, 24px blur shadow (`rgba(0,0,0,0.5)`) to create separation from the background.

Avoid heavy glows on fire-accents to keep the look sophisticated; let the color contrast do the work.

## Shapes
The shape language is **Rounded** (0.5rem base). This softens the "industrial" feel of the charcoal theme, making the brand feel more approachable and appetizing. 

- **Food Cards:** Use `rounded-lg` (1rem) to frame food photography softly.
- **CTA Buttons:** Use `rounded-xl` (1.5rem) or full pill-shape to distinguish interactive elements from static content cards.
- **Selection Chips:** Always use pill-shapes for categorizations (e.g., "Extra Spicy", "Suya Sauce").

## Components

### Buttons
- **Primary CTA:** Solid Fire-Accent (#FF4D00) with Cream-Text. High-contrast, heavy weight.
- **Secondary:** Outlined with `border-subtle` and Cream-Text. 
- **Tertiary:** Ghost style, using Amber (#FF9500) text for subtle interactive cues.

### Food Cards
- Cards feature a top-heavy layout with high-resolution imagery. 
- Price is pinned to the bottom-right in a high-contrast Fire-Accent badge.
- Subtle inner-border ensures the card doesn't disappear into the absolute black background.

### Mobile Navigation
- A fixed bottom bar using `Surface Charcoal` with a backdrop-blur. 
- Active icons use Fire-Accent; inactive icons use 50% opacity Cream-Text.

### Status Badges
- Used for order tracking (e.g., "Grilling", "Out for Delivery").
- Small, uppercase label text inside a pill-shaped container with a 10% opacity fill of the status color (Success Green or Fire Orange).

### Input Fields
- Dark backgrounds (#1A1A1A) with 1px border. 
- Focused state changes the border to Fire-Accent for clear visual feedback.