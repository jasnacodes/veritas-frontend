<!-- WhatsApp number with its country code. The list has flags, so it is our own dropdown (a browser's
     select cannot show images). The row reads left to right in Arabic too. -->
<template>
  <div class="gd-field gd-phone" :class="{ 'is-invalid': invalid }" dir="ltr">
    <div ref="root" class="custom-select-wrap" :class="{ open }" @focusout="onFocusOut">
      <button
        ref="trigger"
        type="button"
        class="gd-code"
        aria-haspopup="listbox"
        :aria-expanded="open"
        :aria-label="`${codeLabel}: ${nameOf(current[1])} +${current[0]}`"
        @click="open ? close() : show()"
        @keydown.down.prevent="show"
        @keydown.up.prevent="show"
        @keydown.esc="close()"
      >
        <img :src="flag(current[1])" alt="" width="24" height="18" />
        <span>+{{ current[0] }}</span>
        <svg class="custom-select-chevron" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
        </svg>
      </button>
      <div ref="menu" class="custom-select-menu" role="listbox" :aria-label="codeLabel" :inert="!open" @keydown="onMenuKey">
        <button
          v-for="[dial, country] in DIAL_CODES"
          :key="dial"
          type="button"
          class="custom-select-option gd-code-option"
          :class="{ selected: dial === code }"
          role="option"
          :aria-selected="dial === code"
          @click="pick(dial)"
        >
          <img :src="flag(country)" alt="" width="24" height="18" loading="lazy" />
          <span class="gd-code-name" dir="auto">{{ nameOf(country) }}</span>
          <span>+{{ dial }}</span>
        </button>
      </div>
    </div>
    <input
      ref="input"
      :name="name"
      :value="modelValue"
      type="tel"
      inputmode="tel"
      autocomplete="tel-national"
      maxlength="18"
      :placeholder="placeholder"
      :aria-label="label"
      required
      @input="onInput"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
  code: { type: String, default: '971' },
  lang: { type: String, default: 'en' },
  label: { type: String, required: true },
  codeLabel: { type: String, required: true },
  placeholder: { type: String, default: '' },
  name: { type: String, default: null },
  message: { type: String, default: '' }, // for plain forms: what the browser says about a wrong number
  invalid: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'update:code'])

const root = ref(null)
const trigger = ref(null)
const menu = ref(null)
const open = ref(false)

const current = computed(() => DIAL_CODES.find((c) => c[0] === props.code) || DIAL_CODES[0])
const regions = computed(() => new Intl.DisplayNames([props.lang], { type: 'region' }))
const nameOf = (country) => regions.value.of(country)
const flag = (country) => `/assets/flags/${country.toLowerCase()}.svg`

// A plain form is held back by the browser itself until the number is valid
const input = ref(null)
function check() {
  if (!props.message) return
  const wrong = props.modelValue && !isValidMobile(joinPhone(props.code, props.modelValue))
  input.value?.setCustomValidity(wrong ? props.message : '')
}
watch(() => [props.modelValue, props.code, props.message], check, { flush: 'post' })
onMounted(check)

const options = () => [...menu.value.querySelectorAll('[role="option"]')]

function show() {
  open.value = true
  nextTick(() => (options().find((o) => o.getAttribute('aria-selected') === 'true') || options()[0])?.focus())
}

function close(back = false) {
  open.value = false
  if (back) trigger.value.focus()
}

function pick(dial) {
  emit('update:code', dial)
  close(true)
}

// Arrows, Home and End move in the list; a letter jumps to the next country starting with it
function onMenuKey(e) {
  const list = options()
  const at = list.indexOf(document.activeElement)
  const moves = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: list.length - 1 }
  if (e.key === 'Escape') {
    e.preventDefault()
    close(true)
  } else if (e.key in moves) {
    e.preventDefault()
    list[(moves[e.key] + list.length) % list.length].focus()
  } else if (e.key.length === 1 && e.key !== ' ') {
    const starts = (o) => o.querySelector('.gd-code-name').textContent.toLocaleLowerCase(props.lang).startsWith(e.key.toLocaleLowerCase(props.lang))
    const next = [...list.slice(at + 1), ...list.slice(0, at + 1)].find(starts)
    next?.focus()
  }
}

// Tabbing away closes the list
function onFocusOut(e) {
  if (e.relatedTarget && !root.value.contains(e.relatedTarget)) open.value = false
}

function onInput(e) {
  const v = e.target.value.replace(/(?!^\+)[^0-9 ]/g, '')
  if (v !== e.target.value) e.target.value = v
  emit('update:modelValue', v)
}

// Close when clicking anywhere else on the page
function onDocClick(e) {
  if (open.value && !root.value.contains(e.target)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>
