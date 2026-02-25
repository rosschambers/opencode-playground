# opencode-playground

An [OpenCode](https://opencode.ai) plugin that adds a `playground` skill — builds interactive, self-contained HTML files with live controls, a visual preview, and a copyable prompt output.

Port of the [Anthropic Claude playground plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground) for OpenCode.

## What it does

When you ask OpenCode to make a playground for something, it:

1. Picks the right template for your topic
2. Builds a single self-contained HTML file (no external dependencies)
3. Opens it in your browser

The HTML has interactive controls on one side, a live preview on the other, and a prompt output at the bottom you can copy back into OpenCode.

## Templates

| Template | Use for |
|---|---|
| `design-playground` | Visual design — components, spacing, color, typography |
| `data-explorer` | SQL builders, API designers, regex, cron schedules |
| `concept-map` | Learning, knowledge gap mapping, architecture exploration |
| `document-critique` | Review docs with approve/reject/comment workflow |
| `diff-review` | Code review with line-by-line comments |
| `code-map` | Codebase architecture diagrams with click-to-comment |

## Installation

### Manual

```bash
# Clone the repo
git clone https://github.com/rosschambers/opencode-playground.git ~/.config/opencode/opencode-playground

# Symlink the plugin
mkdir -p ~/.config/opencode/plugins
ln -s ~/.config/opencode/opencode-playground/plugins/playground.js ~/.config/opencode/plugins/playground.js

# Symlink the skills
mkdir -p ~/.config/opencode/skills
ln -s ~/.config/opencode/opencode-playground/skills/playground ~/.config/opencode/skills/playground
```

Restart OpenCode.

### As a submodule (opencode-profile)

See [opencode-profile](https://github.com/rosschambers/opencode-profile) — setup.sh handles symlinking automatically.

## Usage

Just ask:

> "Make a playground for SQL query building"
> "Create a design playground for button styles"
> "Build a concept map playground for the React rendering model"

OpenCode will load the matching template and write an HTML file to your current directory, then open it in your browser.

## License

MIT
