---
name: Zazai
colors:
  primary: "#006E87"
  neutral: "#F3F4FF"
  surface: "#E4E7FB"
  on-neutral: "#14183D"
  muted: "#4A5180"
  on-primary: "#FFFFFF"
  success: "#146C3F"
  warning: "#835400"
  danger: "#B42318"
  primary-dark: "#6FD3E8"
  neutral-dark: "#0B0F2E"
  surface-dark: "#161B47"
  on-neutral-dark: "#E8ECFF"
  muted-dark: "#A7B0E0"
  on-primary-dark: "#0B0F2E"
  success-dark: "#5FD39A"
  warning-dark: "#F5C451"
  danger-dark: "#FF8A80"
typography:
  display:
    fontFamily: Unbounded, sans-serif
    fontSize: 56px
    fontWeight: 700
  body:
    fontFamily: Unbounded, sans-serif
    fontSize: 17px
rounded:
  md: 12px
spacing:
  gap: 24px
  gutter: 24px
  row: 88px
  nav-switch: 768px
motion:
  spring: cubic-bezier(.34,1.56,.64,1)
  hop-every: 4s
  press-scale: 0.97
  nudge-every: 4s
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  field:
    backgroundColor: "{colors.surface}"
  list-row:
    height: "{spacing.row}"
  nav-bar:
    fontWeightCurrent: bold
  tab-bar:
    fontWeightCurrent: bold
  message: {}
---

## Overview
- Unique, clear and playful; never corporate, salesy or sloppy. [A8, A9, A12]
- Vast and quiet, with optimistic curiosity. [A6]
- Lively everywhere: things move on their own. [A11]
- Both light and dark, with a switch. [A13] Home, Story and Projects are the exception: they are always night (see Departures).

## Colors
- Light uses {colors.neutral} page, {colors.surface}, {colors.on-neutral} text and {colors.muted} secondary text; dark uses the `-dark` values. [A15]
- The accent is nebula teal: {colors.primary} in light, {colors.primary-dark} in dark, with {colors.on-primary} / {colors.on-primary-dark} text on it. [A31, A15]
- The accent covers one action per screen and nothing else. [A16]
- Success, warning and danger use {colors.success}, {colors.warning}, {colors.danger} in light and their `-dark` values in dark. [A15]
- Never a purple-to-blue gradient. [A32]

## Typography
- Unbounded for everything: headings, body and numbers. [A14]
- Main heading {typography.display}: 56px, weight 700. Body {typography.body}: 17px. [A17]
- Never a default font such as Inter or Roboto. [A7, A32]

## Layout
- Airy: list rows are {spacing.row} tall with {spacing.gap} between them. [A19]
- Pages keep {spacing.gutter} from the screen edge. [A24]
- Space alone separates things: no lines, fills or shadows between items. [A20]
- Never three equal cards in a row with icons or emoji. [A32]

## Elevation & Depth
- No shadows between items. [A20]
- No frosted glass panels everywhere. [A32]

## Shapes
- Soft corners: {rounded.md} on buttons and rows. [A18]

## Components
- button-primary: solid {colors.primary} fill with {colors.on-primary} text; the one accent action on a screen. [A21, A16]
- Contact is the button-primary, the one accent action, and opens mailto:contact@zazai.dev; there is no contact form. [A3, A16, A26, A30, A46]
- symbol-link: 48px tile in {colors.surface-dark} with an icon in {colors.on-neutral-dark}, {rounded.md} corners, 10px apart; each has an accessible name and a hover name. The row is CV, GitHub, LinkedIn, Publication, and sits above Contact on Home, Story and Projects. [A46]
- field: filled with {colors.surface}, no border. [A21]
- list-row: {spacing.row} tall. [A19]
- tab-bar: bottom tabs on phones; it becomes the nav-bar, a top bar with links, from {spacing.nav-switch} wide. [A22, A24] Home, Story and Projects use the top bar at every width (see Departures); OpenStream keeps the tab-bar.
- The current tab or link is bold text, with no accent; tabs and links that are not current are muted. [A24, A35]
- message: a dark box on light, a light box on dark. [A24]

## Motion
- Spring: movement uses {motion.spring}, which overshoots a little. [A29]
- The main button hops 8px with a slight tilt every {motion.hop-every}. [A29]
- Pressed items dip to {motion.press-scale} and spring back. [A40]
- Every {motion.nudge-every} one link tilts and settles. [A40]
- The astronaut breathes all the time: it floats over 7s, the torso swells every 3.2s, it blinks every 5.3s, the head tilts, the legs swing in turn, the left arm sways, the tether swings, the right arm waves every 7s and the visor glints every 7s. [A42]
- Tapping the astronaut spins it once about its body centre in 900ms on {motion.spring} and sends up three hearts over 1.4s; a tap during a spin is ignored. The pointer cursor shows only for fine pointers. [A43, A44]
- The astronaut stays hidden from assistive tech with no keyboard stop. [A45] Home has this one astronaut; the second astronaut that waved back from the background is removed.
- Space scene: one canvas behind the text on Home, Story and Projects, drawn by hand-written WebGL (no library). The camera sits low on Home, climbs with Story scroll and looks back at the system on Projects; a page opened from another eases from where the last one left the camera. It holds still under reduced motion and, without WebGL, a drawn still sky stands in. [A46]
- Story page bars: the top bar (wide, and on phones from the space redesign) and the bottom tabs (OpenStream phone) slide away on {motion.spring} over 320ms after 64px of scrolling down, and return on scrolling up or near the top; under reduced motion they cut. [A41]
- Reduced motion: all movement stops, a tap on the astronaut does nothing, and the space scene is drawn once and holds still (on OpenStream, stars keep fading). [A37, A43]
- No identical fade-in on every element: the spring pop-in on load is dropped and only the button hop stays. [A32]

## Focus
- A thin ring: 2px, text colour {colors.on-neutral}, 3px gap. [A36]

## Pages
- Home is the name, one line ("I like building cool stuff."), the symbol row, then the 56px Contact button, over the space scene, with the astronaut to the right; the same layout at every width, text on the left from {spacing.nav-switch}. The role line, proof numbers and Elsewhere rows are gone. [A33, A46]
- Story is a title, six dated lines and a last line, then the symbol row and Contact. Projects is a title, then OpenUse and OpenStream, each with tag, line and link, then the symbol row and Contact. [A46]
- The light and dark switch (not on Home, Story or Projects) sits top-right on phones and in the top bar on wide screens; it follows the device first, and a saved choice wins. [A38, A13]
- Project rows hold the app icon, the name and the kind. [A34]
- OpenStream is rebuilt in the same system. [A39]

## Do's and Don'ts
- Don't add a second route to the same place. [A26]
- Don't use stock or AI-generated pictures. [A32]
- Don't write vague hype lines such as "Unlock your potential". [A32]
- Don't put a tiny uppercase label over every heading. [A32]
- Don't use placeholder names such as John Doe or Acme. [A32]
- Don't make it look like a template or a plain grey page. [A7]

## Departures the captain allowed
The captain picked the Horizon space direction and the Tiles symbols on the planning card for the space redesign [A46]. These depart from rules above; where they conflict, this list wins for Home, Story and Projects.
- Always night: the three pages ignore the light and dark switch (no switch on them) and use the dark colours. OpenStream still has both.
- Top bar at every width on those pages, instead of bottom tabs on phones.
- Filled tiles for the four symbol links, though space alone separates items. [A20]
- Story has six dated lines, not twelve chapters; Home no longer has the role line, proof numbers or Elsewhere rows.
- A moving 3D background where DESIGN.md left Background open; the pages are no longer plain, light-theme-first.
- The button reads Contact, not Get in touch.

## Open
- Message box colours and corners
- Corners on fields
- Shadows outside item separation
- Whether the Contact tab stays beside Get in touch
- Voice
