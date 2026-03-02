<template>
  <div
    class="bg-background-card hover:bg-background-hover transition-colors rounded-xl p-4 cursor-pointer group flex flex-col gap-3"
  >
    <div
      class="relative w-full aspect-square rounded shadow-lg overflow-hidden flex-shrink-0"
    >
      <NuxtImg v-if="image" :src="image" class="w-full h-full object-cover" />
      <div
        v-else
        class="w-full h-full bg-background-hover flex items-center justify-center"
      >
        <Icon name="lucide:music" class="w-12 h-12 text-text-secondary" />
      </div>

      <div
        class="absolute bottom-2 right-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
      >
        <button
          class="w-12 h-12 rounded-full bg-accent-primary text-black flex items-center justify-center hover:scale-105 hover:bg-[#1ed760] shadow-xl"
        >
          <Icon name="lucide:play" class="w-6 h-6 ml-1 fill-current" />
        </button>
      </div>
    </div>

    <div class="flex flex-col gap-1 min-h-[48px]">
      <h3 class="font-bold text-text-primary truncate">{{ title }}</h3>
      <p class="text-sm text-text-secondary line-clamp-2" v-if="description">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
  image?: string;
}>();
</script>
