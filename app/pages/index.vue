<template>
  <div
    class="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-lg mx-auto gap-6 px-4"
  >
    <Icon name="lucide:music-4" class="w-24 h-24 text-accent-primary mb-4" />
    <h1 class="text-4xl md:text-5xl font-bold tracking-tight">
      Organize Your Spotify Like a Pro
    </h1>
    <p class="text-lg text-text-secondary">
      Antigravity is a high-performance tool for sorting, deduplicating, and
      exploring your liked songs and playlists.
    </p>

    <div class="mt-4">
      <BaseButton
        size="lg"
        @click="loginWithSpotify"
        class="shadow-xl shadow-accent-primary/20"
      >
        <Icon name="fa6-brands:spotify" class="w-6 h-6" />
        Connect with Spotify
      </BaseButton>
    </div>

    <div
      class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 w-full border-t border-background-hover pt-12"
    >
      <div class="flex flex-col items-center gap-2">
        <Icon name="lucide:filter" class="w-8 h-8 text-text-secondary" />
        <span class="text-sm font-medium">Smart Sort</span>
      </div>
      <div class="flex flex-col items-center gap-2">
        <Icon name="lucide:copy-minus" class="w-8 h-8 text-text-secondary" />
        <span class="text-sm font-medium">Deduplicate</span>
      </div>
      <div class="flex flex-col items-center gap-2">
        <Icon
          name="lucide:mouse-pointer-click"
          class="w-8 h-8 text-text-secondary"
        />
        <span class="text-sm font-medium">Drag & Drop</span>
      </div>
      <div class="flex flex-col items-center gap-2">
        <Icon name="lucide:play-circle" class="w-8 h-8 text-text-secondary" />
        <span class="text-sm font-medium">Audio Previews</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseButton from "~/components/ui/BaseButton.vue";

definePageMeta({
  layout: "default",
});

const loginWithSpotify = () => {
  window.location.href = "/api/auth/spotify";
};
</script>
