<template>
  <nav class="p-6 h-full border-r border-background-hover">
    <div
      class="mb-8 font-bold text-2xl text-text-primary flex items-center gap-2"
    >
      <Icon name="lucide:music" class="text-accent-primary w-8 h-8" />
      Antigravity
    </div>

    <ul class="space-y-4">
      <li>
        <NuxtLink
          to="/"
          class="flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors font-medium cursor-pointer"
          active-class="text-text-primary font-bold"
        >
          <Icon name="lucide:home" class="w-6 h-6" /> Home
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          to="/liked"
          class="flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors font-medium cursor-pointer"
          active-class="text-text-primary font-bold"
        >
          <Icon name="lucide:heart" class="w-6 h-6" /> Liked Songs
        </NuxtLink>
      </li>
      <li>
        <NuxtLink
          to="/dashboard"
          class="flex items-center gap-3 text-text-secondary hover:text-text-primary transition-colors font-medium cursor-pointer"
          active-class="text-text-primary font-bold"
        >
          <Icon name="lucide:layout-dashboard" class="w-6 h-6" /> Dashboard
        </NuxtLink>
      </li>
    </ul>

    <div class="mt-8 pt-8 border-t border-background-hover">
      <p
        class="text-xs uppercase tracking-wider text-text-secondary font-semibold mb-4 text-left"
      >
        Your Playlists
      </p>
      <!-- Playlist links will be loaded here component -->
      <div class="text-sm text-text-secondary opacity-50">Loading...</div>
    </div>
  </nav>
</template>

<script setup lang="ts"></script>
