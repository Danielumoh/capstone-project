# Two-Branch Workflow

This repository uses a two-branch workflow to compare prompt styles and implementation quality.

Principles

- `round1-vague-prompt`: exploratory branch created from `main` (or current base). Use for quick, high-level prompts and fast prototypes. Keep iterations small.
- `round2-precise-prompt`: refinement branch. Implement final behaviour, add tests, accessibility, and polishing. This branch should be the one used for CI and final verification.

Recommended steps

1. Create `round1-vague-prompt` and implement a fast prototype.
2. Commit small, focused changes; avoid adding build outputs or generated files.
3. Create `round2-precise-prompt` from `round1-vague-prompt` (or `main`) and refine the implementation.
4. Add tests and run `npm test` (or `pnpm test`) locally; fix failures.
5. Use `git diff --name-status round1-vague-prompt..round2-precise-prompt` to list changed files.
6. Use `git diff round1-vague-prompt..round2-precise-prompt -- path/to/file` to inspect file-level changes.
7. Document major design and behavior differences in this file or a short PR summary.

Inspecting branches locally

- To avoid frequent branch switching, use `git worktree`:

```bash
git worktree add ../ai-capstone-round1 round1-vague-prompt
code -n . ../ai-capstone-round1
```

This opens two windows so you can compare files side-by-side.

When to merge

- Merge `round2-precise-prompt` into `main` only after tests pass and a reviewer confirms the changes.
