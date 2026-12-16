<!-- Underlined text field of the booking form, with the soft focus and typing glow.
     "filter" can strip unwanted characters as the guest types. Use textarea for the message. -->
<template>
  <div
    class="dior-underline-field"
    :class="{ 'is-focused': focused, 'is-typing': typing, 'has-value': !!modelValue.trim(), 'is-invalid': invalid }"
  >
    <label :for="id" :class="{ 'sr-only': hideLabel }">{{ label }}</label>
    <component
      :is="textarea ? 'textarea' : 'input'"
      :id="id"
      :value="modelValue"
      :class="textarea ? 'dior-underline-textarea' : 'dior-underline-input'"
      :type="textarea ? null : type"
      :placeholder="placeholder || null"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :maxlength="maxlength"
      :min="min"
      @focus="focused = true"
      @blur="onBlur"
      @input="onInput"
      @change="emit('change', $event)"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
  id: { type: String, required: true },
  label: { type: String, required: true },
  hideLabel: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  textarea: { type: Boolean, default: false },
  autocomplete: { type: String, default: null },
  inputmode: { type: String, default: null },
  maxlength: { type: Number, default: null },
  min: { type: String, default: null },
  invalid: { type: Boolean, default: false },
  filter: { type: Function, default: null }
})
const emit = defineEmits(['update:modelValue', 'change'])

const focused = ref(false)
const typing = ref(false)
let timer = null

function onBlur() {
  focused.value = false
  typing.value = false
}

function onInput(e) {
  const v = props.filter ? props.filter(e.target.value) : e.target.value
  if (v !== e.target.value) e.target.value = v
  emit('update:modelValue', v)
  // Restart the gentle shimmer on every keystroke
  typing.value = false
  requestAnimationFrame(() => { typing.value = true })
  clearTimeout(timer)
  timer = setTimeout(() => { typing.value = false }, 950)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>
