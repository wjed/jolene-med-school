import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this repo at https://wjed.github.io/jolene-med-school/,
// so the build (and `npm run preview` of it) needs that sub-path.
// `npm run dev` stays at the root: http://localhost:5173/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/jolene-med-school/' : '/',
  plugins: [react(), tailwindcss()],
  // Claude Code sessions keep their own copies of the repo under .claude/worktrees.
  server: { watch: { ignored: ['**/.claude/**'] } },
}))
