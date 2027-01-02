function packageVersion(pkgJson) {
  try {
    return JSON.parse(pkgJson).version || null
  } catch {
    return null
  }
}

// An app's version, without a leading "v": its latest GitHub release if that is named like a version
// (most repositories keep only a placeholder in package.json), else the one in package.json.
export function appVersion(release, pkgJson) {
  const tag = release?.tag_name ?? ''
  return /^v?\d/.test(tag) ? tag.replace(/^v/, '') : packageVersion(pkgJson)
}
