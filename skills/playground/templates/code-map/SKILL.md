---
name: code-map
description: Template for codebase architecture playgrounds — component relationships, data flow, layer diagrams with interactive commenting
---

# Code Map Template

Use this template when the playground is about visualizing codebase architecture: component relationships, data flow, layer diagrams, system architecture with interactive commenting for feedback.

## Layout

```
+-------------------+----------------------------------+
|                   |                                  |
|  Controls:        |  SVG Canvas                      |
|  • View presets   |  (nodes + connections)           |
|  • Layer toggles  |  with zoom controls              |
|  • Connection     |                                  |
|    type filters   |  Legend (bottom-left)            |
|                   |                                  |
|  Comments (n):    +----------------------------------+
|  • List of user   |  Prompt output                   |
|    comments with  |  [ Copy Prompt ]                 |
|    delete buttons |                                  |
+-------------------+----------------------------------+
```

## Control types for code maps

| Decision | Control | Example |
|---|---|---|
| System view | Preset buttons | Full System, Chat Flow, Data Flow |
| Visible layers | Checkboxes | Client, Server, SDK, Data, External |
| Connection types | Checkboxes with color indicators | Data Flow, Tool Calls, Events |
| Component feedback | Click-to-comment modal | Opens modal with textarea |
| Zoom level | +/−/reset buttons | Scale SVG for detail |

## Canvas rendering

Use an `<svg>` element with dynamically generated nodes and paths:

```javascript
const nodes = [
  { id: 'api-client', label: 'API Client', subtitle: 'src/api/client.ts',
    x: 100, y: 50, w: 140, h: 45, layer: 'client', color: '#dbeafe' },
];

const connections = [
  { from: 'api-client', to: 'server', type: 'data-flow', label: 'HTTP' },
];

function renderDiagram() {
  const visibleNodes = nodes.filter(n => state.layers[n.layer]);
  connections.forEach(c => drawConnection(c));
  visibleNodes.forEach(n => drawNode(n));
}
```

## Connection types and styling

| Type | Color | Style |
|---|---|---|
| `data-flow` | Blue (#3b82f6) | Solid |
| `tool-call` | Green (#10b981) | Dashed (6,3) |
| `event` | Red (#ef4444) | Short dash (4,4) |
| `dependency` | Gray (#6b7280) | Dotted |

Use SVG markers for arrowheads:

```html
<marker id="arrowhead-blue" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
  <polygon points="0 0, 8 3, 0 6" fill="#3b82f6"/>
</marker>
```

## Comment system

1. **Click node** → open modal with component name, file path, textarea
2. **Save comment** → add to sidebar list, mark node with colored border
3. **Delete comment** → remove from list, update node, regenerate prompt

```javascript
state.comments.push({
  id: Date.now(),
  target: node.id,
  targetLabel: node.label,
  targetFile: node.subtitle,
  text: userInput
});
```

## Prompt output for code maps

```
This is the [PROJECT NAME] architecture, focusing on the [visible layers].

Feedback on specific components:

**API Client** (src/api/client.ts):
I want to add retry logic with exponential backoff here.
```

Only include comments the user added. Mention which layers are visible if not showing the full system.

## Layer color palette (light theme)

| Layer | Node fill |
|---|---|
| Client/UI | #dbeafe (blue-100) |
| Server/API | #fef3c7 (amber-100) |
| SDK/Core | #f3e8ff (purple-100) |
| Agent/Logic | #dcfce7 (green-100) |
| Data | #fce7f3 (pink-100) |
| External | #fbcfe8 (pink-200) |

## Pre-populating with real data

For a specific codebase:
- **Nodes:** 15-25 key components with real file paths
- **Connections:** 20-40 relationships based on actual imports/calls
- **Layers:** Logical groupings (UI, API, Business Logic, Data, External)
- **Presets:** "Full System", "Frontend Only", "Backend Only", "Data Flow"

## Example topics

- Codebase architecture explorer (modules, imports, data flow)
- Microservices map (services, queues, databases, API gateways)
- React component tree (components, hooks, context, state)
- Agent system (prompts, tools, skills, subagents)
- Plugin/extension architecture (core, plugins, hooks, events)
