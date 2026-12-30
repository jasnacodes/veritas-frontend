<!-- Six single-digit boxes for the email code. Moves on as you type, supports paste and backspace.
     v-model = the code so far; emits "complete" when all six digits are in. -->
<template>
  <fieldset class="vf-code" dir="ltr">
    <legend class="sr-only">{{ tx.codeLabel }}</legend>
    <template v-for="(d, i) in digits" :key="i">
      <span v-if="i === 3" class="vf-dash" aria-hidden="true" />
      <input
        :ref="(el) => (boxes[i] = el)"
        :value="d"
        type="text"
        inputmode="numeric"
        maxlength="1"
        :autocomplete="i === 0 ? 'one-time-code' : 'off'"
        :aria-label="`${tx.digit} ${i + 1}`"
        :class="{ 'is-filled': !!d }"
        @input="onInput(i, $event)"
        @keydown="onKey(i, $event)"
        @paste="onPaste"
      />
    </template>
  </fieldset>
</template>

<script setup>
const props = defineProps({ modelValue: { type: String, default: '' } })
const { tx } = useBookingText()
const emit = defineEmits(['update:modelValue', 'complete'])

const digits = ref(Array.from({ length: 6 }, (_, i) => props.modelValue[i] || ''))
const boxes = []

function update() {
  const code = digits.value.join('')
  emit('update:modelValue', code)
  if (code.length === 6) emit('complete', code)
}

function onInput(i, e) {
  const v = e.target.value.replace(/\D/g, '').slice(-1)
  e.target.value = v
  digits.value[i] = v
  if (v && boxes[i + 1]) boxes[i + 1].focus()
  update()
}

function onKey(i, e) {
  if (e.key === 'Backspace' && !digits.value[i] && i > 0) {
    digits.value[i - 1] = ''
    boxes[i - 1].focus()
    update()
  }
  if (e.key === 'ArrowLeft' && i > 0) boxes[i - 1].focus()
  if (e.key === 'ArrowRight' && i < 5) boxes[i + 1].focus()
}

function onPaste(e) {
  const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6)
  if (!pasted) return
  e.preventDefault()
  digits.value = Array.from({ length: 6 }, (_, k) => pasted[k] || '')
  ;(boxes[pasted.length] || boxes[5]).focus()
  update()
}

function focusFirstEmpty() {
  ;(boxes[digits.value.findIndex((d) => !d)] || boxes[0])?.focus()
}

// Empties every box, ready for the code to be typed again
function reset() {
  digits.value = Array(6).fill('')
  update()
  boxes[0]?.focus()
}

onMounted(() => boxes[0]?.focus())
defineExpose({ focusFirstEmpty, reset })
</script>
