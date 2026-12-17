import type { OrcaWorkerApi } from 'orca/worker'
import { analytics, security, issue, update } from './server/security.ts'
import { parseUsage } from './server/usage.ts'
import { homedir } from 'node:os'
import { readFile, realpath } from 'node:fs/promises'
import { resolve, relative, isAbsolute } from 'node:path'
import { git, run } from './server/exec.ts'
import { host, slugOf } from './server/gitlab.ts'
import { inbox, readMR, requestReview, thread, snapshot, diffs } from './server/reviews.ts'
import type { Local } from './protocol.ts'

export default function activate(orca: OrcaWorkerApi) {
  const rows = async () =>
    (await orca.host.call('workspace.list', {})).workspaces.filter((w) => !w.hostId || w.hostId === 'local')
  async function checked({ id, branch }: Local) {
    const ws = (await rows()).find((w) => w.id === id)
    if (!ws || !branch || (await git(ws.path, 'branch', '--show-current')) !== branch)
      throw Error('Workspace changed. Refresh before continuing.')
    return ws.path
  }
  orca.panels.handle('sr.analytics', analytics)
  orca.panels.handle('sr.security', ({ group }) => security(group))
  orca.panels.handle('sr.issue', ({ group, key }) => issue(group, key))
  orca.panels.handle('sr.update', update)
  orca.panels.handle('sr.usage', async ({ paste }) => {
    const key = 'line-usage'
    if (paste) {
      const data = parseUsage(paste)
      await orca.host.call('storage.set', { key, value: JSON.stringify(data) })
      return data
    }
    const { value } = await orca.host.call('storage.get', { key })
    if (typeof value === 'string') return JSON.parse(value)
    try {
      return JSON.parse(
        await readFile(resolve(homedir(), 'Library/Application Support/orca-sourcery/usage.json'), 'utf8')
      )
    } catch {
      return null
    }
  })
  orca.panels.handle('sr.context', async (input) => {
    const all = await rows()
    const selected = all.filter(
      (w) => w.name === input.name && w.branch?.replace(/^refs\/heads\//, '') === input.branch
    )
    const ws = all.find((w) => w.id === input.id) ?? (!input.id && selected.length === 1 ? selected[0] : undefined)
    const dir = ws?.path
    const branch = dir ? (await git(dir, 'branch', '--show-current')) || '' : ''
    const remote = dir ? await git(dir, 'remote', 'get-url', 'origin') : null
    const repo = remote ? slugOf(remote, await host().catch(() => '')) || '' : ''
    return { id: ws?.id ?? '', branch, repo }
  })
  orca.panels.handle('sr.inbox', ({ repo, branch }) => inbox(repo, branch))
  orca.panels.handle('sr.load', readMR)
  orca.panels.handle('sr.stats', snapshot)
  orca.panels.handle('sr.files', diffs)
  orca.panels.handle('sr.thread', ({ mr, thread: key, action, body }) => thread(mr, key, action, body))
  orca.panels.handle('sr.command', ({ mr, command }) => requestReview(mr, command))
  orca.panels.handle('sr.open', async (input) => {
    const dir = await realpath(await checked(input))
    const file = relative(dir, await realpath(resolve(dir, input.file)))
    if (!file || file.startsWith('..') || file.startsWith('-') || isAbsolute(file))
      throw Error('File is outside this workspace.')
    if (input.cursor) {
      await run('cursor', ['--goto', resolve(dir, file) + ':' + (Number(input.line) || 1)])
      return true
    }
    await run('orca', [
      'file',
      'open',
      file,
      '--worktree',
      'path:' + dir,
      '--focus',
      ...(input.line ? ['--line', String(input.line)] : []),
      '--json'
    ])
    return true
  })
  orca.panels.handle('sr.send', async (input) => {
    await checked(input)
    const { agents } = await orca.host.call('agents.list', { workspaceId: input.id })
    if (!input.terminal || !agents.some((a) => a.terminalId === input.terminal))
      throw Error('Select an agent running in the current workspace.')
    const text = input.text.replace(/[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g, '')
    if (!text.trim() || text.length > 48000) throw Error('Use a prompt between 1 and 48,000 characters.')
    const paste = '\u001b[200~' + text + '\u001b[201~'
    for (let i = 0; i < paste.length; i += 4000) {
      const { accepted } = await orca.host.call('terminal.sendText', {
        terminalId: input.terminal,
        text: paste.slice(i, i + 4000),
        enter: i + 4000 >= paste.length
      })
      if (!accepted) throw Error('Agent terminal did not accept the prompt.')
    }
    return true
  })
}
