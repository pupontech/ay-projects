# Design review: AY Gross projects

Reviewed 2026-12-06. Target: https://pupontech.github.io/ay-projects/
Scope: the single-page portfolio, featured repository links, directory, search, filters, empty state, and about section. Classification: hybrid portfolio and searchable directory. Existing DESIGN.md supplied the palette and typography baseline.

## First impression

The site communicates a personal collection of IT tools. The headline, lime toolbox, and featured links attract attention in that order. The desktop layout is coherent, but the mobile introduction delays access to the projects. The project directory's descriptions and links are too small for comfortable browsing.

## Findings and fixes

| ID | Impact | Finding | Fix | Commit | Status |
| --- | --- | --- | --- | --- | --- |
| F001 | Medium | Project descriptions use 14px; fork labels use 10px. | Descriptions use 16px at 1.6 line height; fork labels use 12px. Search uses 16px. | 2dfc2a4 | Verified |
| F002 | Medium | Navigation is 18px high, filters 32px, and source links 16px on mobile. | Navigation, filters, titles, and source links have 44px hit areas. Selected filters also underline the label. | a77fd65 | Verified |
| F003 | Medium | A 190px decorative toolbox and large stacked featured cards delay the directory. | Toolbox reduces to 112px on mobile; featured headlines reduce to 28px and surfaces follow content height. | 7d887d7 | Verified |
| F004 | Medium | Long repository identifiers overflow at 320px, especially after increasing text size. | Descriptions wrap long words and URLs. | 9b4ad77 | Verified |

## Evidence

- [Desktop before](screenshots/desktop-before.png) / [after](screenshots/desktop-after.png)
- [Mobile before](screenshots/mobile-before.png) / [after](screenshots/mobile-after.png)
- [Directory before](screenshots/mobile-directory-before.png) / [320px after with focus state](screenshots/narrow-after.png)

Screenshots are local review captures; the after views show the local implementation. Browser tooling scales desktop captures to its output image size. A cache-busting URL was necessary to inspect the latest deployed copy rather than an older cached page.

## Design system and interactions

Bricolage Grotesque remains the sole type family. The paper, green, mint, and lime palette is retained. Heading levels remain ordered. Keyboard focus is visible; reduced-motion styling remains in place. Python filtering returns five projects, an unmatched search shows the empty state, and clearing filters restores all 41 projects. Source links remain normal links to their original repositories. No authentication, loading request, or destructive action exists in these flows.

## Quick wins completed

Increase directory text size; enlarge control hit areas; compact mobile featured content; wrap long repository identifiers.

## Grades

Subjective visual grades, not accessibility certification or laboratory performance measurements. Overall design: B+ before, A- after. AI-pattern grade: B before and after; the colored featured grid remains a deliberate part of the incumbent portfolio rather than being replaced during a scoped review.

| Category | Before | After |
| --- | --- | --- |
| Hierarchy | A- | A |
| Typography | B | A- |
| Spacing | A- | A- |
| Color and contrast | A- | A- |
| Interaction states | B | A- |
| Responsive layout | B | A- |
| Content | A- | A- |
| AI patterns | B | B |
| Motion | A- | A- |
| Performance feel | A- | A- |

No lab LCP or CLS claim is made. Build and functional browser checks passed at desktop and 320px; the shared browser also verified 390px controls. Remaining detector advisories concern pre-existing secondary colors and type sizes omitted from the compact DESIGN.md. They were not suppressed. No material visual fixes were deferred; wider design-system documentation can be expanded separately.
