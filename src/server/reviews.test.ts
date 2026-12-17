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

import { projectFinding, updateBody } from './security.ts'
import { fixPrompt } from '../prompt.ts'

test('security prompts include reported fixes and locations and omit missing fields', () => {
  const prompt = fixPrompt(
    projectFinding({
      id: 2,
      title: 'Upgrade the library',
      file_path: 'path.json',
      line_start: 21,
      line_end: 32,
      fixed_versions: ['2.3.4'],
      issue_type: 'DEPENDENCY',
      package_name: 'widget'
    })
  )
  assert.ok(prompt.includes('<issue>\nUpgrade the library'))
  assert.ok(prompt.includes('<locations>\npath.json:21-32'))
  assert.ok(prompt.includes('widget: 2.3.4'))
  assert.ok(!/null|undefined|<fix_impact>/.test(prompt))
})

test('secret titles, descriptions and previews stay out of the sidebar and prompts', () => {
  const row = projectFinding({
    issue_type: 'SECRET',
    title: 'private value',
    description: 'private text',
    secret_preview: 'private preview'
  })
  assert.ok(!JSON.stringify(row).includes('private'))
  assert.ok(!fixPrompt(row).includes('private'))
})

test('security actions validate the identifier, severity and status', () => {
  const action = { key: 2, action: 'Override', value: 'HIGH', reason: 'reviewed' }
  const body = updateBody(action)
  assert.ok('severity_override' in body && body.severity_override === 'HIGH')
  assert.throws(() => updateBody({ ...action, key: -1 }))
  assert.throws(() => updateBody({ ...action, value: 'unknown' }))
  assert.throws(() => updateBody({ ...action, action: 'SOLVED' }))
})

test('security groups and findings omit absent fields in Orca messages', () => {
  const shared = {
    id: 1,
    repository_name: 'app',
    issue_type: 'DEPENDENCY',
    severity: 'HIGH',
    first_seen_at: '2026-01-01',
    last_seen_at: '2026-01-01'
  }
  for (const fields of [{ issue_counts: { total_count: 1 } }, { line_start: 5, line_end: 8 }, {}]) {
    const row = projectFinding({ ...shared, ...fields })
    assert.deepEqual(row, JSON.parse(JSON.stringify(row)))
  }
})
