<template>
  <div>
    <h2 class="mb-2 text-2xl font-bold text-gray-900">Your Estimate</h2>
    <p class="mb-6 text-gray-500">
      Materials for a {{ state.answers[dimensionQuestionId] || '' }} sq ft {{ state.projectType?.name }} remodel.
    </p>

    <LoadingSpinner v-if="state.loading" text="Generating estimate..." />

    <div v-else-if="state.error" class="text-center py-8">
      <p class="text-red-600 mb-4">{{ state.error }}</p>
      <button
        class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        @click="retry"
      >
        Retry
      </button>
    </div>

    <template v-else-if="state.estimate">
      <div class="overflow-x-auto rounded-xl border border-gray-200">
        <table class="w-full text-left text-sm">
          <thead class="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th class="w-8 px-2 py-3" />
              <th class="px-4 py-3">Material</th>
              <th class="px-4 py-3 text-right">Qty</th>
              <th class="px-4 py-3 text-center" colspan="2">
                <span class="text-orange-600">Home Depot</span>
              </th>
              <th class="px-4 py-3 text-center" colspan="2">
                <span class="text-blue-700">Lowe's</span>
              </th>
            </tr>
            <tr class="border-t border-gray-100 bg-gray-50 text-[10px] uppercase tracking-wide text-gray-400">
              <th class="px-2 py-1" />
              <th class="px-4 py-1" />
              <th class="px-4 py-1" />
              <th class="px-4 py-1 text-right">Unit</th>
              <th class="px-4 py-1 text-right">Total</th>
              <th class="px-4 py-1 text-right">Unit</th>
              <th class="px-4 py-1 text-right">Total</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="item in visibleItems" :key="item.name" class="group hover:bg-gray-50">
              <td class="px-2 py-3 text-center">
                <button
                  class="inline-flex h-6 w-6 items-center justify-center rounded-full text-gray-300 transition hover:bg-red-50 hover:text-red-500 group-hover:text-gray-400"
                  title="Remove item"
                  @click="removeItem(item.name)"
                >
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </td>
              <td class="px-4 py-3 font-medium text-gray-900">{{ item.name }}</td>
              <td class="px-4 py-3 text-right text-gray-600">{{ item.quantity }} {{ item.unit }}</td>
              <td class="px-4 py-3 text-right text-gray-600">${{ formatCost(item.hd.unitCost) }}</td>
              <td class="px-4 py-3 text-right">
                <a
                  :href="item.hd.url"
                  target="_blank"
                  rel="noopener"
                  :class="[
                    'font-semibold',
                    item.hd.totalCost <= item.lowes.totalCost ? 'text-green-600' : 'text-gray-900',
                  ]"
                >
                  ${{ formatCost(item.hd.totalCost) }}
                </a>
              </td>
              <td class="px-4 py-3 text-right text-gray-600">${{ formatCost(item.lowes.unitCost) }}</td>
              <td class="px-4 py-3 text-right">
                <a
                  :href="item.lowes.url"
                  target="_blank"
                  rel="noopener"
                  :class="[
                    'font-semibold',
                    item.lowes.totalCost <= item.hd.totalCost ? 'text-green-600' : 'text-gray-900',
                  ]"
                >
                  ${{ formatCost(item.lowes.totalCost) }}
                </a>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <td />
              <td colspan="2" class="px-4 py-3 text-right font-bold">Totals</td>
              <td class="px-4 py-3" />
              <td class="px-4 py-3 text-right text-base font-bold text-orange-600">
                ${{ formatCost(hdTotal) }}
              </td>
              <td class="px-4 py-3" />
              <td class="px-4 py-3 text-right text-base font-bold text-blue-700">
                ${{ formatCost(lowesTotal) }}
              </td>
            </tr>
            <tr class="bg-green-50">
              <td />
              <td colspan="2" class="px-4 py-3 text-right text-lg font-bold text-gray-900">
                Mix &amp; Match Best
              </td>
              <td colspan="4" class="px-4 py-3 text-right text-lg font-bold text-green-600">
                ${{ formatCost(mixMatchTotal) }}
                <span class="ml-1 text-sm font-normal text-gray-500">
                  saves ${{ formatCost(Math.min(hdTotal, lowesTotal) - mixMatchTotal) }} vs. single store
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <Transition name="fade">
        <div v-if="removedItems.size > 0" class="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <div class="flex items-center justify-between">
            <span class="text-sm text-amber-800">
              {{ removedItems.size }} item{{ removedItems.size > 1 ? 's' : '' }} removed
            </span>
            <button
              class="text-sm font-medium text-amber-700 underline transition hover:text-amber-900"
              @click="restoreAll"
            >
              Restore all
            </button>
          </div>
          <div class="mt-2 flex flex-wrap gap-2">
            <button
              v-for="name in removedItems" :key="name"
              class="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm transition hover:bg-amber-100"
              @click="restoreItem(name)"
            >
              <svg class="h-3 w-3 text-amber-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
              {{ name }}
            </button>
          </div>
        </div>
      </Transition>

      <p class="mt-3 text-center text-xs text-gray-400">
        Click any total to shop that item. Green highlights the lower price.
      </p>

      <div class="mt-8 text-center">
        <button
          class="rounded-lg border border-gray-300 bg-white px-6 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50"
          @click="reset()"
        >
          Start Over
        </button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useWizard } from '../composables/useWizard.js'
import LoadingSpinner from './LoadingSpinner.vue'

const { state, reset, submitEstimate } = useWizard()

const removedItems = reactive(new Set())

// Find the dimension question ID from the first NUMERIC_INPUT question
const dimensionQuestionId = computed(() => {
  for (const q of state.questions) {
    if (q.type === 'NUMERIC_INPUT') return q.id
  }
  return null
})

const visibleItems = computed(() =>
  (state.estimate || []).filter((item) => !removedItems.has(item.name))
)

function removeItem(name) {
  removedItems.add(name)
}

function restoreItem(name) {
  removedItems.delete(name)
}

function restoreAll() {
  removedItems.clear()
}

const hdTotal = computed(() =>
  visibleItems.value.reduce((sum, item) => sum + item.hd.totalCost, 0)
)

const lowesTotal = computed(() =>
  visibleItems.value.reduce((sum, item) => sum + item.lowes.totalCost, 0)
)

const mixMatchTotal = computed(() =>
  visibleItems.value.reduce((sum, item) => sum + Math.min(item.hd.totalCost, item.lowes.totalCost), 0)
)

function formatCost(value) {
  return Number(value).toFixed(2)
}

function retry() {
  submitEstimate()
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
