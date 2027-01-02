import assert from 'node:assert/strict'
import { test } from 'node:test'
import { extractSummaryFromReadme } from './readme-summary.mjs'

test('headings, badges and HTML comments over several lines are skipped', () => {
  const readme = [
    '# App', '', '[![Release](https://x/y.svg)](https://x)', '',
    '<!-- A note for editors,', '     which goes on here. -->', '', 'What the **app** does.', '', 'More.',
  ].join('\n')
  assert.equal(extractSummaryFromReadme(readme, null), 'What the app does.')
})

test('without prose the repository description is used', () => {
  assert.equal(extractSummaryFromReadme('# App\n\n<!-- note -->\n', 'From the description'), 'From the description')
  assert.equal(extractSummaryFromReadme(null, null), 'No description available')
})

test('a long paragraph is cut after 50 words', () => {
  const words = extractSummaryFromReadme('word '.repeat(80), null).split(' ')
  assert.equal(words.length, 50)
  assert.equal(words.at(-1), 'word...')
})
