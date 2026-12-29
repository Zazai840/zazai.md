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
- Keep the site unique, clear and playful. Avoid a corporate, salesy or sloppy style. [A8, A9, A12]
- Make the site feel vast and quiet, with optimistic curiosity. [A6]
- Keep the site lively. Things move on their own. [A11]
- Support light and dark themes with a switch. [A13] Home, Story and Projects are exceptions. They always use the night theme (see Departures).

## Colors
- In the light theme, use {colors.neutral} for the page, {colors.surface}, {colors.on-neutral} for text and {colors.muted} for secondary text. In the dark theme, use the `-dark` values. [A15]
- Use nebula teal for the accent: {colors.primary} in light mode and {colors.primary-dark} in dark mode. Put {colors.on-primary} / {colors.on-primary-dark} text on the accent. [A31, A15]
- Use the accent for one action on each screen. Do not use it elsewhere. [A16]
- In light mode, use {colors.success}, {colors.warning} and {colors.danger} for success, warning and danger. In dark mode, use their `-dark` values. [A15]
- Do not use a purple-to-blue gradient. [A32]

## Typography
- Use Unbounded for headings, body text and numbers. [A14]
- Set the main heading {typography.display} to 56px at weight 700. Set body text {typography.body} to 17px. [A17]
- Do not use a default font such as Inter or Roboto. [A7, A32]

## Layout
- Keep the layout airy. Make list rows {spacing.row} tall, with {spacing.gap} between them. [A19]
- Keep pages {spacing.gutter} from the screen edge. [A24]
- Separate items with space alone. Do not add lines, fills or shadows between them. [A20]
- Do not place three equal cards with icons or emoji in one row. [A32]

## Elevation & Depth
- Do not add shadows between items. [A20]
- Do not cover every surface with frosted glass panels. [A32]

## Shapes
- Use soft corners: {rounded.md} on buttons and rows. [A18]

## Components
- Style button-primary with a solid {colors.primary} fill and {colors.on-primary} text. It is the screen's one accent action. [A21, A16]
- Contact is the button-primary and the screen's one accent action. It opens mailto:contact@zazai.dev. There is no contact form. [A3, A16, A26, A30, A46]
- Style symbol-link as a 48px tile in {colors.surface-dark}, with an icon in {colors.on-neutral-dark}, {rounded.md} corners and 10px between tiles. Give each tile an accessible name and a hover name. Place CV, GitHub, LinkedIn and Publication above Contact on Home, Story and Projects. [A46]
- Fill field with {colors.surface} and do not add a border. [A21]
- Set list-row to {spacing.row} tall. [A19]
- On phones, place tab-bar at the bottom. From {spacing.nav-switch} wide, change it to nav-bar, a top bar with links. [A22, A24] Home, Story and Projects use the top bar at every width (see Departures). OpenStream keeps the tab-bar.
- Show the current tab or link in bold, without an accent. Show inactive tabs and links in muted text. [A24, A35]
- In light mode, make message a dark box. In dark mode, make it a light box. [A24]

## Motion
- Use {motion.spring} for movement. It overshoots a little. [A29]
- Make the main button hop 8px and tilt slightly every {motion.hop-every}. [A29]
- Make pressed items dip to {motion.press-scale}, then spring back. [A40]
- Every {motion.nudge-every}, tilt one link and let it settle. [A40]
- Keep the astronaut breathing. It floats over 7s. Its torso swells every 3.2s, and it blinks every 5.3s. Its head tilts, its legs swing in turn, its left arm sways and its tether swings. Its right arm waves every 7s, and its visor glints every 7s. [A42]
- When tapped, spin the astronaut once about its body centre in 900ms on {motion.spring}. Send up three hearts over 1.4s. Ignore taps during a spin. Show the pointer cursor only for fine pointers. [A43, A44]
- Hide the astronaut from assistive tech and do not make it a keyboard stop. [A45] Keep this one astronaut on Home. Remove the second astronaut that waved back from the background.
- Draw one canvas behind the text on Home, Story and Projects with hand-written WebGL and no library. The camera sits low on Home, climbs as you scroll Story and looks back at the system on Projects. When you open one page from another, move the camera from its last position. Keep the scene still under reduced motion. Without WebGL, show a still drawing of the sky. [A46]
- On Story, slide the top bar away after 64px of downward scrolling. On OpenStream phones, slide the bottom tabs away after the same distance. Return either bar when the visitor scrolls up or nears the top. Use {motion.spring} over 320ms. Cut the motion under reduced motion. [A41]
- Under reduced motion, stop all movement. Do nothing when the visitor taps the astronaut. Draw the space scene once and keep it still. On OpenStream, stars keep fading. [A37, A43]
- Do not use the same fade-in on every element. The spring pop-in on load is removed. Only the button hop remains. [A32]

## Focus
- Use a thin ring: 2px, text colour {colors.on-neutral}, 3px gap. [A36]

## Pages
- Home shows the name, one line ("I like building cool stuff."), the symbol row and the 56px Contact button over the space scene. Put the astronaut to the right. Keep this layout at every width, with text on the left from {spacing.nav-switch}. Remove the role line, proof numbers and Elsewhere rows. [A33, A46]
- Story shows a title, six dated lines and a last line, followed by the symbol row and Contact. Projects shows a title, then OpenUse and OpenStream, each with a tag, line and link. Add the symbol row and Contact after them. [A46]
- On pages other than Home, Story and Projects, place the light and dark switch at the top right on phones and in the top bar on wide screens. Follow the device theme first, then use a saved choice when one exists. Do not show the switch on Home, Story or Projects. [A38, A13]
- Show the app icon, name and kind in each project row. [A34]
- Rebuild OpenStream in the same system. [A39]

## Do's and Don'ts
- Do not add a second route to the same place. [A26]
- Do not use stock or AI-generated pictures. [A32]
- Do not write vague hype lines such as "Unlock your potential". [A32]
- Do not put a tiny uppercase label over every heading. [A32]
- Do not use placeholder names such as John Doe or Acme. [A32]
- Do not make the site look like a template or a plain grey page. [A7]

## Departures the owner allowed
The owner chose the Horizon space direction and Tiles symbols for the space redesign [A46]. These choices override conflicting rules above for Home, Story and Projects.
- Always use the night theme on these three pages. They ignore the light and dark switch and use the dark colours. OpenStream still supports both themes.
- Use the top bar at every width on those pages instead of bottom tabs on phones.
- Use filled tiles for the four symbol links, while keeping space as the only item separator. [A20]
- Story has six dated lines, not twelve chapters. Home no longer has the role line, proof numbers or Elsewhere rows.
- Use a moving 3D background where DESIGN.md left Background open. These pages are no longer plain or light-theme-first.
- Label the button Contact, not Get in touch.

## Open
- Message box colours and corners
- Corners on fields
- Shadows outside item separation
- Whether a Contact tab is needed beside the Contact button
- Voice
