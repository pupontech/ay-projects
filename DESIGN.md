---
name: AY Gross / builds
description: Practical IT tools and automations.
colors:
  paper: "#f8faf7"
  ink: "#173e36"
  muted: "#52675d"
  line: "#ced9d0"
  green: "#164a42"
  green-hover: "#256557"
  lime: "#d7eb82"
  mint: "#e9f0ed"
  sage: "#e2e9e4"
  pale-lime: "#e3e9c6"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(48px, 6.7vw, 90px)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "36px"
    fontWeight: 500
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "12px"
    fontWeight: 400
rounded:
  badge: "4px"
  control: "6px"
  button: "8px"
  feature: "14px"
  object: "16px"
spacing:
  compact: "8px"
  group: "18px"
  section-heading: "28px"
  directory-columns: "48px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "17px 21px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  filter:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "9px 13px"
  filter-selected:
    backgroundColor: "{colors.green}"
    textColor: "#ffffff"
  feature:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.feature}"
    padding: "26px"
---

# Design System: AY Gross / builds

## Overview

The existing workbench metaphor guides this system. Light paper, green type, and rounded colored surfaces frame practical tools and readable project descriptions. This record describes the existing implementation.

Implementation tokens live in Tailwind v4's `@theme` in `src/styles/global.css`. Palette roles map to `background`, `foreground`, `muted`, `border`, `primary`, `accent`, and `surface`. Shared Astro components cover featured projects, repository rows, and language filters. Utility classes override the component layer; base styles preserve the pre-migration defaults.

## Colors

Deep green anchors actions and selected filters. Lime marks the toolbox and selection. Sage and pale lime distinguish features. Paper is the background; ink and muted green carry text. Line divides rows; mint marks the about section and mobile search.

## Typography

Self-hosted Bricolage Grotesque, weights 400?700. Hero: up to 96px above 1600px, `clamp(46px, 10vw, 72px)` below 760px. Mobile section titles: 30px. Descriptions: maximum 65ch.

## Layout

The centered container has a maximum width of 1320px. Side gutters are 56px on desktop, 32px below 1100px, and 20px below 760px. Featured columns use a 1.2:1:1 ratio with 18px gaps. The directory uses two equal columns with a 48px gap. Both grids become single-column below 760px; filters wrap and search expands to the available width.

## Elevation & Depth

Tonal surfaces and dividers separate content. Only the toolbox has a shadow (`8px 18px 30px #24463710`). Features lift 5px on hover. The mobile toolbox is 112px tall and has no shadow or rotation. Reduced-motion preferences remove animation and transitions.

## Shapes

Small rounded controls, larger featured corners, and unboxed project rows with 1px dividers. Radius values are in the frontmatter.

## Components

### Buttons and filters

Navigation, filters, project titles, and repository links have at least 44px hit areas. Selected filters also underline their label.

Primary: green with paper text. Filters: transparent/muted; selected: green/white with `aria-pressed`; hover: mint. Focus: 2px green outline, 6px offset.

### Featured surfaces

Each surface is one repository link. Padding reduces from 26px to 22px below 1100px; mobile height follows the content, with 20px padding and 28px headlines.

### Search and navigation

Search combines with filters, announces results, and offers an empty-state reset. Project names wrap. Navigation stays horizontal; mobile hides its wordmark note. Keep the skip link.

## Do's and Don'ts

- Do preserve the existing palette roles and self-hosted font.
- Do keep project names and descriptions readable at narrow widths.
- Do retain focus outlines, accessible labels, and reduced-motion support.
- Don't add shadows to project rows or turn them into nested cards.
- Don't convey selected filter state through color alone.
