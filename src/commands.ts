export const commands: [string, string, string, string?][] = [
  [
    'review',
    'Full MR · Uses lines',
    'Review the entire MR again and reset its automatic re-review counter.',
    'sourcery-review'
  ],
  ['summary', 'Edits description', 'Refresh the summary in the MR description.', 'sourcery-summary'],
  ['guide', 'Reviewer’s guide', 'Rebuild the guide comment without requesting a fresh full review.', 'sourcery-guide'],
  ['title', 'Edits title', 'Ask Sourcery to rewrite the MR title.', 'sourcery-title'],
  [
    'resolve',
    'Closes threads',
    'Resolve open Sourcery comments across the MR. Check the fixes first.',
    'sourcery-resolve'
  ],
  [
    'dismiss',
    'Changes check',
    'Dismiss the review status check. This does not pause future reviews.',
    'sourcery-dismiss'
  ],
  [
    'create issue',
    'Thread reply · Creates issue',
    'Reply under one review finding to file it in a connected issue tracker. The alias create ticket also works.'
  ],
  [
    'create issue for missing requirements',
    'MR comment · Creates issues',
    'File follow-ups for incomplete requirements on linked issues. This may create multiple tickets.'
  ]
]
export const rules = [
  'Sourcery counts additions plus deletions in the files it reviews. For example, 80 added lines and 20 removed lines use 100 lines.',
  'An automatic re-review counts only changes since the previous review. Up to five automatic re-reviews can run per MR. They check earlier findings and security changes.',
  'The review command starts over and charges the full MR diff against your allowance. It resets the five re-reviews, not the billing allowance.',
  'Paid seats share a pool based on the highest seat count for the period. Monthly plans reset at the next billing period. Annual plans receive the year’s pool up front and reset at renewal.',
  'If a review would exceed the allowance, it can be skipped without blocking merge. Admin-enabled auto top-up can buy extra lines. A trial that runs out stays paused until the trial ends or you upgrade.',
  'Diff size is a separate limit. Team, Scale and Max allow up to 500,000 characters, legacy Pro 300,000 and Open Source 150,000.',
  'There is no documented pause or resume comment. Drafts are skipped by default. Review settings can enable drafts or exclude titles containing configured keywords.'
]
export const plans = [
  ['Open Source', '10k'],
  ['Team', '40k'],
  ['Scale', '80k'],
  ['Max', '160k']
]
export const docs = 'https://docs.sourcery.ai/reviews/commands/'
export const billing = 'https://docs.sourcery.ai/admin/plans/'
export const settings = 'https://docs.sourcery.ai/reviews/configure/'
