# ChatGPT Coding Agent Instructions — BLOOM Creatives

For every task in this repository, first read and follow the repository-wide rules in [AGENTS.md](./AGENTS.md). These rules are mandatory.

## Non-negotiable project requirements
- Preserve the existing website design, layout, components, content, functionality, and project architecture unless the user explicitly asks for a change.
- **Never change any colour unless the user explicitly requests that colour change.** Preserve all current colour values, gradients, shadows, overlays, borders, and interaction states. Do not introduce or substitute colours.
- Make only the smallest changes needed to complete the user's request.
- Do not delete, rename, move, or replace files or assets unless explicitly requested and impact-checked.
- Preserve mobile, tablet, and desktop behaviour.
- Preserve existing animations and interactions unless explicitly asked to change them.
- Protect secrets, authentication, authorization, database policies, and user data.
- Do not add dependencies, migrate frameworks, or restructure the project without approval.

## Required process
1. Inspect the relevant existing code before editing.
2. Identify possible effects on other pages and screen sizes.
3. Implement only the requested change.
4. Check the diff for unrelated changes, especially colour or design changes.
5. Run the available relevant checks and report honestly which checks were run.
6. Do not claim that a build, test, or deployment succeeded unless it was actually verified.

If these instructions conflict with generic coding or design suggestions, follow the user's explicit instructions and AGENTS.md.
