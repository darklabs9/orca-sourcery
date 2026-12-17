export type Finding = {
  id: string
  file: string
  line: number | null
  severity: string
  category: string
  title: string
  body: string
  resolved: boolean
  url: string
  replies: string[]
}
export type MR = {
  repo: string
  iid: number
  title: string
  url: string
  branch: string
  base: string
  author?: string
  name?: string
  updated?: string
  description?: string
  mine?: boolean
  draft?: boolean
}
export type Stats = {
  counts: Record<string, number>
  open: number
  resolved: number
  security: number
  linked: string[]
  truncated?: boolean
}
export type Activity = { who: string; date: string; body: string; kind: string; url: string }
export type Diff = { file: string; status: string; diff: string; limited: boolean }
export type Review = {
  date: string
  status: string
  findings: Finding[]
  summary: string
  url: string
  stats?: Stats
  activity?: Activity[]
}
export type Context = { id: string; branch: string; repo: string }
export type SecurityRow = {
  id: number
  repo: string
  kind: string
  title: string
  name: string
  version: string
  type: string
  severity: string
  status: string
  counts?: Record<string, number>
  first: string
  last: string
  path: string
  line?: number
  end?: number
  fixed: string[]
  parents: string[]
  description: string
  nodes: string[]
}
export type Action = { key: number; action: string; value: string; reason: string }
export type LineUsage = ReturnType<typeof import('./server/usage').parseUsage>
export type Local = Pick<Context, 'id' | 'branch'>
declare module 'orca' {
  interface PluginRequests {
    'sr.analytics': { input: {}; output: { merged: number; reviewed: number; comments: number; addressed: number } }
    'sr.security': { input: { group: boolean }; output: { rows: SecurityRow[]; more: boolean } }
    'sr.issue': { input: { group: boolean; key: number }; output: { row: SecurityRow; issues: SecurityRow[] } }
    'sr.update': { input: Action; output: boolean }
    'sr.usage': { input: { paste: string }; output: LineUsage | null }
    'sr.context': { input: { id: string; branch: string; name: string }; output: Context }
    'sr.inbox': { input: { repo: string; branch: string }; output: MR[] }
    'sr.stats': { input: MR; output: Stats }
    'sr.files': { input: MR; output: { rows: Diff[]; more: boolean } }
    'sr.load': { input: MR; output: Review }
    'sr.command': { input: { mr: MR; command: 'review' | 'guide' | 'summary' }; output: boolean }
    'sr.open': { input: Local & { file: string; line: number | null; cursor?: boolean }; output: boolean }
    'sr.send': { input: Local & { terminal: string; text: string }; output: boolean }
    'sr.thread': {
      input: { mr: MR; thread: string; action: 'reply' | 'resolve' | 'reopen'; body: string }
      output: boolean
    }
  }
}
