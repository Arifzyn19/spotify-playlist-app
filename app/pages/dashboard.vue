<template>
  <div class="pb-[120px]">
    <div class="flex items-end gap-6 mb-8 pt-4">
      <div
        class="w-48 h-48 bg-gradient-to-br from-[#4a4a4a] to-[#282828] rounded-xl shadow-2xl flex items-center justify-center"
      >
        <Icon name="lucide:layout-dashboard" class="w-16 h-16 text-white" />
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-sm font-bold uppercase tracking-wider"
          >Dashboard</span
        >
        <h1 class="text-5xl md:text-7xl font-bold tracking-tighter">
          {{ user?.name || "Your Profile" }}
        </h1>
        <p class="text-text-secondary mt-2">
          {{ playlists.length }} Playlists • 0 Tracks Processed
        </p>
      </div>
    </div>

    <div
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:grid-rows-2 xl:grid-rows-1 gap-6 mb-12"
    >
      <div
        class="col-span-1 border border-background-hover bg-background-sidebar rounded-xl p-6"
      >
        <h3
          class="text-sm text-text-secondary uppercase font-bold tracking-wider mb-2"
        >
          Total Liked
        </h3>
        <p class="text-4xl font-bold text-accent-primary">--</p>
      </div>
      <div
        class="col-span-1 border border-background-hover bg-background-sidebar rounded-xl p-6"
      >
        <h3
          class="text-sm text-text-secondary uppercase font-bold tracking-wider mb-2"
        >
          Playlists Managed
        </h3>
        <p class="text-4xl font-bold text-accent-primary">
          {{ playlists.length }}
        </p>
      </div>
      <div
        class="col-span-1 border border-background-hover bg-background-sidebar rounded-xl p-6"
      >
        <h3
          class="text-sm text-text-secondary uppercase font-bold tracking-wider mb-2"
        >
          Duplicates Removed
        </h3>
        <p class="text-4xl font-bold text-accent-primary">0</p>
      </div>
    </div>

    <div class="mb-8">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold hover:underline cursor-pointer">
          Your Playlists
        </h2>
        <span
          class="text-text-secondary text-sm font-bold hover:underline cursor-pointer"
          >Show all</span
        >
      </div>

      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
      >
        <!-- Use mock playlists for the boilerplate UI -->
        <BaseCard
          v-for="i in 6"
          :key="i"
          :title="`My Playlist #${i}`"
          description="By Antigravity User"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseCard from "~/components/ui/BaseCard.vue";

// Requires authentication
definePageMeta({
  middleware: "auth",
});

const { user } = useUserSession();
const playlists = ref<any[]>([]);

// Real implementation would fetch playlists:
// const { fetchPlaylists } = useSpotify()
// onMounted(async () => { playlists.value = await fetchPlaylists() })
</script>
