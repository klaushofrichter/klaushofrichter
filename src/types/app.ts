export interface UserProfile {
  login: string
  name: string
  avatarUrl: string
  htmlUrl: string
  bio: string | null
}

export interface AppEntry {
  name: string
  pagesUrl: string
  repoUrl: string
  /** When the shown version was released; without a version, the repository's last push. */
  lastUpdated: string
  version: string | null
  summary: string
}

export interface AppsData {
  user: UserProfile
  apps: AppEntry[]
}
