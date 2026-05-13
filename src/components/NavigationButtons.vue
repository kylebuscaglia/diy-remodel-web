<template>
  <div class="mt-8 flex justify-between">
    <button
      v-if="showBack"
      class="rounded-lg border border-gray-300 bg-white px-6 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50"
      @click="$emit('back')"
    >
      Back
    </button>
    <div v-else />
    <button
      v-if="showNext"
      :disabled="!canProceed"
      :class="[
        'rounded-lg px-6 py-2.5 font-medium text-white transition',
        canProceed
          ? 'bg-blue-600 hover:bg-blue-700 shadow-sm'
          : 'cursor-not-allowed bg-blue-300',
      ]"
      @click="$emit('next')"
    >
      {{ nextLabel }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  showBack: Boolean,
  showNext: { type: Boolean, default: true },
  canProceed: Boolean,
  nextLabel: { type: String, default: 'Next' },
})
defineEmits(['back', 'next'])
</script>
