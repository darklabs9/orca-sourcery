import { assert, test } from 'orca/testing'
import { parseNote, fromDiscussions, requestReview, thread, stats } from './reviews.ts'
import { slugOf, pathOf } from './gitlab.ts'
const mr = {
  repo: 'studio/app',
  iid: 42,
  title: 'Cache',
  url: 'https://gitlab.example.org/studio/app/-/merge_requests/42',
  branch: 'cache',
  base: 'main'
}
const note = {
  author: { username: 'sourcery-ai' },
  body: '**🟠 High · Cache mismatch**\n\nCheck the key.\n\n[Fix in Cursor](https://example.org)',
  resolvable: true,
  position: { new_path: 'cache.ts', new_line: 4 },
  created_at: '2026-01-02'
}
const row = { id: 'a'.repeat(40), notes: [note] }
test('headline, severity, location and no IDE shortcut', () => {
  const f = parseNote(note, row, mr.url)
  assert.equal(f.title, 'Cache mismatch')
  assert.equal(f.severity, 'High')
  assert.equal(f.line, 4)
  assert.equal(f.body, 'Check the key.')
})
test('summary threads are not additional issues', () => {
  const summary = { ...note, position: null, body: "Hey - I've found 1 issue" }
  const review = fromDiscussions(mr, [row, { notes: [summary] }])
  assert.equal(review.findings.length, 1)
  assert.equal(stats([note, summary]).open, 1)
})
test('filter other authors and keep resolved history', () => {
  const s = stats([note, { ...note, resolved: true }, { ...note, author: { username: 'other' } }])
  assert.equal(s.open, 1)
  assert.equal(s.resolved, 1)
  assert.equal(s.counts.high, 1)
})
test('review guide and issue progress', () => {
  const guide = { ...note, position: null, body: "## Reviewer's Guide\n\n### Updates\n\nCache" }
  const linked = { ...guide, body: '### Linked issues\n**[TEST-9](https://example.org) Cache** · 1 of 3 met' }
  const r = fromDiscussions(mr, [{ notes: [guide] }, { notes: [linked] }])
  assert.ok(r.summary.includes('Cache'))
  assert.ok(r.stats?.linked[0]?.includes('1 of 3 met'))
})
test('unsupported command or invalid discussion fails before network access', async () => {
  await assert.rejects(requestReview(mr, 'dismiss'))
  await assert.rejects(thread(mr, '../admin', 'resolve', ''))
})
test('host and project scope', () => {
  assert.equal(slugOf('git@other.com:app/site.git', 'gitlab.example.org'), null)
  assert.equal(pathOf('a/b/c', 9), 'projects/a%2Fb%2Fc/merge_requests/9')
  assert.throws(() => pathOf('a/../b', 3))
})
import { parseUsage } from './usage.ts'
test('parse the billing card without saving unrelated pasted text', () => {
  const u = parseUsage(
    'Usage 2,150 lines reviewed this billing period\nResets 2 March 2027\nIncluded 2,150 of 80,000\n2 seats × 40,000 lines'
  )
  assert.equal(u.total - u.used, 77850)
  assert.equal(u.seats, 2)
  assert.equal(u.reset, '2 March 2027')
  assert.throws(() => parseUsage('No billing data'))
})
