# Notion Formatting Chrome Extension MVP Product Spec

## Purpose

Define the current MVP execution contract for the Notion Formatting Chrome Extension so implementation issues can proceed from one consistent product and architecture baseline.

This document replaces the earlier layout-enhancement MVP direction for the current execution phase. The MVP is a selection formatting tool, not a page styling assistant.

## Audience

- Product and architecture reviewers validating MVP scope.
- Extension implementers working on MV3, content script, formatting core, popup, side panel, clipboard, storage, and verification issues.
- Reviewers checking privacy, permission, Notion DOM, and manual QA boundaries.

## Source Of Truth Status

Status: active source of truth for the current MVP, pending owner review of the open decisions listed below.

Use this document for ERI-14 and downstream implementation issues. The older Layout Assistant spec and plan remain historical reference for reusable engineering principles only. They do not define the current MVP feature scope.

## Assumptions

- The extension targets Chrome Manifest V3.
- The implementation stack remains WXT, React, TypeScript, and Vitest unless a later architecture issue records a justified change.
- The product is privacy-conscious and local by default.
- The extension does not use the Notion API for MVP.
- The extension reads only the user's current explicit browser selection on supported Notion pages.
- Real Notion pages remain a required manual verification surface because Notion DOM structure is not stable.

## MVP Goal

Let a user select content in Notion, open the extension, preview a formatted text result, and copy that result to the clipboard.

The MVP flow is:

1. User selects content in a supported Notion page.
2. User opens the toolbar popup or side panel.
3. Extension reads the current explicit selection through the content script.
4. Extension converts the selection snapshot into a deterministic formatted text result.
5. User reviews the result in the side panel preview.
6. User clicks Copy to place the preview result on the clipboard.

## Output Format Decision

Execution default for MVP review: support both Markdown and plain text.

- Markdown is the default output mode.
- Plain text is the fallback output mode for users who need unformatted copying.
- The preview and clipboard output must always match the currently selected mode.
- Formatting core must expose output mode as an explicit option, not as UI-only behavior.

Review gate: the owner should confirm this decision before ERI-16, ERI-19, or ERI-21 enters implementation. If the owner chooses a narrower MVP, downstream issues should reduce scope to either Markdown-only or plain-text-only.

## Surface Responsibilities

### Content Script

The content script owns Notion page detection and selection extraction.

It should:

- Detect supported Notion pages and relevant route changes.
- Read the current explicit browser selection using standard Selection API behavior first.
- Produce a normalized selection snapshot for the formatting core.
- Return clear status values for supported page with selection, no selection, unsupported page, and extraction failure.
- Avoid writing into Notion editor content.
- Avoid simulating Notion editor clicks or editing operations.
- Avoid using brittle deep Notion DOM selectors as the only extraction path.

### Formatting Core

The formatting core owns deterministic conversion from selection snapshot to output text.

It should:

- Run without DOM, Chrome APIs, React, or browser globals.
- Define shared types such as `SelectionDocument`, block structures, inline fragments, output mode, and formatting result.
- Support empty selection as an explicit state.
- Support at least paragraphs, headings, lists, and code blocks in fixtures.
- Produce stable output for the same input.

It should not:

- Read directly from Notion DOM.
- Call Chrome extension APIs.
- Persist user content.
- Perform AI rewriting or content generation.

### Side Panel

The side panel is the primary preview and copy surface for the MVP.

It should:

- Request the current selection snapshot through the message contract.
- Show loading, preview, no selection, unsupported page, and error states.
- Let users switch between Markdown and plain text output modes after owner approval of the output decision.
- Provide a refresh action to re-read the current selection.
- Provide the Copy action and any fallback UI needed when clipboard write fails.

It should not:

- Read Notion DOM directly.
- Modify the Notion page.
- Store selected Notion content.

### Popup

The popup is a lightweight entry and status surface.

It should:

- Show whether the current page is supported.
- Show whether the extension can detect a current selection state.
- Provide an entry point to open or focus the side panel.
- Optionally expose the current output mode or a compact setting control if this does not duplicate the full preview surface.

It should not:

- Become the primary full-preview surface.
- Read Notion DOM directly.
- Request broad permissions only to render richer UI.

### Background Service Worker

The background service worker should stay minimal.

It may:

- Open or configure the side panel when Chrome APIs require a background context.
- Relay or coordinate messages when required by MV3 context boundaries.

It should not:

- Store selection bodies.
- Format content as a hidden background workflow unless a later architecture issue records why this is needed.
- Perform automatic clipboard operations.

### Storage

Storage is for settings and user preferences only.

Allowed MVP storage:

- Output mode preference after the owner confirms the final output decision.
- UI preferences that do not contain page content.
- Minimal extension settings required for predictable behavior.

Disallowed MVP storage:

- Selected Notion text.
- Historical selections.
- Notion page body content.
- Notion page URLs unless a later decision explicitly approves a need.
- Notion API tokens.

## State Model

Implementers should use explicit state names rather than ambiguous strings in each context.

Minimum states:

- `supported_with_selection`: supported Notion page and a readable non-empty selection.
- `no_selection`: supported Notion page but no explicit user selection or empty selection.
- `unsupported_page`: current page is not in the supported Notion URL scope.
- `content_script_unavailable`: UI cannot reach the content script.
- `extraction_error`: content script reached the page but could not safely read the selection.
- `formatting_error`: selection snapshot exists but formatting failed.
- `clipboard_success`: copy action completed.
- `clipboard_error`: copy action failed and fallback should be shown.

Exact enum names may change in implementation, but these states must remain distinguishable in behavior and tests.

## Privacy And Permission Boundaries

MVP privacy constraints:

- Do not upload Notion page content.
- Do not save selected content.
- Do not call the Notion API.
- Do not require a Notion token.
- Do not send content to AI services.
- Do not directly modify the Notion page.
- Do not automatically copy without a user action.
- Do not read from the user's clipboard.

MVP permission posture:

- Use `storage` only for settings.
- Use `sidePanel` for the primary preview surface.
- Limit host permissions to supported Notion domains.
- Avoid `clipboardRead`.
- Avoid broad permissions such as `<all_urls>`.
- Avoid `tabs`, `scripting`, or `clipboardWrite` unless a later implementation issue proves they are required and records the reason.

## Supported Notion Scope

Initial supported URL scope should be narrow and reviewable:

- `https://www.notion.so/*`
- `https://notion.so/*`
- `https://*.notion.site/*`, if product and architecture reviewers confirm public Notion pages are in MVP.

If public `notion.site` support creates permission, privacy, or DOM complexity that exceeds MVP, it should be deferred.

## Reusable Content From Legacy Layout Assistant Docs

The following ideas from the older docs remain reusable:

- WXT, React, TypeScript, Chrome MV3, and Vitest as a practical implementation stack.
- Clear boundaries between extension entry points, content script, pure domain logic, storage adapter, and UI.
- Privacy-conscious default behavior.
- No Notion API in MVP.
- No AI dependency in MVP.
- Minimal permissions.
- Manual verification on real Notion pages.
- Browser-level checks for extension behavior.

## Legacy Content Demoted To Future Or Non-MVP

The following earlier Layout Assistant features are not part of the current MVP:

- Page-level layout presets.
- Typography density and page width controls.
- Heading hierarchy visual styling.
- List, callout, media, and code block style enhancement.
- Injected Notion page style changes.
- Reversible style rollback model.
- In-page floating overlay entry.
- Return-to-top action.
- Page navigation based on headings.
- Template marketplace.
- AI layout suggestions.
- Direct editing, restructuring, or restyling of Notion content.

These items may be reconsidered later only through a new product or architecture decision.

## Non-Goals

The MVP does not:

- Modify Notion page content.
- Apply visual layout changes to Notion pages.
- Use the Notion API.
- Use AI features.
- Upload page content.
- Store selected content.
- Implement cloud sync.
- Implement a template marketplace.
- Support every Notion block type.
- Replace manual validation on real Notion pages.

## Acceptance Criteria

The MVP specification is ready for implementation when:

- The main flow is documented as selection -> preview -> copy.
- Markdown and plain text output mode handling is either approved as written or narrowed by the owner.
- Side panel and popup responsibilities are approved as written or adjusted by the owner.
- Empty selection, unsupported page, extraction error, formatting error, and clipboard error states are represented in the implementation plan.
- Privacy boundaries explicitly forbid saving selected content, uploading page content, calling Notion API, and modifying Notion pages.
- Legacy layout-enhancement content is clearly marked as future or non-MVP for this execution phase.

## Manual Verification Requirements

Later implementation issues should include manual checks for:

- Supported Notion page with paragraph selection.
- Supported Notion page with heading selection.
- Supported Notion page with list selection.
- Supported Notion page with code block selection.
- Cross-block selection.
- Supported Notion page with no selection.
- Unsupported non-Notion page.
- Extension reload while Notion is open.
- Notion route change without full page reload.
- Clipboard copy success.
- Clipboard write failure fallback.
- Storage inspection confirming no selected content is saved.
- Manifest permission review.

## Open Questions

- Owner approval: confirm both Markdown and plain text for MVP, or narrow to one output format.
- Owner approval: confirm side panel as primary preview/copy surface and popup as lightweight entry/status surface.
- Architecture approval: decide whether `notion.site` public pages are included in MVP host permissions.
- Architecture approval: decide whether any implementation evidence justifies `clipboardWrite`; default is no.
- Product approval: decide which UI preferences, if any, should persist in `chrome.storage.sync` versus `chrome.storage.local`.

## Change Summary

- Reframes the current MVP from layout/style enhancement to selection formatting.
- Defines the selection -> preview -> copy user flow.
- Sets a reviewable output-format default of Markdown plus plain text.
- Defines popup and side panel responsibility boundaries.
- Records privacy, permission, storage, and Notion DOM constraints.
- Separates reusable legacy architecture ideas from future/non-MVP layout assistant features.
