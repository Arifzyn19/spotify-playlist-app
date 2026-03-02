<template>
  <button
    :class="[
      'font-bold rounded-full transition-all inline-flex items-center justify-center gap-2',
      variant === 'primary'
        ? 'bg-accent-primary text-black hover:scale-105'
        : variant === 'secondary'
          ? 'text-text-primary border border-text-secondary hover:border-text-primary hover:scale-105'
          : 'text-text-secondary hover:text-text-primary',
      size === 'sm'
        ? 'px-4 py-1.5 text-sm'
        : size === 'lg'
          ? 'px-8 py-3 text-lg'
          : 'px-6 py-2 text-base',
    ]"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps({
  variant: {
    type: String,
    default: "primary", // primary, secondary, text
  },
  size: {
    type: String,
    default: "md", // sm, md, lg
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["click"]);
</script>
