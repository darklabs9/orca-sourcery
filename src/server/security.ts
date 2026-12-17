import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { SecurityRow, Action } from '../protocol.ts'
import { id, type Raw } from './gitlab.ts'
async function api(route: string, body?: Raw): Promise<Raw> {
  const token =
    process.env.SOURCERY_API_KEY?.trim() ||
    (await readFile(join(homedir(), '.sourcery', 'token'), 'utf8').then(
      (t) => t.trim(),
      () => ''
    ))
  if (!token) throw Error('Set SOURCERY_API_KEY or configure ~/.sourcery/token for Security.')
  const response = await fetch('https://api.sourcery.ai/api/v1/' + route, {
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(20000),
    ...(body ? { method: 'PATCH', body: JSON.stringify(body) } : {})
  })
  if (!response.ok)
    throw Error('Sourcery Security returned HTTP ' + response.status + '. Check API access and refresh.')
  return response.json() as Promise<Raw>
}
export function projectFinding(v: Raw): SecurityRow {
  const secret = v.issue_type === 'SECRET'
  return {
    id: v.id,
    repo: v.repository_name,
    kind: v.issue_type,
    title: secret ? 'Exposed secret' : v.title || v.rule_id || 'Security issue',
    name: v.package_name || '',
    version: v.package_version || '',
    type: v.package_type || '',
    severity: v.severity,
    status: v.status || '',
    ...(v.issue_counts ? { counts: v.issue_counts } : {}),
    first: v.first_seen_at,
    last: v.last_seen_at,
    path: v.file_path || v.manifest_file_path || '',
    ...(v.line_start != null ? { line: v.line_start } : {}),
    ...(v.line_end != null ? { end: v.line_end } : {}),
    fixed: v.fixed_versions || [],
    parents: v.introduced_by || [],
    description: secret ? '' : v.description?.slice(0, 4000) || '',
    nodes: (v.dependency_graph?.nodes || [])
      .slice(0, 60)
      .map((n: Raw) => n.name + '@' + n.version + ' · ' + n.relationship)
  }
}
export async function analytics() {
  const { current: c } = await api('analytics/summary')
  return {
    merged: c.pull_requests_merged,
    reviewed: c.sourcery_reviewed_pull_requests,
    comments: c.sourcery_comments,
    addressed: c.sourcery_comments_addressed
  }
}
export async function security(group: boolean) {
  const route = group ? 'security-issue-groups' : 'security-issues'
  const rows: SecurityRow[] = []
  let cursor = ''
  do {
    const page = await api(route + '?limit=100' + (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''))
    rows.push(...page.data.map(projectFinding))
    cursor = page.has_more ? page.next_cursor : ''
  } while (cursor && rows.length < 1000)
  return { rows, more: !!cursor }
}
export async function issue(group: boolean, key: number) {
  const d = await api((group ? 'security-issue-groups/' : 'security-issues/') + id(key))
  return { row: projectFinding(d), issues: (d.issues || []).map(projectFinding) as SecurityRow[] }
}
export function updateBody({ key, action, value, reason }: Action) {
  id(key)
  const base = { ids: [key], reason: reason.trim().slice(0, 500) || undefined }
  if (action === 'SNOOZED')
    return { ...base, status: action, snoozed_until: new Date(Date.now() + 7 * 86400000).toISOString() }
  if (action === 'ACTIVE' || action === 'IGNORED') return { ...base, status: action }
  if (action === 'Override' && ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'Reset'].includes(value))
    return { ...base, severity_override: value === 'Reset' ? null : value }
  throw Error('Unsupported update')
}
export async function update(input: Action) {
  const result = await api('security-issues', updateBody(input))
  if (!result.updated_ids?.includes(input.key)) throw Error('Sourcery did not confirm the change. Refresh the issue.')
  return true
}
