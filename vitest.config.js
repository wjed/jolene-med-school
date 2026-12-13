import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    // Claude Code sessions keep their own copies of the repo under .claude/worktrees.
    exclude: [...configDefaults.exclude, '.claude/**'],
  },
});
