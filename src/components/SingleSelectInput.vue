<template>
  <div :class="['grid gap-3', gridCols]">
    <OptionCard
      v-for="option in question.answerOptions"
      :key="option.id"
      :label="option.label"
      :selected="modelValue === option.value"
      @select="$emit('update:modelValue', option.value)"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import OptionCard from './OptionCard.vue'

const props = defineProps({
  question: Object,
  modelValue: String,
})
defineEmits(['update:modelValue'])

const gridCols = computed(() => {
  const count = props.question.answerOptions?.length || 2
  if (count <= 2) return 'sm:grid-cols-2'
  if (count <= 3) return 'sm:grid-cols-3'
  return 'sm:grid-cols-2'
})
</script>
