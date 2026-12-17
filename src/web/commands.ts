import { html, useState } from '../vendor/preact.mjs'
import { commands, rules, plans, billing, docs, settings } from '../commands'
import { outside } from './dashboard'
export function Commands() {
  const [q, search] = useState(''),
    [labels, toggle] = useState(false),
    [copied, mark] = useState(''),
    [manual, show] = useState('')
  const text = q
    .trim()
    .toLowerCase()
    .replace(/^@sourcery-ai\s*/, '')
  const entries = commands.filter((row) => (!labels || row[3]) && row.join(' ').toLowerCase().includes(text))
  async function copy(value: string) {
    mark('')
    show('')
    try {
      await navigator.clipboard.writeText(value)
      mark(value)
    } catch {
      show(value)
    }
  }
  return html`<div class="overview cmd">
    <div class="row">
      <h2 class="grow">Sourcery commands</h2>
      <button class="link" onClick=${() => outside(docs)}>Docs ↗</button>
    </div>
    <details class="tile">
      <summary><b class="grow">Review limits</b><span class="muted">Lines and re-reviews</span></summary>
      <div class="plans">
        ${plans.map(([plan, lines]) => html`<div><span class="muted">${plan}</span><b>${lines}</b></div>`)}
      </div>
      <div class="muted">Monthly lines per developer · See Analytics for your billing snapshot.</div>
      ${rules.map((r) => html`<div class="explain">${r}</div>`)}
      <div class="row">
        <button class="link" onClick=${() => outside(billing)}>Billing rules ↗</button
        ><button class="link" onClick=${() => outside(settings)}>Review settings ↗</button>
      </div>
    </details>
    <div class="row modes">
      ${['Comments', 'Labels'].map(
        (v, i) =>
          html`<button
            aria-pressed=${labels === !!i}
            onClick=${() => {
              toggle(!!i)
              search('')
            }}
          >
            ${v} · ${i ? 6 : 8}
          </button>`
      )}
    </div>
    <div class="muted">
      ${labels ? 'Add a label to the MR to run the command. Create it first if needed. Sourcery removes it after the attempt, even if it fails.' : 'Use a separate GitLab MR comment unless a thread reply is indicated. Copy never posts. To chat, ask @sourcery-ai a question or reply in its thread.'}
    </div>
    <input
      class="search"
      aria-label="Search commands"
      placeholder="Search commands or effects…"
      value=${q}
      onInput=${(e: Event) => search((e.target as HTMLInputElement).value)}
    />
    <div class="cmdrows">
      ${entries.map(([s, where, desc, label]) => {
        const value = labels ? label! : '@sourcery-ai ' + s
        return html`<div key=${value} class="cmdrow">
          <div class="row">
            <code class="grow">${value}</code
            ><button class="sub" aria-label=${'Copy ' + value} onClick=${() => copy(value)}>
              ${copied === value ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <b class="kind">${where}</b>
          <div>${desc}</div>
          ${manual === value ? html`<textarea readonly aria-label="Copy manually" value=${value} onFocus=${(e: Event) => (e.target as HTMLTextAreaElement).select()} />` : null}
        </div>`
      })}
    </div>
    ${entries.length ? null : html`<button class="sub" onClick=${() => search('')}>No matches · Clear search</button>`}
  </div>`
}
