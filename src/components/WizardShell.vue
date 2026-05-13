<template>
  <div>
    <ProgressBar :current-step="state.currentStep" :total-steps="totalSteps" />

    <LoadingSpinner v-if="state.loading && !isProjectSelectionStep" text="Loading..." />

    <Transition v-else name="slide-fade" mode="out-in">
      <ProjectSelection v-if="isProjectSelectionStep" :key="'project'" />
      <QuestionStep v-else-if="currentQuestion" :key="currentQuestion.id" :question="currentQuestion" />
      <SummaryStep v-else-if="isSummaryStep" :key="'summary'" />
      <EstimateStep v-else-if="isEstimateStep" :key="'estimate'" />
    </Transition>

    <NavigationButtons
      v-if="!isEstimateStep && !state.loading"
      :show-back="canGoBack"
      :show-next="true"
      :can-proceed="canProceed"
      :next-label="isSummaryStep ? 'Get Estimate' : 'Next'"
      @back="goBack"
      @next="handleNext"
    />
  </div>
</template>

<script setup>
import { useWizard } from '../composables/useWizard.js'
import ProgressBar from './ProgressBar.vue'
import NavigationButtons from './NavigationButtons.vue'
import ProjectSelection from './ProjectSelection.vue'
import QuestionStep from './QuestionStep.vue'
import SummaryStep from './SummaryStep.vue'
import EstimateStep from './EstimateStep.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const {
  state,
  totalSteps,
  isProjectSelectionStep,
  isSummaryStep,
  isEstimateStep,
  currentQuestion,
  canGoBack,
  canProceed,
  goNext,
  goBack,
  submitEstimate,
} = useWizard()

function handleNext() {
  if (isSummaryStep.value) {
    goNext()
    submitEstimate()
  } else {
    goNext()
  }
}
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.2s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
