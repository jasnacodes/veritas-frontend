<!-- Underlined text field used on the booking steps. "filter" can strip unwanted characters as the guest types. -->
<template>
  <label class="gd-field" :class="{ 'is-invalid': invalid }">
    <span class="sr-only">{{ label }}</span>
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :maxlength="maxlength"
      required
      @input="onInput"
    />
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, required: true },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  autocomplete: { type: String, default: null },
  inputmode: { type: String, default: null },
  maxlength: { type: Number, default: null },
  invalid: { type: Boolean, default: false },
  filter: { type: Function, default: null }
})
const emit = defineEmits(['update:modelValue'])

function onInput(e) {
  const v = props.filter ? props.filter(e.target.value) : e.target.value
  if (v !== e.target.value) e.target.value = v
  emit('update:modelValue', v)
}
</script>
