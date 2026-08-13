---
name: playground
description: Creates interactive HTML playgrounds — self-contained single-file explorers that let users configure something visually through controls, see a live preview, and copy out a prompt. Use when the user asks to make a playground, explorer, or interactive tool for a topic, when the user says "show me in a playground", or when a visual, layout, or user-interface choice is about to be presented as a list of prose options.
---

# Playground Builder

A playground is a self-contained HTML file with interactive controls on one side, a live preview on the other, and a prompt output at the bottom with a copy button. The user adjusts controls, explores visually, then copies the generated prompt back into the AI.

## When to use this skill

When the user asks for an interactive playground, explorer, or visual tool for a topic — especially when the input space is large, visual, or structural and hard to express as plain text.

## How to use this skill

1. **Identify the playground type** from the user's request
2. **Load the matching template** using the `skill` tool:
   - `playground/templates/design-playground` — Visual design decisions (components, layouts, spacing, color, typography)
   - `playground/templates/data-explorer` — Data and query building (SQL, APIs, pipelines, regex)
   - `playground/templates/concept-map` — Learning and exploration (concept maps, knowledge gaps, scope mapping)
   - `playground/templates/document-critique` — Document review (suggestions with approve/reject/comment workflow)
   - `playground/templates/diff-review` — Code review (git diffs, commits, PRs with line-by-line commenting)
   - `playground/templates/code-map` — Codebase architecture (component relationships, data flow, layer diagrams)
3. **Follow the template** to build the playground. If the topic doesn't fit any template cleanly, use the one closest and adapt.
4. **Open in browser.** After writing the HTML file, run `xdg-open <filename>.html` (Linux) or `open <filename>.html` (macOS) to launch it in the user's default browser.

## Core requirements (every playground)

- **Single HTML file.** Inline all CSS and JS. No external dependencies.
- **Live preview.** Updates instantly on every control change. No "Apply" button.
- **Prompt output.** Natural language, not a value dump. Only mentions non-default choices. Includes enough context to act on without seeing the playground. Updates live.
- **Copy button.** Clipboard copy with brief "Copied!" feedback.
- **Sensible defaults + presets.** Looks good on first load. Include 3-5 named presets that snap all controls to a cohesive combination.
- **Dark theme.** System font for UI, monospace for code/values. Minimal chrome.

## State management pattern

Keep a single state object. Every control writes to it, every render reads from it.

```javascript
const state = { /* all configurable values */ };

function updateAll() {
  renderPreview(); // update the visual
  updatePrompt();  // rebuild the prompt text
}
// Every control calls updateAll() on change
```

## Prompt output pattern

```javascript
function updatePrompt() {
  const parts = [];

  // Only mention non-default values
  if (state.borderRadius !== DEFAULTS.borderRadius) {
    parts.push(`border-radius of ${state.borderRadius}px`);
  }

  // Use qualitative language alongside numbers
  if (state.shadowBlur > 16) parts.push('a pronounced shadow');
  else if (state.shadowBlur > 0) parts.push('a subtle shadow');

  prompt.textContent = `Update the card to use ${parts.join(', ')}.`;
}
```

## Decision playgrounds — deciding by seeing

When the playground exists to settle a design or layout choice (rather than to explore a
topic), these rules apply on top of the core requirements:

- **Offer the playground instead of prose options.** When a visual or interactive choice
  would otherwise go out as a list of described alternatives, build the playground that
  renders every option live and let the user pick by seeing.
- **Model the REAL context, not an idealized mock.** Before writing any HTML, read the
  actual component source, take a screenshot, or measure the real thing — never build the
  mock from memory. Render the actual device frame at its true dimensions, the existing
  chrome and sibling components, the house style, and realistic data. Model the real
  architecture (if a surface is always-on behind the element, render it; if the element
  sits over variable content like a photo slideshow, cycle realistic states — bright, dark,
  busy — behind it). A playground built on a wrong premise wastes the entire round.
- **One control per open question.** Every point of contention gets its own toggle or
  slider so each can be settled independently. When options carry different costs, put the
  cost front and center in the playground (for example a running cost readout that moves
  with the choices).
- **Expect several tight micro-refinement rounds.** The user drives adjustment cycles —
  size, position, corner, overflow behavior — before locking. When a requested tweak has no
  control, prefer adding the control over hand-editing a value; re-open the playground
  after each file edit. Do not push for a single approval or implement in the real
  component until the playground is right.
- **The prompt records every settled choice, defaults included.** The core "only mention
  non-default values" rule does not apply here — the playground's whole output IS the
  decision, so the final prompt states each chosen option explicitly whether or not it was
  the default.
- **Spatial and layout problems get a coordinate grid.** Render a labelled coordinate grid
  (center line marked) over the real frame, draw each component's measured bounding box
  with its x/y/width/height, include a coordinate table, and detect overlaps automatically
  — so placement is verified against real coordinates, not eyeballed, and new controls are
  checked against the existing map before they are added. Make the grid and boxes a
  toggle, off by default, so the measurement layer never fights deciding by seeing.

## Common mistakes to avoid

- Prompt output is just a value dump → write it as a natural instruction
- Too many controls at once → group by concern, hide advanced in a collapsible section
- Preview doesn't update instantly → every control change must trigger immediate re-render
- No defaults or presets → starts empty or broken on load
- External dependencies → if CDN is down, playground is dead
- Prompt lacks context → include enough that it's actionable without the playground
