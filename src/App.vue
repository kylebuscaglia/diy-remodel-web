<template>
  <div class="min-h-screen bg-gray-50 px-4 py-10">
    <div class="mx-auto max-w-2xl">
      <h1 class="mb-1 text-center text-3xl font-bold text-gray-900">Remodel Cost Estimator</h1>
      <p class="mb-8 text-center text-gray-500">Get an instant materials estimate for your project.</p>
      <div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <WizardShell />
      </div>
    </div>
  </div>
</template>

<script setup>
import WizardShell from './components/WizardShell.vue'
</script>
