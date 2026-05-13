<template>
  <div>
    <h2 class="mb-2 text-2xl font-bold text-gray-900">{{ question.text }}</h2>
    <p v-if="question.description" class="mb-6 text-gray-500">{{ question.description }}</p>

    <component
      :is="inputComponent"
      :question="question"
      :modelValue="state.answers[question.id]"
      @update:modelValue="handleAnswer(question.id, $event)"
    />

    <!-- Inline child questions -->
    <template v-if="question.children && question.children.length > 0">
      <Transition v-for="child in question.children" :key="child.id" name="fade">
        <div v-if="isChildVisible(child)" class="mt-8">
          <h3 class="mb-1 text-lg font-semibold text-gray-800">{{ child.text }}</h3>
          <p v-if="child.description" class="mb-3 text-sm text-gray-500">{{ child.description }}</p>

          <component
            :is="getInputComponent(child.type)"
            :question="child"
            :modelValue="state.answers[child.id]"
            @update:modelValue="handleAnswer(child.id, $event)"
          />

          <!-- Grandchildren (e.g., vanity -> type -> grade) -->
          <template v-if="child.children && child.children.length > 0">
            <Transition v-for="grandchild in child.children" :key="grandchild.id" name="fade">
              <div v-if="isChildVisible(grandchild)" class="mt-6">
                <h3 class="mb-1 text-lg font-semibold text-gray-800">{{ grandchild.text }}</h3>
                <p v-if="grandchild.description" class="mb-3 text-sm text-gray-500">{{ grandchild.description }}</p>

                <component
                  :is="getInputComponent(grandchild.type)"
                  :question="grandchild"
                  :modelValue="state.answers[grandchild.id]"
                  @update:modelValue="handleAnswer(grandchild.id, $event)"
                />
              </div>
            </Transition>
          </template>
        </div>
      </Transition>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useWizard } from '../composables/useWizard.js'
import SingleSelectInput from './SingleSelectInput.vue'
import YesNoInput from './YesNoInput.vue'
import NumericInput from './NumericInput.vue'

const props = defineProps({
  question: Object,
})

const { state, setAnswer, isChildVisible } = useWizard()

const componentMap = {
  SINGLE_SELECT: SingleSelectInput,
  YES_NO: YesNoInput,
  NUMERIC_INPUT: NumericInput,
}

const inputComponent = computed(() => componentMap[props.question.type])

function getInputComponent(type) {
  return componentMap[type]
}

function handleAnswer(questionId, value) {
  setAnswer(questionId, value)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
