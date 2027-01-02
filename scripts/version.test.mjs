import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appRelease } from './version.mjs'

const PUSHED = '2026-12-28T14:05:57Z'
const RELEASED = '2026-11-30T15:53:59Z'
const release = (tag_name) => ({ tag_name, published_at: RELEASED })

test('version and date are those of the latest release, not of a later push', () => {
  assert.deepEqual(appRelease(release('v2026.11.30.1'), PUSHED), { version: '2026.11.30.1', lastUpdated: RELEASED })
  assert.equal(appRelease(release('2026.12.22.10'), PUSHED).version, '2026.12.22.10')
})

test('another format, or no release, shows no version, and the date of the last push', () => {
  for (const tag of ['v0.1.0', 'v1.0.58', 'local-table', 'v2026.12.22', 'v2026.12.22.2-rc1']) {
    assert.deepEqual(appRelease(release(tag), PUSHED), { version: null, lastUpdated: PUSHED }, tag)
  }
  assert.deepEqual(appRelease(null, PUSHED), { version: null, lastUpdated: PUSHED })
})
