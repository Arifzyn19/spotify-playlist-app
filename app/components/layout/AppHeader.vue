<template>
  <header
    class="h-16 flex items-center justify-between px-6 bg-transparent sticky top-0 z-10 transition-colors duration-300 backdrop-blur-sm bg-background-main/80"
  >
    <div class="flex items-center gap-2">
      <button
        class="w-8 h-8 rounded-full bg-background-sidebar flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors disabled:opacity-50"
      >
        <Icon name="lucide:chevron-left" class="w-5 h-5" />
      </button>
      <button
        class="w-8 h-8 rounded-full bg-background-sidebar flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors disabled:opacity-50"
      >
        <Icon name="lucide:chevron-right" class="w-5 h-5" />
      </button>
    </div>

    <div class="flex items-center gap-4">
      <template v-if="loggedIn">
        <button
          class="flex items-center gap-2 bg-background-sidebar hover:bg-background-hover transition-colors rounded-full p-1 pr-3"
        >
          <NuxtImg
            v-if="user?.avatar"
            :src="user.avatar"
            class="w-7 h-7 rounded-full"
          />
          <div
            v-else
            class="w-7 h-7 rounded-full bg-background-hover flex items-center justify-center"
          >
            <Icon name="lucide:user" class="w-4 h-4" />
          </div>
          <span class="text-sm font-medium">{{ user?.name || "Profile" }}</span>
          <Icon name="lucide:chevron-down" class="w-4 h-4 ml-1" />
        </button>
      </template>
      <template v-else>
        <button
          class="text-text-secondary hover:text-text-primary font-bold px-4 py-2 transition-colors"
        >
          Sign up
        </button>
        <button
          class="bg-text-primary text-black rounded-full font-bold px-6 py-2 hover:scale-105 transition-transform"
          @click="login"
        >
          Log in
        </button>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
// Using mock auth state for UI visualization before full Nuxt Auth setup
const loggedIn = ref(false);
const user = ref<any>(null);

const login = () => {
  // Mock login behavior trigger
  window.location.href = "/api/auth/spotify";
};
</script>
