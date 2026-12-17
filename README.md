# Sourcery for Orca

Unofficial [Orca](https://orca.dev) sidebar for [Sourcery AI](https://sourcery.ai/) on self-managed GitLab.

<img src="assets/sidebar.png" alt="Sourcery triage queue with sample reviews" width="410">

## Install

Requires Orca 1.4.260 or later, Git and glab signed in to the GitLab host specified by GITLAB_HOST or glab config get host.

```sh
glab config get host
orca plugin install darklabs9/orca-sourcery
```

Review Orca’s fingerprint and permissions. Open **Sourcery** from the sidebar.

## Use

- **Commands** includes a [GitLab cheat sheet](COMMANDS.md) with eight comment commands, six label shortcuts and review-line rules. Copy only puts the selected text on the clipboard. The Request tab handles confirmed posts.

- **Security** opens [Sourcery’s issue queue](https://docs.sourcery.ai/security/triage/) with group and issue views, up to 1,000 records each. Search by title, path or dependency and filter by repository, type and status. Open a finding for locations, reported fixes, dependency details and a copyable [agent prompt](https://docs.sourcery.ai/security/agent-fix-prompts/). Cursor requires a matching local checkout. Snoozing for seven days, ignoring, reactivating and overriding severity require confirmation and change the issue in Sourcery.
- **Reviews** searches the current branch and up to 40 recent open merge requests you authored. Local priority uses open Sourcery findings. Critical and High sort first. The Security text filter looks for the word “security” in the opening lines of a finding.
- **Overview** shows the reviewer’s guide and linked issue progress where available. **Files** opens a searchable unified diff. Viewed markers last until you leave that view. **Threads** groups inline findings by file. Reply, resolve and reopen update GitLab. Ignore only affects this view. **Activity** includes other contributors.
- **Request** lets you confirm a [Sourcery command](https://docs.sourcery.ai/reviews/commands/) for a selected merge request. Posting a full review, guide or summary creates a GitLab comment and may use your allowance. Opening the panel alone never posts.
- **Fix with AI** prepares an editable prompt. Copy it, or send to an agent in a local workspace on the matching project and branch. Inspect the prompt before sending.
- **Review line usage** in Analytics shows the last billing snapshot, included and remaining lines, seat allocation, and reset date. Open Billing and paste the English usage card into Update snapshot. Only the parsed numbers, reset date and import timestamp are stored in Orca. The first load also supports a private initial LineUsage file at `~/Library/Application Support/orca-sourcery/usage.json`. The public API does not expose this billing card.
- **Analytics** shows the last 30 days of merges, reviewed requests and addressed comments from the [Sourcery API](https://api.sourcery.ai/api). The separate GitLab view counts open and resolved threads and groups open findings by severity. [Sourcery Analytics](https://app.sourcery.ai/dashboard/analytics) provides the organization view.

## Scope

For live Security and Analytics, set `SOURCERY_API_KEY` or use `~/.sourcery/token`. The worker sends this credential only to `https://api.sourcery.ai/api/v1/`. Secret previews are omitted from the sidebar and prompts. [Billing usage](https://docs.sourcery.ai/admin/plans/) is separate from merged request analytics.

This trusted worker runs as your local user. It reads workspace and agent metadata, opens files with Orca and can send text to a selected terminal. No terminal output is read. GitLab requests use glab. Cards use up to 100 recent notes, details use up to 500 discussions and activity shows the latest 100 notes from them. Only inline notes by sourcery-ai count as findings. Diffs show up to 100 files, 60,000 characters per file and 240,000 overall. Open GitLab for the full discussion and diff.

## Development

```sh
npm ci
orca plugin types . --json
npm run check
orca plugin test . --json
orca plugin check . --json
```

The screenshots use sample data. The [Sourcery mark](https://www.sourcery.ai/favicon.svg) belongs to Sourcery. This project is independent of Sourcery and Orca. Based on [orca-coderabbit](https://github.com/darklabs9/orca-coderabbit) and MIT-licensed helpers and icons from [ablause/orca-github-pull-requests](https://github.com/ablause/orca-github-pull-requests). See LICENSE and the licenses under src/vendor.
