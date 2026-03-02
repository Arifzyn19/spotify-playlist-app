<template>
  <div
    class="flex h-screen overflow-hidden bg-background-main text-text-primary pb-24"
  >
    <AppSidebar
      class="hidden md:flex flex-col w-[240px] bg-background-sidebar z-10"
    />

    <div class="flex-1 flex flex-col min-w-0">
      <AppHeader />

      <main class="flex-1 overflow-y-auto p-6 relative">
        <slot />
      </main>
    </div>

    <MiniPreviewPlayer />
  </div>
</template>

<script setup lang="ts">
import AppSidebar from "~/components/layout/AppSidebar.vue";
import AppHeader from "~/components/layout/AppHeader.vue";
import MiniPreviewPlayer from "~/components/MiniPreviewPlayer.vue";
</script>
