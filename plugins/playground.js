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

export const PlaygroundPlugin = async () => {
  return {};
};
