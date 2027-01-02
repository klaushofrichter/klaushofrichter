// Which repositories the page lists: active ones with a GitHub Pages site. An archived repository
// keeps its Pages site online, so has_pages alone would list finished projects forever.
export function selectRepos(repos) {
  return repos.filter((r) => r.has_pages && !r.archived && !r.disabled)
}
