<template>
  <button
    :disabled="disabled"
    :class="[
      'relative rounded-xl border-2 px-6 py-4 text-left transition-all duration-150',
      disabled
        ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 opacity-50'
        : selected
          ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-md'
          : 'cursor-pointer border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:shadow-sm',
    ]"
    @click="!disabled && $emit('select')"
  >
    <span class="text-lg font-medium">{{ label }}</span>
    <p v-if="description" class="mt-1 text-sm text-gray-500">{{ description }}</p>
    <span
      v-if="disabled"
      class="absolute top-2 right-2 rounded-full bg-gray-300 px-2 py-0.5 text-xs font-semibold text-gray-600"
    >
      Coming Soon
    </span>
    <svg
      v-if="selected"
      class="absolute top-2 right-2 h-6 w-6 text-blue-600"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      viewBox="0 0 24 24"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  </button>
</template>

<script setup>
defineProps({
  label: String,
  description: String,
  disabled: Boolean,
  selected: Boolean,
})
defineEmits(['select'])
</script>
