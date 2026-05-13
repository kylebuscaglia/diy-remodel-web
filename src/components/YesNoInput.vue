<template>
  <div class="grid gap-3 sm:grid-cols-2">
    <OptionCard
      label="Yes"
      :selected="modelValue === 'Yes'"
      @select="$emit('update:modelValue', 'Yes')"
    />
    <OptionCard
      label="No"
      :selected="modelValue === 'No'"
      @select="$emit('update:modelValue', 'No')"
    />
  </div>
</template>

<script setup>
import OptionCard from './OptionCard.vue'

defineProps({
  modelValue: String,
})
defineEmits(['update:modelValue'])
</script>
