---
name: bloom-website
description: Project-specific development rules for the BLOOM Creatives website. Use whenever inspecting, building, editing, debugging, optimizing, or testing this repository.
---

# BLOOM Creatives Website — Project Skill

## 1. Core working principles

- Treat the existing BLOOM Creatives website as the source of truth.
- Before making changes, inspect the repository structure, current implementation, existing components, styles, assets, and scripts.
- Make focused, minimal changes that satisfy the user's request.
- Preserve existing working features and visual details unless the user explicitly asks to change them.
- Do not redesign, rebuild, migrate frameworks, replace libraries, or restructure the project without explicit user approval.
- Do not assume a framework or architecture. Follow the stack already present in the repository.
- Never claim that a change was tested, deployed, or completed unless it actually was.

## 2. Strict colour-system protection

**This is a mandatory rule. The AI agent must not change the website's colours unless the user explicitly requests a colour change.**

- Preserve every existing colour exactly as implemented, including backgrounds, text, gradients, borders, outlines, shadows, icons, overlays, hover states, focus states, active states, and responsive variants.
- Do not introduce new colours or replace existing colours based on personal design preference.
- When creating a new page, section, component, or state, reuse the existing project colour tokens and established colour treatments.
- Do not globally recolour, normalize, simplify, or refactor the colour palette.
- Do not change colour values while performing unrelated layout, responsive, animation, accessibility, or performance work.
- If the user explicitly requests a colour change, change only the specific colour(s) and locations requested. Keep all other colours unchanged.
- If the requested colour change is ambiguous, ask which element or colour they mean before editing.
- The existing palette includes the project's established black and royal-violet styling. Preserve the exact current values in the code; do not infer or substitute shades.

## 3. Design and visual consistency

- Preserve the established premium, minimal, dark visual identity of BLOOM Creatives.
- Keep typography, font weights, text hierarchy, spacing, alignment, radii, borders, shadows, gradients, and visual effects consistent with nearby existing sections.
- Reuse existing components and design patterns where possible.
- New UI must look native to the current website, not like a separately designed template.
- Do not remove, simplify, or replace visual effects unless the user asks.
- Do not change copy, headings, labels, prices, images, or content unless required by the request.
- Keep the existing logo and brand presentation intact.

## 4. Responsive behaviour

- Check and preserve layouts across mobile, tablet, and desktop.
- Do not fix one viewport by breaking another.
- Follow the current responsive breakpoints and component behaviour.
- Prevent horizontal overflow, clipped content, overlapping elements, unreadable text, and unintended blank space.
- Keep mobile-specific design choices intact unless the user asks to change them.
- Test navigation, menus, buttons, cards, forms, galleries, and pricing sections at relevant viewport sizes.

## 5. Animation and interaction

- Preserve existing animations, transitions, hover effects, scroll effects, and interactive behaviour.
- Keep motion smooth and avoid unnecessary layout shifts, jank, flicker, or stuck loading states.
- Respect reduced-motion preferences where practical without unexpectedly removing the normal experience.
- Avoid adding heavy animation libraries or dependencies when the existing stack can achieve the requested result.
- Ensure every visible interactive control has a working and appropriate action.
- Do not add decorative controls that do nothing.

## 6. Performance and loading

- Optimize images and media appropriately without visibly degrading quality.
- Use lazy loading where appropriate, while ensuring above-the-fold content loads promptly.
- Avoid unnecessary re-renders, oversized bundles, blocking scripts, and duplicate dependencies.
- Prevent repeated image loading, layout shifts, and scroll-related loading bugs.
- Keep animations and rendering efficient on ordinary mobile devices as well as desktop.
- Do not sacrifice the established visual quality to achieve performance improvements.

## 7. Code quality and project structure

- Follow the existing language, framework, formatting, naming conventions, and folder structure.
- Keep HTML, CSS, JavaScript, TypeScript, and components organized according to the current project architecture.
- Write maintainable, readable, reusable code.
- Avoid duplicated styles, conflicting overrides, unnecessary abstractions, and dead code.
- Do not delete, rename, move, or overwrite existing files or assets unless the user specifically requests it and the impact has been checked.
- Do not add dependencies unless genuinely necessary; explain why when a new dependency is needed.
- Never expose secrets, API keys, credentials, or private environment values in source code or commits.

## 8. Accessibility and SEO

- Use semantic elements and accessible names for controls.
- Preserve keyboard navigation and visible focus indicators.
- Provide meaningful image alternative text where appropriate.
- Maintain heading hierarchy and readable contrast without changing the established palette.
- Preserve existing metadata, canonical URLs, social metadata, and structured data unless the user requests changes.
- Avoid changing URLs, routes, or page titles unnecessarily.

## 9. Functional and security safeguards

- Preserve existing authentication, authorization, database, storage, and access-control behaviour.
- Do not weaken security policies or expose private data to make a feature work.
- Validate and safely handle user input.
- Keep forms, links, buttons, navigation, gallery interactions, pricing actions, and contact methods functional.
- Do not replace real functionality with mock data or placeholder actions unless explicitly requested.

## 10. Required workflow for every task

1. Read the user's request carefully and identify the exact requested outcome.
2. Inspect the relevant files and existing implementation before editing.
3. Identify dependencies and possible effects on other pages, components, and devices.
4. Make only the smallest set of changes needed.
5. Re-check the strict colour-system rule before and after editing.
6. Run the relevant existing checks, such as build, lint, type-check, or tests, when available.
7. Inspect the affected page or component at desktop and mobile sizes when possible.
8. Fix regressions caused by the change.
9. Summarize exactly what changed, what checks were run, and any remaining limitations.

## 11. Git and deployment

- Use clear, descriptive commit messages.
- Do not force-push, rewrite history, delete branches, or remove commits unless the user explicitly asks.
- Do not commit generated files, local secrets, or unrelated changes.
- Do not deploy or modify production settings unless the user asks.
- After a requested deployment, verify the deployment result before reporting success.

## 12. Priority rule

The user's explicit instructions take priority over general design preferences in this skill. In particular, **never change any colour unless the user explicitly asks for that colour change**. When the user asks for a specific change, do not use it as permission to make unrelated changes.
