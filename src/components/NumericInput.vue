<template>
  <div class="mx-auto max-w-xs">
    <label class="mb-2 block text-sm font-medium text-gray-700">{{ question.text }}</label>
    <input
      :value="modelValue"
      type="number"
      min="1"
      placeholder="e.g. 200"
      class="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
      @input="handleInput($event.target.value)"
    />
    <p v-if="errorMessage" class="mt-2 text-sm text-red-600">{{ errorMessage }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  question: Object,
  modelValue: [String, Number],
})
const emit = defineEmits(['update:modelValue'])

const errorMessage = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined || props.modelValue === '') return null
  const num = Number(props.modelValue)
  if (isNaN(num)) return 'Please enter a valid number'
  if (num <= 0) return 'Please enter a value greater than 0'
  return null
})

function handleInput(value) {
  emit('update:modelValue', value)
}
</script>
