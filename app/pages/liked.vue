<template>
  <div class="pb-[120px]">
    <!-- Header Area -->
    <div class="flex items-end gap-6 mb-8 pt-4">
      <div
        class="w-48 h-48 bg-gradient-to-br from-[#4f2a96] to-[#282828] rounded-xl shadow-2xl flex items-center justify-center"
      >
        <Icon name="lucide:heart" class="w-16 h-16 text-white shrink-0" />
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-sm font-bold uppercase tracking-wider">Playlist</span>
        <h1 class="text-5xl md:text-8xl font-black tracking-tighter">
          Liked Songs
        </h1>
        <div class="flex items-center gap-2 text-sm mt-2 font-medium">
          <NuxtImg
            v-if="user?.avatar"
            :src="user.avatar"
            class="w-6 h-6 rounded-full"
          />
          <span class="text-text-primary">{{ user?.name || "User" }}</span>
          <span class="text-text-secondary before:content-['•'] before:mr-2"
            >X songs</span
          >
        </div>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-4">
        <button
          class="w-14 h-14 rounded-full bg-accent-primary text-black flex items-center justify-center hover:scale-105 hover:bg-[#1ed760] transition-all shadow-xl"
        >
          <Icon name="lucide:play" class="w-6 h-6 ml-1 fill-current" />
        </button>
      </div>

      <div class="flex items-center gap-4 text-text-secondary">
        <div class="relative group">
          <Icon
            name="lucide:search"
            class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="text"
            placeholder="Search in playlist"
            class="bg-background-sidebar rounded-[4px] py-1.5 pl-9 pr-3 text-sm focus:outline-none focus:bg-background-hover focus:text-text-primary transition-all w-48 group-hover:bg-background-hover"
          />
        </div>
        <button
          class="flex items-center gap-2 hover:text-text-primary hover:scale-105 transition-all text-sm font-medium"
        >
          Date Added <Icon name="lucide:chevron-down" class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Table Header -->
    <div
      class="grid grid-cols-[16px_4fr_3fr_2fr_minmax(120px,1fr)] gap-4 px-4 py-2 border-b border-background-hover text-text-secondary text-sm font-medium sticky top-16 bg-background-main/95 backdrop-blur z-10"
    >
      <div class="text-center">#</div>
      <div>Title</div>
      <div>Album</div>
      <div>Date added</div>
      <div class="text-right flex justify-end">
        <Icon name="lucide:clock" class="w-4 h-4" />
      </div>
    </div>

    <!-- Track List (Virtual Scroller or v-for) -->
    <div class="mt-4 flex flex-col gap-1">
      <TrackTable />
    </div>
  </div>
</template>

<script setup lang="ts">
import TrackTable from "~/components/playlist/TrackTable.vue";

definePageMeta({
  middleware: "auth",
});

const { user } = useUserSession();
</script>
