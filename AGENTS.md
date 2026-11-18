# Project rules: enfycon-main

## Read these rules first
- At the beginning of every prompt or task in this project, read this root `AGENTS.md` before planning, editing, or running project commands.
- Before changing a file, also read any `AGENTS.md` instructions in its parent directories. Follow the most specific applicable instructions.
- Apply these rules to all project work unless the user explicitly requests a different approach.

## Reuse existing components
- Search the existing implementation before creating a component or duplicating markup.
- Check `src/components/shared`, `src/components/layout`, and `src/components/sections` for suitable components and examples of their use.
- Prefer existing buttons, cards, inputs, sections, headers, footers, sliders, and wrappers. Extend them with small, compatible props or variants when needed.
- Create a new component only when existing components cannot reasonably satisfy the requirement, or when it provides meaningful reuse or separates substantial behavior.
- Do not create unnecessary wrapper components, duplicate components, or speculative abstractions. Keep simple one-off markup in its existing component when appropriate.
- Reuse existing hooks in `src/hooks` and helpers in `src/libs` before adding new logic.

## Senior UI/UX design and approval
- Read and apply `skills/senior-ui-ux/SKILL.md` for UI design, redesign, layout, styling, and interaction tasks. Always follow the workflow below even if the skill is unavailable.
- Work as a senior UI/UX developer: understand the user's goal, content priorities, navigation, and primary action before proposing a design. Inspect the current page and existing design system first.
- Before implementation, present image previews of the proposed desktop, tablet, and mobile layouts, explain the key design decisions briefly, and ask for approval of that specific design. Label generated concepts as mockups, not screenshots of implemented UI.
- Do not create, edit, or remove application code, styles, configuration, or dependencies before the user's explicit approval. Read-only inspection and image mockup creation are allowed. Do not build a coded prototype as a way around this requirement.
- A request to design or build something is not approval of an unseen preview. Wait for explicit approval of the presented preview; silence is not approval. Revise previews when requested and obtain approval before implementation. Approval applies only to the shown scope; obtain approval for material design changes.
- Make the website feel deliberately designed for its brand and audience. Use a clear visual hierarchy, disciplined spacing, consistent alignment, readable typography, realistic content, and purposeful imagery. Match the existing global fonts, styles, reusable components, and animations.
- Avoid generic AI/template styling: gratuitous gradients, glass effects, glowing blobs, excessive rounded cards, repetitive card grids, random icons, oversized empty heroes, filler copy, and excessive motion. Use these patterns only when the content and existing brand justify them.
- Design responsive layouts and relevant hover, focus, active, loading, empty, and error states. Maintain contrast, keyboard access, and reduced-motion support.
- After approval, implement the agreed design using existing components and styles. Compare actual desktop, tablet, and mobile screenshots with the approved preview and report meaningful differences. Do not claim a generated mockup proves implementation quality.

## Use global fonts and styles
- Preserve the project's existing visual language across all pages and components.
- Use the fonts configured in `src/app/layout.js`: Mona Sans through `--tj-ff-body` and `--tj-ff-heading`. Inherit global typography; do not introduce independent font imports or hardcoded font families unless requested.
- Use `src/app/globals.scss` and the existing Sass system in `src/app/assets/sass` as the styling source of truth.
- Reuse typography, color tokens, breakpoints, and mixins from `src/app/assets/sass/utilities`.
- Reuse existing CSS classes, Bootstrap layout utilities, button styles, spacing patterns, borders, radii, shadows, and responsive behavior before adding CSS.
- Put necessary new styles in the appropriate existing Sass partial. Add a new partial only when its scope justifies it, and include it through the established Sass structure.
- Avoid duplicate CSS, unnecessary inline styles, arbitrary hardcoded values when suitable tokens exist, and broad overrides that affect unrelated pages.
- Do not add a new styling framework, font, icon package, or UI library when the existing system supports the task.

## Reuse existing animations
- Inspect similar components and the helpers in `src/libs` before implementing motion.
- Reuse the project's existing GSAP configuration, animation helpers, animation classes, and initialization patterns.
- Check `src/app/assets/sass/components/_tj-animation.scss`, `src/app/assets/sass/layout/_animate.scss`, and the existing Animate.css usage for suitable effects.
- Match existing durations, easing, delays, hover effects, and scroll behavior. Do not introduce a second implementation of an existing effect or a new animation library unnecessarily.
- Follow existing lifecycle and cleanup patterns; avoid duplicate listeners, animation instances, or scroll triggers. Respect reduced-motion preferences when adding or changing motion.

## Responsive UI requirements
- Design and develop every UI for desktop, tablet, and mobile. Support intermediate widths and portrait/landscape orientations, not only fixed device sizes.
- Reuse the existing Bootstrap grid, Sass breakpoints, and responsive utilities. Use fluid layouts, flexible sizing, appropriate wrapping, and responsive images; avoid fixed widths or heights that break content.
- Prevent unintended horizontal page scrolling, overlapping elements, clipped text, distorted images, and inaccessible controls. Keep intended scrolling regions, such as wide tables, contained and usable. Do not hide overflow merely to conceal a broken layout.
- Adapt navigation, columns, cards, typography, spacing, forms, media, and animations to the available space. Keep content and primary actions accessible on every device, including touch devices without hover.
- Include desktop, tablet, and mobile image previews in the approval step before changing implementation code.
- After approved implementation, verify representative widths of 360px and 390px (mobile), 768px and 1024px (tablet), and 1280px and 1440px (desktop), plus widths immediately around affected existing breakpoints. Check portrait and landscape layouts where relevant.
- Inspect actual rendered UI and interactions at these sizes, including menus, forms, modals, sliders, long content, and relevant UI states. Fix layout regressions within the approved scope before marking the work complete; report any unverified sizes or interactions.
## Keep changes focused and verify them
- Inspect a similar existing page or component before implementing a new feature, and follow its naming, structure, and conventions.
- Keep changes limited to the request. Preserve unrelated work and avoid unnecessary file creation, dependency changes, and refactoring.
- Preserve responsive layouts, semantic HTML, keyboard interaction, and accessible labels when modifying UI.
- Review the diff for duplicated markup, styles, and behavior. For application changes, run appropriate available checks; use `npm run build` when relevant and report any checks that could not run.
- In the final response, briefly state what changed and what was verified.
