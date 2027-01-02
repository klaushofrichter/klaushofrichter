import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appVersion } from './version.mjs'

test('the latest release is the version, in the format YYYY.MM.DD.N', () => {
  assert.equal(appVersion({ tag_name: 'v2026.12.22.2' }), '2026.12.22.2')
  assert.equal(appVersion({ tag_name: '2026.12.22.10' }), '2026.12.22.10')
})

test('another format, or no release, is not shown as a version', () => {
  for (const tag_name of ['v0.1.0', 'v1.0.58', 'local-table', 'v2026.12.22', 'v2026.12.22.2-rc1']) {
    assert.equal(appVersion({ tag_name }), null, tag_name)
  }
  assert.equal(appVersion(null), null)
})
