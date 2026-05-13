<template>
  <div>
    <h2 class="mb-2 text-2xl font-bold text-gray-900">Review Your Selections</h2>
    <p class="mb-6 text-gray-500">Confirm your choices before getting an estimate.</p>
    <div class="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-6">
      <div class="flex justify-between border-b border-gray-200 pb-3">
        <span class="font-medium text-gray-600">Project</span>
        <span class="font-semibold text-gray-900">{{ state.projectType?.name }}</span>
      </div>
      <div
        v-for="(item, index) in summaryItems"
        :key="index"
        :class="[
          'flex justify-between pb-3',
          index < summaryItems.length - 1 ? 'border-b border-gray-200' : '',
        ]"
      >
        <span class="font-medium text-gray-600">{{ item.question }}</span>
        <span class="font-semibold text-gray-900">{{ item.answer }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWizard } from '../composables/useWizard.js'

const { state, getSummaryItems } = useWizard()

const summaryItems = computed(() => getSummaryItems())
</script>
