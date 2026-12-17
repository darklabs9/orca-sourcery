import { html, useEffect, useState } from '../vendor/preact.mjs'
import type { LineUsage } from '../protocol'
import { outside } from './dashboard'
const fmt = (n: number) => n.toLocaleString('en-US')
export function LineMeter() {
  const [summary, show] = useState<{ merged: number; reviewed: number; comments: number; addressed: number } | null>(
    null
  )
  useEffect(() => {
    orca.plugin
      .request('sr.analytics', {})
      .then(show)
      .catch(() => show(null))
  }, [])
  const [data, set] = useState<LineUsage | null>(null),
    [text, input] = useState(''),
    [error, warn] = useState(''),
    [editing, edit] = useState(false)
  async function load(paste: string) {
    try {
      set(await orca.plugin.request('sr.usage', { paste }))
      edit(false)
      input('')
      warn('')
    } catch (e) {
      warn(String(e))
    }
  }
  useEffect(() => {
    void load('')
  }, [])
  const percent = data ? (100 * data.used) / data.total : 0
  return html`<section class="lines">
    <div class="row">
      <h3 class="grow">Review line usage</h3>
      <button class="link" onClick=${() => outside('https://app.sourcery.ai/dashboard/billing')}>Billing ↗</button>
    </div>
    <div class="tile meter">
      ${
        data
          ? html`<strong>${fmt(data.reviewed)} lines reviewed this billing period</strong>
              <div class="muted">
                ${Date.parse(data.reset) < Date.now() ? 'Previous period · reset' : 'Resets'} ${data.reset}
              </div>
              <div class="row wrap">
                <span class="muted">Included</span><b class="grow">${fmt(data.used)} of ${fmt(data.total)}</b
                ><span class="muted"
                  >${data.seats} ${data.seats === 1 ? 'seat' : 'seats'} × ${fmt(data.perSeat)} lines</span
                >
              </div>
              <div class="row">
                <div
                  class="bar"
                  role="progressbar"
                  aria-label="Included lines used"
                  aria-valuemin="0"
                  aria-valuemax=${data.total}
                  aria-valuenow=${data.used}
                >
                  <div style=${{ width: percent + '%', background: '#ffa238' }}></div>
                </div>
                ${Math.round(percent)}%
              </div>
              <b>${fmt(data.total - data.used)} included lines remaining</b>
              <span class="muted">Lines added and removed in reviews for members with a seat.</span>
              <div class="period muted">Billing snapshot · ${data.asOf}</div>`
          : 'Import line counts from Sourcery billing.'
      }
      <button class="sub" onClick=${() => edit(!editing)}>
        ${editing ? 'Cancel' : data ? 'Update snapshot' : 'Import snapshot'}
      </button>
      ${editing ? html`<textarea rows="5" placeholder="Paste the Review line usage card here" value=${text} onInput=${(e: Event) => input((e.target as HTMLTextAreaElement).value)} /><button class="primary" disabled=${!text.trim()} onClick=${() => load(text)}>Save snapshot</button>` : null}
      ${error ? html`<span class="error">${error}</span>` : null}
    </div>
    ${
      summary
        ? html`<section class="tile meter">
            <strong>Last 30 days · Sourcery API</strong>
            <div>${summary.reviewed} of ${summary.merged} merged requests reviewed</div>
            <div>${summary.addressed} of ${summary.comments} comments addressed</div>
          </section>`
        : null
    }
  </section>`
}
