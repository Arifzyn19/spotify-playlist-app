<template>
  <div
    class="fixed bottom-0 left-0 right-0 h-24 bg-[#181818] border-t border-background-hover px-4 flex items-center justify-between z-50 shadow-2xl"
  >
    <div class="flex items-center gap-4 w-1/3 min-w-[200px]">
      <div v-if="currentTrack" class="flex gap-4 items-center">
        <NuxtImg
          :src="currentTrack.albumImage"
          class="w-14 h-14 rounded shadow-md object-cover"
        />
        <div class="flex flex-col">
          <span
            class="text-sm font-bold text-text-primary hover:underline cursor-pointer truncate max-w-[200px]"
            >{{ currentTrack.name }}</span
          >
          <span
            class="text-xs text-text-secondary hover:underline cursor-pointer truncate max-w-[200px]"
            >{{ currentTrack.artist }}</span
          >
        </div>
        <button class="text-text-secondary hover:text-text-primary ml-2">
          <Icon name="lucide:heart" class="w-4 h-4" />
        </button>
      </div>
    </div>

    <div class="flex flex-col items-center justify-center w-1/3 max-w-[400px]">
      <div class="flex items-center gap-6 mb-2">
        <button
          class="text-text-secondary hover:text-text-primary transition-colors"
        >
          <Icon name="lucide:shuffle" class="w-4 h-4" />
        </button>
        <button
          class="text-text-secondary hover:text-text-primary transition-colors"
        >
          <Icon name="lucide:skip-back" class="w-5 h-5 fill-current" />
        </button>
        <button
          @click="togglePlay"
          class="w-8 h-8 rounded-full bg-text-primary text-black flex items-center justify-center hover:scale-105 transition-transform"
        >
          <Icon
            :name="isPlaying ? 'lucide:pause' : 'lucide:play'"
            class="w-4 h-4 fill-current ml-[2px]"
            :class="{ 'ml-0': isPlaying }"
          />
        </button>
        <button
          class="text-text-secondary hover:text-text-primary transition-colors"
        >
          <Icon name="lucide:skip-forward" class="w-5 h-5 fill-current" />
        </button>
        <button
          class="text-text-secondary hover:text-text-primary transition-colors"
        >
          <Icon name="lucide:repeat" class="w-4 h-4" />
        </button>
      </div>
      <div class="w-full flex items-center gap-2">
        <span class="text-xs text-text-secondary font-mono w-8 text-right"
          >0:12</span
        >
        <div
          class="flex-1 h-1 bg-background-hover rounded-full overflow-hidden group cursor-pointer relative"
        >
          <div
            class="bg-text-secondary group-hover:bg-accent-primary h-full transition-all duration-200 w-[30%]"
          ></div>
        </div>
        <span class="text-xs text-text-secondary font-mono w-8 text-left"
          >0:30</span
        >
      </div>
    </div>

    <div class="w-1/3 flex justify-end items-center gap-4 min-w-[200px]">
      <button class="text-text-secondary hover:text-text-primary">
        <Icon name="lucide:mic-2" class="w-4 h-4" />
      </button>
      <button class="text-text-secondary hover:text-text-primary">
        <Icon name="lucide:list-music" class="w-4 h-4" />
      </button>
      <button class="text-text-secondary hover:text-text-primary">
        <Icon name="lucide:monitor-speaker" class="w-4 h-4" />
      </button>
      <div class="flex items-center gap-2 group w-24">
        <Icon name="lucide:volume-2" class="w-5 h-5 text-text-secondary" />
        <div
          class="flex-1 h-1 bg-background-hover rounded-full self-center cursor-pointer"
        >
          <div
            class="bg-text-secondary group-hover:bg-accent-primary h-full w-3/4 rounded-full"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const isPlaying = ref(false);
const currentTrack = ref<any>({
  name: "Mock Track Preview",
  artist: "Antigravity Fake Artist",
  albumImage:
    "https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228",
});

const togglePlay = () => {
  isPlaying.value = !isPlaying.value;
};
</script>
