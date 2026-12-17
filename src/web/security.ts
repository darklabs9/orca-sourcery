import { html, useEffect, useState } from '../vendor/preact.mjs'
import type { Context, SecurityRow as Row } from '../protocol'
import { outside } from './dashboard'
import { fixPrompt } from '../prompt'
const req = orca.plugin.request
const colors: Record<string, string> = {
  CRITICAL: '#ff555d',
  HIGH: '#ffbc00',
  MEDIUM: '#16c4ed',
  LOW: '#00ae76',
  NO_RISK: '#909498'
}
const types: Record<string, string> = {
  DEPENDENCY: 'Dependencies',
  SAST: 'SAST',
  IAC: 'Infrastructure as Code',
  SECRET: 'Exposed Secrets',
  LICENSE: 'Licenses'
}
const statuses = ['ACTIVE', 'SNOOZED', 'IGNORED', 'SOLVED']
const label = (s: string) => s[0] + s.slice(1).toLowerCase().replace('_', ' ')
const has = (r: Row, s: string) => !s || r.status === s || !!r.counts?.[s.toLowerCase() + '_count']
const badge = (r: Row) =>
  html`<span class="badge" style=${{ '--tone': colors[r.severity] }}>${label(r.severity)}</span>`
const issueCount = (n = 0) => n + (n === 1 ? ' issue' : ' issues')
const dashboard = 'https://app.sourcery.ai/dashboard/security/issues'
const field = (f: (s: string) => void) => (e: Event) => f((e.target as HTMLInputElement).value)
function Details({
  item,
  group,
  ctx,
  back,
  reload,
  choose
}: {
  item: Row
  group: boolean
  ctx: Context | null
  back: () => void
  reload: () => void
  choose: (r: Row) => void
}) {
  const [row, set] = useState(item),
    [issues, list] = useState<Row[]>([]),
    [notice, msg] = useState('Loading details…'),
    [action, act] = useState(''),
    [value, change] = useState('MEDIUM'),
    [reason, explain] = useState(''),
    [busy, wait] = useState(false),
    [prompt, show] = useState('')
  useEffect(() => {
    let live = true
    req('sr.issue', { group, key: item.id }).then(
      (d) => {
        if (live) {
          set(d.row)
          list(d.issues)
          msg('')
        }
      },
      (e) => {
        if (live) msg(String(e))
      }
    )
    return () => {
      live = false
    }
  }, [item.id, group])
  const cursor = !!ctx?.repo && ctx.repo.split('/').pop() === row.repo && !!row.path && !!ctx.branch
  const copy = async () => {
    const t = fixPrompt(row)
    show(t)
    try {
      await navigator.clipboard.writeText(t)
      msg('Prompt copied.')
    } catch {
      msg('Select and copy the prompt below.')
    }
  }
  async function apply() {
    wait(true)
    try {
      await req('sr.update', { key: row.id, action, value, reason })
      reload()
    } catch (e) {
      msg(String(e))
    } finally {
      wait(false)
    }
  }
  return html`<div class="security overview">
    <div class="row">
      <button class="sub" onClick=${back}>‹ Back</button><span class="grow muted">${row.repo}</span>${badge(row)}
    </div>
    <h2>${row.name || row.title} ${row.version}</h2>
    <div class="row wrap muted">
      ${types[row.kind]} ${row.type} · ${row.status ? label(row.status) : issueCount(row.counts?.total_count)} · Last
      seen ${new Date(row.last).toLocaleDateString()}
    </div>
    ${notice ? html`<div role="status">${notice}</div>` : null}
    <section class="tile meter">
      <h3>Summary</h3>
      ${row.name && row.title !== row.name ? row.title : ''}
      ${row.description ? html`<div class="prose">${row.description}</div>` : null}
      ${group ? html`<div>${issueCount(issues.length)} across ${new Set(issues.map((i) => i.path)).size} ${new Set(issues.map((i) => i.path)).size === 1 ? 'file' : 'files'}</div>` : null}
      ${
        row.path
          ? html`<h3>Location</h3>
              <div class="location">${row.path}${row.line ? ':' + row.line + (row.end ? '-' + row.end : '') : ''}</div>`
          : null
      }
      ${
        row.fixed.length
          ? html`<h3>Fixed versions</h3>
              ${row.fixed.join(', ')}`
          : null
      }
      ${row.parents.length ? html`<b>Introduced by</b>${row.parents.join(', ')}` : null}
      ${
        row.nodes.length
          ? html`<details>
              <summary>› Dependency graph · nodes</summary>
              ${row.nodes.map((n) => html`<div>${n}</div>`)}
            </details>`
          : null
      }
    </section>
    ${
      group
        ? html`<h3>Issues</h3>
            <div class="issueList">
              ${issues.map(
                (r) =>
                  html`<button class="issue" onClick=${() => choose(r)}>
                    <span class="grow"
                      ><b>${r.title}</b
                      ><span class="meta">${r.fixed.length ? 'Fixed in ' + r.fixed.join(', ') : r.path}</span></span
                    >${badge(r)}
                  </button>`
              )}
            </div>`
        : html`<section class="tile meter">
            <h3>Actions</h3>
            <div class="row wrap">
              <button class="primary" onClick=${copy}>Copy agent prompt</button>
              <button
                class="sub"
                disabled=${!cursor}
                onClick=${() => ctx && req('sr.open', { id: ctx.id, branch: ctx.branch, file: row.path, line: row.line ?? null, cursor: true }).catch((e) => msg(String(e)))}
              >
                Open in Cursor
              </button>
            </div>
            ${!cursor ? html`<div class="muted">Open a matching local checkout to use Cursor.</div>` : null}
            ${prompt ? html`<textarea readonly rows="7" value=${prompt} />` : null}
            ${
              row.status !== 'SOLVED'
                ? html`<div class="row wrap">
                    ${[
                      ['SNOOZED', 'Snooze 7 days'],
                      ['Override', 'Override severity'],
                      ['IGNORED', 'Ignore'],
                      ['ACTIVE', 'Restore']
                    ].map(([k, t]) =>
                      k !== row.status
                        ? html`<button class="sub" disabled=${busy} onClick=${() => act(k!)}>${t}</button>`
                        : null
                    )}
                  </div>`
                : null
            }
            ${
              action
                ? html`<aside>
                    Change this issue in Sourcery to
                    ${action === 'Override' ? 'a new severity' : action === 'SNOOZED' ? 'snoozed for 7 days' : label(action)}?
                    ${
                      action === 'Override'
                        ? html`<select value=${value} onChange=${field(change)}>
                            ${['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'Reset'].map((s) => html`<option>${s}</option>`)}
                          </select>`
                        : null
                    } <textarea placeholder="Reason (optional)" value=${reason} onInput=${field(explain)} />
                    <div class="row">
                      <button disabled=${busy} onClick=${() => act('')}>Cancel</button
                      ><button class="primary" disabled=${busy} onClick=${apply}>Confirm change</button>
                    </div>
                  </aside>`
                : null
            }
          </section>`
    }
    <button class="link" onClick=${() => outside(dashboard)}>Open Sourcery Issues ↗</button>
  </div>`
}
export function Security({ ctx }: { ctx: Context | null }) {
  const [rows, set] = useState<Row[]>([]),
    [group, toggle] = useState(true),
    [kind, type] = useState(''),
    [status, pick] = useState('ACTIVE'),
    [repo, filter] = useState(''),
    [q, search] = useState(''),
    [tick, refresh] = useState(0),
    [notice, msg] = useState('Loading issues…'),
    [stack, go] = useState<Row[]>([]),
    [sev, limit] = useState(''),
    [more, partial] = useState(false)
  useEffect(() => {
    let live = true
    set([])
    msg('Loading issues…')
    req('sr.security', { group }, { timeoutMs: 90000 }).then(
      (r) => {
        if (live) {
          set(r.rows)
          partial(r.more)
          msg('')
        }
      },
      (e) => {
        if (live) msg(String(e))
      }
    )
    return () => {
      live = false
    }
  }, [group, tick])
  const base = rows.filter((r) => (!repo || r.repo === repo) && (!kind || r.kind === kind))
  const active = base.filter((r) => has(r, 'ACTIVE'))
  const keys = Object.keys(colors)
  let a = 0
  const slices = keys.map((k) => {
    const n = active.filter((r) => r.severity === k).length,
      start = a
    a += (100 * n) / (active.length || 1)
    return { k, n, fill: colors[k] + ' ' + start + '% ' + a + '%' }
  })
  const shown = base
    .filter(
      (r) =>
        has(r, status) &&
        (!sev || r.severity === sev) &&
        [r.name, r.title, r.path, r.repo, r.type].join(' ').toLowerCase().includes(q.toLowerCase())
    )
    .sort((x, y) => keys.indexOf(x.severity) - keys.indexOf(y.severity))
  function jump(s: Row[]) {
    go(s)
    window.scrollTo(0, 0)
  }
  function reload() {
    jump([])
    refresh(tick + 1)
  }
  const selected = stack.at(-1)
  if (selected)
    return html`<${Details}
      key=${stack.length + '-' + selected.id}
      item=${selected}
      ctx=${ctx}
      group=${group && stack.length === 1}
      back=${() => jump(stack.slice(0, -1))}
      reload=${reload}
      choose=${(r: Row) => jump([...stack, r])}
    />`
  return html`<div class="overview security">
    <div class="row">
      <h2 class="grow">Security issues</h2>
      <button class="sub" onClick=${reload}>↻ Refresh</button
      ><button class="link" onClick=${() => outside(dashboard)}>Dashboard ↗</button>
    </div>
    ${
      notice
        ? html`<div>${notice}</div>`
        : html`<section class="tile row">
              <div
                class="smallring"
                style=${{ background: active.length ? 'conic-gradient(' + slices.map((s) => s.fill).join(',') + ')' : 'var(--border)' }}
              >
                <b>${active.length}</b>
              </div>
              <div class="split grow">
                ${slices.filter((s) => s.k !== 'NO_RISK' || s.n).map((s) => html`<button class=${s.k === sev ? 'selected' : ''} onClick=${() => limit(sev === s.k ? '' : s.k)}><i style=${{ background: colors[s.k] }}></i>${s.n} ${s.k.toLowerCase()}</button>`)}
              </div>
            </section>
            <div class="kpis">
              ${[
                ['New', '#16bde5', '+'],
                ['Snoozed', '#ffbc00', '◷'],
                ['Ignored', '#898989', '⊘']
              ].map(
                ([t, c, i]) =>
                  html`<div class="tile">
                    <div class="row">
                      <b style=${{ background: c }}>${i}</b
                      ><strong
                        >${t === 'New' ? base.filter((r) => Date.parse(r.first) > Date.now() - 604800000).length : base.filter((r) => has(r, t!.toUpperCase())).length}${' ' + t}</strong
                      >
                    </div>
                    <span class="muted">${t === 'New' ? 'Last 7 days' : group ? 'Groups' : 'Issues'}</span>
                  </div>`
              )}
            </div>`
    }
    <div class="split">
      <label class="switch row"
        >Group issues<input type="checkbox" checked=${group} onChange=${() => toggle(!group)}
      /></label>
      <select aria-label="All repositories" value=${repo} onChange=${field(filter)}>
        <option value="">All repositories</option>
        ${[...new Set(rows.map((r) => r.repo))].map((r) => html`<option>${r}</option>`)}
      </select>
      <select aria-label="All types" value=${kind} onChange=${field(type)}>
        <option value="">All types</option>
        ${Object.entries(types).map(([k, v]) => html`<option value=${k}>${v}</option>`)}
      </select>
      <select aria-label="Status" value=${status} onChange=${field(pick)}>
        <option value="">All statuses</option>
        ${statuses.map((s) => html`<option value=${s}>${label(s)}</option>`)}
      </select>
    </div>
    <input
      class="search"
      placeholder=${group ? 'Search by title or dependency…' : 'Search by title, path, or dependency…'}
      value=${q}
      onInput=${field(search)}
    />
    ${more ? 'Showing the first 1,000 records.' : ''}
    <div class="issueList">
      <div class="row titles">
        <span class="grow"
          >${group ? shown.length + (shown.length === 1 ? ' group' : ' groups') : issueCount(shown.length)} ·
          Repository</span
        >Severity
      </div>
      ${shown.map(
        (r) =>
          html`<button class="issue" key=${r.id} onClick=${() => jump([r])}>
            <span class="grow"
              ><b>${group ? r.name || r.title : r.title}</b
              ><span class="meta"
                >${r.repo} · ${r.type || types[r.kind]} ·
                ${r.counts ? issueCount(r.counts.total_count) : label(r.status)}</span
              ></span
            >${badge(r)}<span>›</span>
          </button>`
      )}
    </div>
  </div>`
}
