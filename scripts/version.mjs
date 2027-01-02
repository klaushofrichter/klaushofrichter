// An app's version (without the leading "v") and the time it was released, from its latest GitHub
// release, if that has our format YYYY.MM.DD.N. Anything else (no release, another format, the
// placeholder in package.json) is no version to show; then the time is the repository's last push.
export function appRelease(release, pushedAt) {
  const version = /^v?(\d{4}\.\d{2}\.\d{2}\.\d+)$/.exec(release?.tag_name ?? '')?.[1] ?? null
  return { version, lastUpdated: version === null ? pushedAt : release.published_at }
}
