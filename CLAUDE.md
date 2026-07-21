# CLAUDE.md

## Stack

- Runtime: Node.js (LTS)
- Language: TypeScript (strict mode)
- Package manager: npm
- Testing: [fill in once decided — e.g. Jest, Vitest]

## Conventions

- Commits follow Conventional Commits (feat, fix, chore, docs, refactor, test)
- Files: camelCase for utilities, PascalCase for classes/types
- Prefer named exports over default exports
- Explicit return types on exported functions
- Run `npm run build` and `npm run lint` before committing

## Project structure

- `src/` — source code
- `dist/` — compiled output (not committed)

## Notes for AI assistants

- Ask before adding new dependencies
- Keep functions small and single-purpose
- Favor type inference where obvious; be explicit at public boundaries
- Explain non-obvious logic with a short comment, not a paragraph

## Branching Workflow

- Use a two-branch pattern for feature exploration and refinement:
  - `round1-vague-prompt`: exploratory, fast prototypes generated from vague prompts. Keep changes small and focused; tests optional but encouraged.
  - `round2-precise-prompt`: production-ready implementation based on a precise prompt. Add tests, accessibility, and polish here.
- Commit only source files and hand-written artifacts. Do not commit generated build artifacts, node_modules, or editor temp files.
- Run the test suite on `round2-precise-prompt` before merging. Ensure `vitest` (or chosen test runner) passes.
- After both branches are ready, compare diffs and document key differences in `WORKFLOW.md`.
- Update this file whenever the branching process or conventions change.
