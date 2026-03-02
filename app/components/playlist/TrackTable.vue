<template>
  <div class="w-full">
    <div
      v-for="i in 20"
      :key="i"
      class="grid grid-cols-[16px_4fr_3fr_2fr_minmax(120px,1fr)] gap-4 px-4 py-2 rounded-md hover:bg-background-hover group transition-colors cursor-pointer text-sm items-center"
    >
      <!-- Number / Play Button -->
      <div class="text-text-secondary text-right w-4 flex justify-end">
        <span class="group-hover:hidden">{{ i }}</span>
        <Icon
          name="lucide:play"
          class="w-4 h-4 text-text-primary hidden group-hover:block fill-current"
        />
      </div>

      <!-- Title -->
      <div class="flex items-center gap-4 truncate">
        <div
          class="w-10 h-10 bg-background-sidebar rounded flex-shrink-0 flex items-center justify-center"
        >
          <Icon name="lucide:music" class="w-4 h-4 text-text-secondary" />
        </div>
        <div class="flex flex-col truncate">
          <span
            class="text-text-primary font-medium truncate group-hover:underline"
            >Boilerplate Track {{ i }}</span
          >
          <span class="text-text-secondary text-xs truncate hover:underline"
            >Antigravity Artist</span
          >
        </div>
      </div>

      <!-- Album -->
      <div class="text-text-secondary truncate hover:underline hidden md:block">
        Antigravity Boilerplate Album
      </div>

      <!-- Date -->
      <div class="text-text-secondary truncate hidden lg:block">2 days ago</div>

      <!-- Duration / Actions -->
      <div class="flex items-center justify-end gap-4 text-text-secondary">
        <button
          class="opacity-0 group-hover:opacity-100 hover:text-text-primary transition-opacity"
        >
          <Icon
            name="lucide:heart"
            class="w-4 h-4 hover:fill-current hover:text-accent-primary"
          />
        </button>
        <span class="font-mono text-sm w-10 text-right">3:14</span>
        <button
          class="opacity-0 group-hover:opacity-100 hover:text-text-primary transition-opacity"
        >
          <Icon name="lucide:more-horizontal" class="w-5 h-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// In real app, this takes a 'tracks' prop and uses vue-draggable-next for reordering
</script>
