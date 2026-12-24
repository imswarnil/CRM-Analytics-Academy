#!/usr/bin/env node
/**
 * Everything `pnpm build` does before `nuxt build`:
 *
 *   1. gating      — Pro and draft lesson bodies out of everything public
 *                   (scripts/gate-content.mjs)
 *   2. lesson meta — minutes / kind per lesson (app/data/lesson-meta.json)
 *   3. indexes     — the search index, public/ask-index.json for the MCP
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

run('node', ['scripts/gate-content.mjs'])
run('node', ['scripts/lesson-meta.mjs'])
run('node', ['scripts/build-search-index.mjs'])
