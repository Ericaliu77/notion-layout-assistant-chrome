# Notion Layout Assistant Design

> Status: legacy / future reference for the current MVP. The active source of truth for ERI-14 and downstream work is `docs/superpowers/specs/2026-07-06-notion-formatting-mvp-spec.md`.
>
> This document describes an earlier Layout Assistant direction based on page-level style and layout enhancement. For the current MVP, do not treat layout presets, typography controls, injected styles, rollback state, or the in-page floating entry as implementation requirements. Reuse only the stack, privacy, testing, and extension-boundary principles unless a later product decision explicitly revives layout enhancement.

## Goal

Build a privacy-conscious, non-AI-by-default Chrome extension for Notion layout assistance, while organizing the project around a spec-driven AI-assisted engineering workflow: brainstorm -> design spec -> implementation plan -> TDD implementation -> verification -> documentation.

The product should provide reliable Notion-specific layout presets, typography controls, structure/navigation improvements, and reversible style changes, with a modular architecture that keeps future AI-powered layout suggestions optional rather than required.

## Product Positioning

The extension helps users improve the readability, structure, and visual consistency of Notion pages. It is not a web clipper, template marketplace, AI writing assistant, or replacement editor.

The initial product value comes from deterministic local layout improvements:

- Page-level layout presets
- Typography and density controls
- Heading and navigation improvements
- List, callout, media, and code block readability enhancements
- Reversible style changes that do not modify the user's Notion content

The product should take practical inspiration from successful Chrome tools:

- Notion Boost and notion-enhancer for reliable Notion-specific customization
- Grammarly for lightweight, contextual, reviewable assistance patterns without requiring AI
- Sider and Monica for a focused side-panel workflow, without making AI chat the core experience

## AI Boundary

The initial product must not depend on user-facing AI features. Core behavior should work locally through deterministic layout rules, user-configurable presets, and safe DOM/CSS enhancements.

AI belongs primarily to the engineering workflow for this phase. Codex should be used to plan architecture, define milestones, generate implementation tasks, write and review code, create tests, verify browser behavior, and maintain documentation.

The architecture should leave room for optional AI features later, such as page-structure analysis, layout suggestions, or preset recommendations. Any future AI capability must be:

- Explicitly user-triggered
- Privacy-conscious
- Explainable
- Modular
- Removable without breaking the non-AI core

## MVP Scope

The MVP focuses on stable local Notion layout enhancement. It does not use the Notion API, does not upload Notion page content, does not include AI features, and does not implement web clipping.

### Core Features

- Enable or disable the extension on Notion pages
- Switch between layout presets:
  - Reading
  - Writing
  - Wiki
  - Database
- Adjust page width:
  - Standard
  - Wide
  - Focused reading
- Adjust typography density:
  - Default
  - Compact
  - Comfortable
- Improve heading hierarchy spacing and visual distinction
- Improve list readability with indentation and hierarchy cues
- Improve callout spacing, borders, and visual consistency
- Improve code block readability, with a reserved path for line numbers
- Improve image and media spacing, maximum width, and visual boundaries
- Provide a return-to-top action
- Provide a page navigation entry point based on headings
- Persist user settings
- Allow users to disable or roll back all enhancements

### Out Of Scope

- AI-powered layout analysis
- AI chat or writing assistance
- Notion API integration
- Web clipping
- Template marketplace functionality
- Editing or restructuring Notion content blocks
- Cloud sync outside Chrome extension storage
- Multi-browser support beyond keeping the architecture portable

## Interaction Model

### Popup

The toolbar popup is the MVP's primary control surface. It should support:

- Global enable/disable
- Current page status
- Preset selection
- Width selection
- Density selection
- Link to advanced settings

The popup should be lightweight and optimized for quick changes.

### In-Page Floating Entry

The content script should render a small floating entry only on Notion pages. It should support:

- Showing whether layout assistance is active
- Opening quick controls
- Toggling the current preset or enhancement state

The floating entry should stay unobtrusive and must not cover Notion editing controls.

### Side Panel

The side panel is reserved for later versions. The architecture should allow adding a side panel without rewriting the core settings, preset, or layout engine modules.

Likely future side panel responsibilities:

- Detailed page structure overview
- Preset customization
- Change preview and rollback history
- Optional future AI layout suggestions

## Technical Stack

- Extension framework: WXT
- Browser extension standard: Chrome Manifest V3
- Language: TypeScript
- UI: React
- Build tooling: Vite
- Styling: Tailwind CSS or CSS Modules, selected during implementation planning based on WXT project conventions
- Settings persistence: chrome.storage.sync
- Page state and rollback metadata: chrome.storage.local
- Unit tests: Vitest
- Browser behavior tests: Playwright
- Documentation: docs/superpowers/specs and docs/superpowers/plans

## Architecture

The codebase should be organized around small, focused modules with clear boundaries.

### Extension Entry Points

Responsible for WXT entry files, Manifest V3 configuration, background service worker, popup entry, and content script entry.

### Notion Detector

Responsible for:

- Detecting Notion page URLs
- Detecting Notion route changes in the single-page app
- Waiting for relevant Notion DOM containers
- Publishing page-ready events to the layout system

### Layout Engine

Responsible for turning settings and presets into deterministic layout behavior. It should not directly own UI state or storage.

Responsibilities:

- Resolve the active preset
- Convert settings into CSS class names, CSS variables, or style tokens
- Apply and remove extension-owned styles
- Avoid modifying Notion content data

### Preset System

Responsible for defining preset data:

- Reading
- Writing
- Wiki
- Database

Each preset should be represented as structured configuration rather than hard-coded UI behavior.

### Settings Store

Responsible for wrapping Chrome storage APIs:

- Read and write global settings
- Read and write per-page or page-state settings where needed
- Provide typed defaults
- Hide Chrome storage details from UI and layout modules

### Popup UI

Responsible for the toolbar popup interface and interactions. It should consume typed settings and preset APIs rather than reaching into DOM logic.

### Overlay UI

Responsible for the Notion page floating entry. It should be mounted and unmounted by the content script, and should communicate through shared settings and event interfaces.

### Rollback State

Responsible for tracking the active enhancement state so users can disable all extension effects. The MVP rollback model is style rollback, not content rollback, because the MVP must not mutate Notion content.

### Future AI Adapter

Reserved interface boundary for future optional AI features. The MVP should include architecture notes or type boundaries only if useful, but must not implement user-facing AI behavior.

The future adapter should not be imported by the non-AI layout core in a way that makes AI required.

## Data Flow

1. The content script detects a Notion page.
2. The settings store loads global and page-specific settings.
3. The preset system resolves the active layout configuration.
4. The layout engine converts the configuration into extension-owned styles.
5. The content script applies styles and mounts the floating entry.
6. The popup reads and updates settings through the settings store.
7. Setting changes notify the content script, which reapplies layout styles.
8. Disabling the extension removes extension-owned styles and unmounts overlay UI.

## Privacy And Safety

The MVP must be privacy-conscious by default:

- No Notion API token
- No background upload of page content
- No automatic AI calls
- Minimal host permissions limited to Notion domains
- Clear separation between Notion content and extension-owned UI/styles
- Reversible enhancements

Supported URL scope should be defined narrowly during implementation planning, with initial support for Notion web domains such as `notion.so` and `notion.site` if technically appropriate.

## AI-Assisted Engineering Workflow

The repository should make future Codex sessions predictable and safe. Work should follow this process:

1. Brainstorm and clarify the product intent.
2. Write a design spec defining scope, constraints, UX behavior, architecture, data flow, risks, and acceptance criteria.
3. Review and approve the spec before implementation planning.
4. Write an implementation plan with small, testable tasks, exact files, commands, expected results, and commit checkpoints.
5. Implement task by task using TDD where behavior is involved:
   - Write a failing test first
   - Verify the test fails for the expected reason
   - Implement the minimum code
   - Verify the test passes
   - Refactor only after green
6. Run fresh verification before claiming completion:
   - Build
   - Unit tests
   - Lint or typecheck
   - Browser behavior checks for extension features
7. Keep documentation updated:
   - Specs
   - Plans
   - Architecture notes
   - Verification commands
   - Known risks and follow-up work

## Acceptance Criteria

The MVP is acceptable when:

- The extension only activates on supported Notion pages.
- Users can enable and disable layout assistance.
- Users can switch between the initial layout presets.
- Users can adjust width and density settings.
- The popup controls persist settings.
- The in-page floating entry appears on Notion pages and does not appear elsewhere.
- Layout enhancements are applied through extension-owned styles.
- Disabling the extension removes extension-owned styles and overlay UI.
- The extension does not mutate Notion content.
- Core preset and settings logic has automated tests.
- The extension can be loaded into Chrome as an unpacked extension.
- Browser behavior has been manually or automatically verified.
- The repository contains this design spec, an implementation plan, and repeatable verification commands.

## Risks

### Notion DOM Instability

Notion is a single-page app with internal DOM structures that may change. The implementation should prefer stable selectors and CSS scoping, and avoid depending on fragile deep DOM paths where possible.

### Overlay Interference

The floating entry could cover Notion controls or distract from editing. The MVP should keep it small, movable or conservatively positioned, and easy to disable.

### Style Conflicts

Injected styles could conflict with Notion dark mode, themes, or user content. The layout engine should scope styles under extension-owned class names and test both light and dark mode where possible.

### Scope Creep

AI features, content editing, and Notion API integration are intentionally out of scope for the MVP. The architecture may reserve extension points, but the initial implementation should keep the non-AI core complete and dependable.

### Chrome Extension Complexity

Manifest V3 service workers, content scripts, storage, and page lifecycle events can introduce subtle bugs. The plan should include focused tests for pure logic and browser-level verification for extension behavior.

## Decisions Deferred To Implementation Planning

- Choose Tailwind CSS or CSS Modules based on WXT setup trade-offs.
- Decide exact supported Notion URL patterns.
- Do not create a dormant side panel entry in the MVP unless the implementation plan finds WXT requires it for a clean future boundary. Document the side panel boundary instead.
- Define the exact visual design of the popup and floating entry.
- Define the first set of CSS tokens for each preset.
