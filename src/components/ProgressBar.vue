<template>
  <div class="mb-8 flex items-center justify-center gap-1 sm:gap-2">
    <template v-for="step in totalSteps" :key="step">
      <div
        :class="[
          'flex items-center justify-center rounded-full font-bold transition-all duration-200',
          compact ? 'h-7 w-7 text-xs' : 'h-9 w-9 text-sm',
          step < currentStep
            ? 'bg-blue-600 text-white'
            : step === currentStep
              ? 'border-2 border-blue-600 bg-white text-blue-600 shadow-sm'
              : 'border-2 border-gray-200 bg-white text-gray-400',
        ]"
      >
        <svg v-if="step < currentStep" :class="compact ? 'h-3 w-3' : 'h-4 w-4'" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <span v-else>{{ step }}</span>
      </div>
      <div
        v-if="step < totalSteps"
        :class="[
          'h-0.5 transition-colors duration-200',
          compact ? 'w-3 sm:w-4' : 'w-6',
          step < currentStep ? 'bg-blue-600' : 'bg-gray-200',
        ]"
      />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentStep: Number,
  totalSteps: Number,
})

const compact = computed(() => props.totalSteps > 8)
</script>
