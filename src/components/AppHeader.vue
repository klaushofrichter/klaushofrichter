<script setup lang="ts">
import type { UserProfile } from '../types/app'

defineProps<{
  user: UserProfile
  appCount: number
  showDetails: boolean
  darkMode: boolean
}>()

const emit = defineEmits<{
  'update:showDetails': [value: boolean]
  'update:darkMode': [value: boolean]
}>()
</script>

<template>
  <header class="app-header">
    <div class="user-info">
      <a href="https://www.klaushofrichter.net/" target="_blank" rel="noopener" class="avatar-link" title="Open klaushofrichter.net" aria-label="Open klaushofrichter.net">
        <img :src="user.avatarUrl" alt="" class="avatar" />
      </a>
      <div class="user-details">
        <h1>GitHub Pages Apps</h1>
        <p class="user-meta">
          <a :href="user.htmlUrl" target="_blank" rel="noopener" :title="`Open @${user.login} on GitHub`">{{ user.name }}</a>
          <span class="handle">@{{ user.login }}</span>
        </p>
        <p v-if="user.bio" class="bio">{{ user.bio }}</p>
        <p class="stats">
          <span>{{ appCount }} apps deployed</span>
          <button
            type="button"
            class="details-toggle"
            :class="{ active: showDetails }"
            :aria-pressed="showDetails"
            :title="showDetails ? 'Hide the descriptions' : 'Show the descriptions'"
            @click="emit('update:showDetails', !showDetails)"
          >
            Details {{ showDetails ? 'on' : 'off' }}
          </button>
          <button
            type="button"
            class="dark-toggle"
            :title="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
            :aria-label="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="emit('update:darkMode', !darkMode)"
          >
            <svg v-if="darkMode" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
        </p>
      </div>
    </div>
    <p class="intro">
      These are my active apps that run on GitHub Pages. You can find my other apps and sites at
      <a href="https://www.klaushofrichter.net/" target="_blank" rel="noopener" title="Open klaushofrichter.net">klaushofrichter.net</a>.
    </p>
  </header>
</template>

<style scoped>
.app-header {
  padding: var(--spacing-lg) 0;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: var(--spacing-lg);
}

.user-info {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
}

.avatar-link {
  flex: none;
  border-radius: 50%;
  transition: opacity 0.15s;
}

.avatar-link:hover {
  opacity: 0.8;
}

.avatar {
  display: block;
  width: 64px;
  height: 64px;
  border-radius: 50%;
}

.user-details h1 {
  margin: 0 0 4px 0;
  font-size: 1.5rem;
  color: var(--color-text);
}

.user-meta {
  margin: 0 0 4px 0;
}

.user-meta a {
  color: var(--color-link);
  text-decoration: none;
  font-weight: 600;
}

.user-meta a:hover {
  text-decoration: underline;
}

.handle {
  color: var(--color-text-muted);
  margin-left: 6px;
}

.bio {
  margin: 4px 0;
  color: var(--color-text-muted);
}

.intro {
  margin: var(--spacing-md) 0 0 0;
  color: var(--color-text-muted);
}

.intro a {
  color: var(--color-link);
}

.stats {
  display: flex;
  align-items: center;
  margin: 4px 0 0 0;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.details-toggle {
  margin-left: 12px;
  padding: 2px 10px;
  font-size: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.details-toggle:hover {
  background: var(--color-badge-bg);
}

.details-toggle.active {
  background: var(--color-badge-bg);
  color: var(--color-badge-text);
}

.dark-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-left: 6px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.dark-toggle:hover {
  background: var(--color-badge-bg);
  color: var(--color-badge-text);
}
</style>
