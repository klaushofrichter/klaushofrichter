import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appVersion } from './version.mjs'

test('the release counts, not the placeholder in package.json', () => {
  assert.equal(appVersion({ tag_name: 'v2026.12.22.2' }, '{"version":"0.1.0"}'), '2026.12.22.2')
  assert.equal(appVersion({ tag_name: 'v2026.12.22.2' }, '{"name":"no-version"}'), '2026.12.22.2')
})

test('without a release, or with one that is not a version, package.json counts', () => {
  assert.equal(appVersion(null, '{"version":"1.2.3"}'), '1.2.3')
  assert.equal(appVersion({ tag_name: 'local-table' }, '{"version":"1.2.3"}'), '1.2.3')
})

test('no version anywhere', () => {
  assert.equal(appVersion(null, '{"name":"x"}'), null)
  assert.equal(appVersion(null, null), null)
})
