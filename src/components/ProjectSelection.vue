<template>
  <div>
    <h2 class="mb-2 text-2xl font-bold text-gray-900">Select a Project</h2>
    <p class="mb-6 text-gray-500">Choose the room you'd like to remodel.</p>

    <LoadingSpinner v-if="state.loading" text="Loading project types..." />

    <div v-else-if="state.error" class="text-center py-8">
      <p class="text-red-600 mb-4">{{ state.error }}</p>
      <button
        class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        @click="fetchProjectTypes"
      >
        Retry
      </button>
    </div>

    <div v-else class="grid gap-3 sm:grid-cols-3">
      <OptionCard
        v-for="pt in state.projectTypes"
        :key="pt.id"
        :label="pt.name"
        :description="pt.description"
        :disabled="pt.status === 'COMING_SOON'"
        :selected="state.projectType?.id === pt.id"
        @select="selectProject(pt)"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useWizard } from '../composables/useWizard.js'
import OptionCard from './OptionCard.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const { state, fetchProjectTypes, selectProjectType } = useWizard()

onMounted(() => {
  if (state.projectTypes.length === 0) {
    fetchProjectTypes()
  }
})

function selectProject(pt) {
  selectProjectType(pt)
}
</script>
