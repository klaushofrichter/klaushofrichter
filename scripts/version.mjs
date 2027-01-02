// An app's version, without the leading "v": its latest GitHub release, if that has our format
// YYYY.MM.DD.N. Anything else (no release, another format, the placeholder in package.json) is no
// version to show.
export function appVersion(release) {
  return /^v?(\d{4}\.\d{2}\.\d{2}\.\d+)$/.exec(release?.tag_name ?? '')?.[1] ?? null
}
