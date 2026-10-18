/**
 * Playground plugin for OpenCode
 *
 * Provides interactive HTML playground generation via the `playground` skill.
 * Skills are discovered by OpenCode's native skill tool from the symlinked directory.
 *
 * Skills available:
 *   playground                               — main skill, identifies type and builds HTML
 *   playground/templates/design-playground  — visual design decisions
 *   playground/templates/data-explorer      — SQL, APIs, pipelines, regex
 *   playground/templates/concept-map        — learning and exploration
 *   playground/templates/document-critique  — document review workflow
 *   playground/templates/diff-review        — git diff line-by-line commenting
 *   playground/templates/code-map           — codebase architecture diagrams
 */

// Dual V1+V2 no-op shape (OpenCode 2.0 requires a default export with id + setup;
// OpenCode 1.18.29+ accepts the same object via server()). Only `default` is
// exported — V1 treats every export as a plugin.
export default {
  id: "playground",
  setup() {},
  async server() {
    return {};
  },
};
