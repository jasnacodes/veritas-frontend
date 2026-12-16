<!-- Animated dropdown used on the booking form (replaces the browser's plain select).
     options: [{ value, label }]. v-model = the chosen value. -->
<template>
  <div ref="root" class="custom-select-wrap" :class="{ open }">
    <button
      type="button"
      class="custom-select-trigger"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-labelledby="labelledby || null"
      @click.stop="open = !open"
      @keydown.esc="open = false"
    >
      <span>{{ currentLabel }}</span>
      <svg class="custom-select-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
      </svg>
    </button>
    <div class="custom-select-menu" role="listbox">
      <button
        v-for="o in options"
        :key="o.value"
        type="button"
        class="custom-select-option"
        :class="{ selected: o.value === modelValue }"
        role="option"
        :aria-selected="o.value === modelValue"
        @click="pick(o.value)"
      >
        {{ o.label }}
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
  options: { type: Array, required: true },
  labelledby: { type: String, default: '' },
  placeholder: { type: String, default: 'Select' }
})
const emit = defineEmits(['update:modelValue'])

const root = ref(null)
const open = ref(false)

const currentLabel = computed(() => props.options.find((o) => o.value === props.modelValue)?.label || props.placeholder)

function pick(value) {
  emit('update:modelValue', value)
  open.value = false
}

// Close when clicking anywhere else on the page
function onDocClick(e) {
  if (open.value && root.value && !root.value.contains(e.target)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>
