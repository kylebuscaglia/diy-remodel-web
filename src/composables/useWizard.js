import { reactive, computed, ref } from 'vue'

const state = reactive({
  currentStep: 1,
  projectType: null,
  projectTypes: [],
  questions: [],
  answers: {},
  estimate: null,
  loading: false,
  error: null,
})

export function useWizard() {
  // Steps: 1=ProjectSelection, 2..N=Questions, N+1=Summary, N+2=Estimate
  const topLevelQuestions = computed(() => state.questions)

  const totalSteps = computed(() => {
    // project selection + questions + summary + estimate
    return 1 + topLevelQuestions.value.length + 2
  })

  const isProjectSelectionStep = computed(() => state.currentStep === 1)
  const isSummaryStep = computed(() => state.currentStep === totalSteps.value - 1)
  const isEstimateStep = computed(() => state.currentStep === totalSteps.value)

  const currentQuestion = computed(() => {
    if (state.currentStep <= 1 || state.currentStep > topLevelQuestions.value.length + 1) return null
    return topLevelQuestions.value[state.currentStep - 2]
  })

  const canGoBack = computed(() => state.currentStep > 1 && !isEstimateStep.value)

  const canProceed = computed(() => {
    if (isProjectSelectionStep.value) return !!state.projectType
    if (isSummaryStep.value) return true
    if (isEstimateStep.value) return false

    const q = currentQuestion.value
    if (!q) return false
    return isQuestionAnswered(q)
  })

  function isQuestionAnswered(question) {
    const answer = state.answers[question.id]
    if (!answer && answer !== 0) return false

    // Check visible children are also answered
    if (question.children) {
      for (const child of question.children) {
        if (isChildVisible(child) && !isQuestionAnswered(child)) {
          return false
        }
      }
    }

    // Validate numeric input
    if (question.type === 'NUMERIC_INPUT') {
      const num = Number(answer)
      return !isNaN(num) && num > 0
    }

    return true
  }

  function isChildVisible(child) {
    if (!child.triggerAnswer) return true
    const parentAnswer = state.answers[getParentId(child)]
    return parentAnswer === child.triggerAnswer
  }

  function getParentId(child) {
    // Find parent by walking the question tree
    for (const q of state.questions) {
      if (q.children) {
        for (const c of q.children) {
          if (c.id === child.id) return q.id
          if (c.children) {
            for (const gc of c.children) {
              if (gc.id === child.id) return c.id
            }
          }
        }
      }
    }
    return null
  }

  function goNext() {
    if (canProceed.value && state.currentStep < totalSteps.value) {
      state.currentStep++
    }
  }

  function goBack() {
    if (state.currentStep > 1) {
      state.currentStep--
    }
  }

  function setAnswer(questionId, value) {
    const oldValue = state.answers[questionId]
    state.answers[questionId] = value

    // If answer changed, clear descendant answers (R18)
    if (oldValue !== undefined && oldValue !== value) {
      clearDescendantAnswers(questionId)
    }
  }

  function clearDescendantAnswers(questionId) {
    const children = findChildrenOf(questionId)
    for (const child of children) {
      delete state.answers[child.id]
      clearDescendantAnswers(child.id)
    }
  }

  function findChildrenOf(questionId) {
    const result = []
    function search(questions) {
      for (const q of questions) {
        if (q.id === questionId && q.children) {
          result.push(...q.children)
        }
        if (q.children) {
          search(q.children)
        }
      }
    }
    search(state.questions)
    return result
  }

  async function fetchProjectTypes() {
    state.loading = true
    state.error = null
    try {
      const res = await fetch('/api/project-types')
      if (!res.ok) throw new Error('Failed to load project types')
      state.projectTypes = await res.json()
    } catch (e) {
      state.error = e.message
    } finally {
      state.loading = false
    }
  }

  async function selectProjectType(projectType) {
    if (state.projectType?.id === projectType.id) return

    state.projectType = projectType
    state.answers = {}
    state.estimate = null
    state.loading = true
    state.error = null

    try {
      const res = await fetch(`/api/project-types/${projectType.id}/questions`)
      if (!res.ok) throw new Error('Failed to load questions')
      state.questions = await res.json()
    } catch (e) {
      state.error = e.message
      state.questions = []
    } finally {
      state.loading = false
    }
  }

  async function submitEstimate() {
    state.loading = true
    state.error = null
    try {
      const res = await fetch('/api/estimates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectTypeId: state.projectType.id,
          answers: state.answers,
        }),
      })
      if (!res.ok) throw new Error('Failed to generate estimate')
      const data = await res.json()
      state.estimate = data.items
    } catch (e) {
      state.error = e.message
    } finally {
      state.loading = false
    }
  }

  function reset() {
    state.currentStep = 1
    state.projectType = null
    state.questions = []
    state.answers = {}
    state.estimate = null
    state.error = null
  }

  // Build summary data: question labels + selected answer labels
  function getSummaryItems() {
    const items = []
    function walk(questions) {
      for (const q of questions) {
        const answer = state.answers[q.id]
        if (answer === undefined || answer === null) continue

        let displayAnswer = answer
        if (q.answerOptions && q.answerOptions.length > 0) {
          const opt = q.answerOptions.find(o => o.value === answer)
          if (opt) displayAnswer = opt.label
        }
        if (q.type === 'NUMERIC_INPUT') {
          displayAnswer = `${answer} sq ft`
        }

        items.push({ question: q.text, answer: displayAnswer })

        if (q.children) {
          for (const child of q.children) {
            if (child.triggerAnswer && state.answers[q.id] !== child.triggerAnswer) continue
            walk([child])
          }
        }
      }
    }
    walk(state.questions)
    return items
  }

  return {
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
    setAnswer,
    isChildVisible,
    fetchProjectTypes,
    selectProjectType,
    submitEstimate,
    reset,
    getSummaryItems,
  }
}
