#!/usr/bin/env node
/**
 * Everything `pnpm build` does before `nuxt build`:
 *
 *   1. notes PDFs — only on your machine: prints any notes sheet that
 *                   changed to public/notes/en/<section>.pdf with local
 *                   headless Chrome (scripts/notes-pdf.mjs). Skipped in CI and
 *                   with SKIP_NOTES_PDF=1 — the committed PDFs are the source.
 *   2. gating      — Pro and draft lesson bodies out of everything public
 *                   (scripts/gate-content.mjs)
 *   3. lesson meta — minutes / kind / quiz per lesson (app/data/lesson-meta.json)
 *   4. indexes     — the search index, public/ask-index.json for the MCP
 *                   server, llms.txt and the /raw/*.md files
 *
 * So the whole publishing loop is: edit the markdown in content/en → pnpm build →
 * commit → push.
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit' })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

// Notes PDFs: print the sheets that changed (needs Chrome; starts its own dev
// server only when something is stale). Never fails the build.
if (process.env.CI || process.env.SKIP_NOTES_PDF) {
  console.log('[prebuild] notes PDFs skipped (CI or SKIP_NOTES_PDF) — using the committed files')
} else {
  const r = spawnSync('node', ['scripts/notes-pdf.mjs'], { cwd: ROOT, stdio: 'inherit' })
  if (r.status !== 0) console.warn('[prebuild] notes PDFs could not be printed — building with the committed files')
}

run('node', ['scripts/gate-content.mjs'])
run('node', ['scripts/lesson-meta.mjs'])
run('node', ['scripts/build-search-index.mjs'])
