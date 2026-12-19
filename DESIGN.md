---
name: AY Gross / builds
description: Practical IT tools and automations, organized as a workbench index.
colors:
  paper: "#fdfef9"
  ink: "#08251f"
  muted: "#3b564c"
  line: "#b3c7bb"
  green: "#0a3a31"
  green-hover: "#14584a"
  lime: "#d9f45c"
  mint: "#e4f0e8"
  sage: "#cfe3d5"
  pale-lime: "#e5f3ac"
  about-muted: "#d2e8da"
  signal: "#b8421b"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(48px, 6.5vw, 90px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "36px"
    fontWeight: 500
    letterSpacing: "-0.03em"
  category:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "25px"
    fontWeight: 500
    letterSpacing: "-0.025em"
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
    fontWeight: 500
rounded:
  badge: "4px"
  control: "6px"
  button: "8px"
  feature: "14px"
  object: "16px"
  pill: "999px"
spacing:
  compact: "8px"
  group: "18px"
  section-heading: "24px"
  directory-columns: "42px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    minHeight: "52px"
    padding: "0 21px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
  filter:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    minHeight: "44px"
  filter-selected:
    backgroundColor: "{colors.green}"
    textColor: "#ffffff"
  feature:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.feature}"
    padding: "26px"
  toolbox:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.green}"
    rounded: "{rounded.object}"
    padding: "22px"
---

# Design System: AY Gross / builds

## Overview

The workbench metaphor now doubles as navigation. Light paper, deep green type, and a lime toolbox card frame a practical project index. The site is organized around six purpose-based categories instead of programming language. The hero carries a toolbox index of those categories, featured tools stay as three colored surfaces, the directory is a ledger of category sections, and the About band closes the page in deep green.

Styling is utility-first. Implementation tokens live in Tailwind v4's `@theme` in `src/styles/global.css`. Palette roles map to `background`, `foreground`, `muted`, `border`, `primary`, `accent`, `surface`, `sage`, `pale-lime`, and `about-muted`; type, radius, shadow, and animation tokens share the same block. Shared Astro components cover featured projects, repository rows, category filters, and inline icons, and compose Tailwind utilities from those tokens. `global.css` retains only the base layer (document defaults, focus outlines, selection, reduced motion) and the toolbox keyframes.

## Colors

A high-visibility workbench palette: near-black green ink and deep emerald anchor text, actions, selected filters, and the About band. Signal lime marks the toolbox index card, category badges, and accents on dark green; burnt-orange signal marks the wordmark dot, hero emphasis, and section periods. Sage and bright pale lime distinguish the secondary featured surfaces. Warm paper is the canvas, darker muted green carries body copy, and stronger line and mint surfaces divide and group controls.

## Typography

Self-hosted Bricolage Grotesque, weights 400-700. Hero: `clamp(48px, 6.5vw, 90px)` above 760px and `clamp(37px, 11.8vw, 68px)` below 761px, with 96px above 1600px. Section titles are 36px on desktop and 30px on mobile. Category headings are 25px; project titles are 21px. Descriptions are 16px with a 65ch maximum measure. Counts use tabular numerals.

## Layout

The centered container has a maximum width of 1320px. Side gutters are 56px on desktop, 32px below 1101px, and 20px below 761px. The hero uses a `1fr / 328px` grid with the toolbox card alongside the heading; it collapses to one column on mobile. Featured columns use a 1.2:1:1 ratio with 16px gaps and become one column on mobile. The directory uses a `226px / 1fr` category ledger with two project columns and 42px gaps; below 1101px the category heading sits above the rows, and below 761px both the category sections and rows become single-column.

## Elevation & Depth

Tonal surfaces and 1px dividers separate content. Only the toolbox card has a shadow (`8px 18px 30px #08251f14`). Featured surfaces lift 4px on hover. The mobile toolbox removes rotation, shadow, and entry animation. Reduced-motion preferences remove animation and transitions.

## Shapes

Small rounded controls and badges, larger featured corners, a 16px-radius toolbox index, and unboxed project rows with 1px dividers. Radius values are in the frontmatter.

## Components

### Buttons and filters

Navigation, filters, featured cards, project titles, and repository links have at least 44px hit areas. Selected filters use dark green with white text and underline their label; each count sits in a small rounded glyph. Filter counts and category counts are tabular.

Primary: deep green with paper text, 52px minimum height. Filter bar: top rule, wrapping chips on desktop, and a single-row horizontal scroller on mobile. Search: mint field with a visible focus ring around the field. Project links use consistent stroked SVG arrows.

### Featured surfaces

Each surface is one repository link showing its category, a bold outcome-oriented headline, the project name, language, and "View project". Primary is deep green with lime metadata; sage and pale-lime cards use ink with muted metadata. Mobile surfaces stack and keep a 28px headline.

### Toolbox index

The lime card is a real navigation aid: it lists all six categories with counts and links into the filtered directory. On mobile it collapses into a summary of totals plus the GitHub profile link.

### Directory and search

Categories are curated by purpose in `src/data/categories.json`, validated at build time, and rendered as sections with a heading, count, and short scope note. Search matches all terms across name, description, language, category, and the fork flag. Filtering updates the live result count and hides empty sections; the empty state offers one reset action.

## Do's and Don'ts

- Do preserve the existing palette roles and self-hosted font.
- Do keep project names and descriptions readable at narrow widths.
- Do keep every public project assigned to exactly one category.
- Do retain focus outlines, accessible labels, live result counts, and reduced-motion support.
- Don't add shadows to project rows or turn them into nested cards.
- Don't convey selected filter state through color alone.
- Don't reorder categories by language or add a language filter back as the primary navigation.
