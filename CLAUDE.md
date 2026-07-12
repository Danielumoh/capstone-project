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