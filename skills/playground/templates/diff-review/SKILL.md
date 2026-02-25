---
name: diff-review
description: Template for code diff review playgrounds — git commits, pull requests, line-by-line commenting
---

# Diff Review Template

Use this template when the playground is about reviewing code diffs: git commits, pull requests, code changes with interactive line-by-line commenting for feedback.

## Layout

```
+-------------------+----------------------------------+
|                   |                                  |
|  Commit Header:   |  Diff Content                    |
|  • Hash           |  (files with hunks)              |
|  • Message        |  with line numbers               |
|  • Author/Date    |  and +/- indicators              |
|                   |                                  |
+-------------------+----------------------------------+
|  Prompt Output Panel (fixed bottom-right)            |
|  [ Copy All ]                                        |
|  Shows all comments formatted for prompt             |
+------------------------------------------------------+
```

## Control types for diff review

| Feature | Control | Behavior |
|---|---|---|
| Line commenting | Click any diff line | Opens textarea below the line |
| Comment indicator | Badge on commented lines | Shows which lines have feedback |
| Save/Cancel | Buttons in comment box | Persist or discard comment |
| Copy prompt | Button in prompt panel | Copies all comments to clipboard |

## Diff data structure

```javascript
const diffData = [
  {
    file: "path/to/file.ts",
    hunks: [
      {
        header: "@@ -41,13 +41,13 @@ function context",
        lines: [
          { type: "context", oldNum: 41, newNum: 41, content: "unchanged line" },
          { type: "deletion", oldNum: 42, newNum: null, content: "removed line" },
          { type: "addition", oldNum: null, newNum: 42, content: "added line" },
        ]
      }
    ]
  }
];
```

## Line type styling

| Type | Background | Text Color | Prefix |
|---|---|---|---|
| `context` | transparent | default | ` ` |
| `addition` | green tint | green | `+` |
| `deletion` | red tint | red | `-` |
| `hunk-header` | blue tint | blue | `@@` |

Dark mode: use `rgba(46,160,67,0.15)` for additions, `rgba(248,81,73,0.15)` for deletions.

## Comment system

```javascript
const comments = {}; // { lineId: commentText }

function saveComment(lineId) {
  const textarea = document.getElementById(`textarea-${lineId}`);
  const comment = textarea.value.trim();
  if (comment) {
    comments[lineId] = comment;
  } else {
    delete comments[lineId];
  }
  renderDiff();
  updatePromptOutput();
}
```

## Prompt output format

```javascript
function updatePromptOutput() {
  let output = 'Code Review Comments:\n\n';
  Object.keys(comments).forEach(lineId => {
    const lineEl = document.querySelector(`[data-line-id="${lineId}"]`);
    output += `📍 ${lineEl.dataset.file}:${lineEl.dataset.lineNum}\n`;
    output += `   Code: ${lineEl.dataset.content.trim()}\n`;
    output += `   Comment: ${comments[lineId]}\n\n`;
  });
  promptContent.textContent = output;
}
```

## Pre-populating with real data

To create a diff viewer for a specific commit:

1. Run `git show <commit> --format="%H%n%s%n%an%n%ad" -p`
2. Parse the output into the `diffData` structure
3. Include commit metadata in the header section

## Example topics

- Git commit review (single commit diff with line comments)
- Pull request review (multiple files, line-level comments)
- Before/after refactoring comparison
- Security audit (findings per line)
