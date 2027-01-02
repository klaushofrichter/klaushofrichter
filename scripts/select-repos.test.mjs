import assert from 'node:assert/strict'
import { test } from 'node:test'
import { selectRepos } from './select-repos.mjs'

const repo = (name, more = {}) => ({ name, has_pages: true, archived: false, disabled: false, ...more })
const names = (repos) => selectRepos(repos).map((r) => r.name)

test('an active repository with a Pages site is listed', () => {
  assert.deepEqual(names([repo('app')]), ['app'])
})

test('an archived repository is not listed, although its Pages site is still online', () => {
  assert.deepEqual(names([repo('old', { archived: true }), repo('app')]), ['app'])
})

test('a repository without a Pages site, or a disabled one, is not listed', () => {
  assert.deepEqual(names([repo('library', { has_pages: false }), repo('off', { disabled: true })]), [])
})
