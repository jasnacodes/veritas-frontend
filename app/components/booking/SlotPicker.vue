<!-- Live time slots for one doctor and date. Loaded in the browser every time (never cached),
     so patients never see a time that has just been taken. v-model = chosen time ("14:30"). -->
<template>
  <div class="slot-grid" :class="{ 'bk-attn-grid': attention }" @click="ripple">
    <p v-if="pending" class="bk-no-slots">{{ tx.checkingTimes }}</p>
    <p v-else-if="error" class="bk-no-slots">{{ error }}</p>
    <template v-else>
      <button
        v-for="s in slots"
        :key="s.time"
        type="button"
        class="slot-btn"
        :class="{ selected: modelValue === s.time }"
        :disabled="!s.available"
        @click="emit('update:modelValue', s.time)"
      >
        {{ s.status === 'reserved' ? `${s.time} (${tx.reserved})` : s.time }}
      </button>
      <p v-if="!slots.some((s) => s.available)" class="bk-no-slots">{{ tx.noTimes }}</p>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  doctorId: { type: String, required: true },
  date: { type: String, required: true },
  modelValue: { type: String, default: '' },
  attention: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])
const api = useApi()
const { isAr, tx } = useBookingText()

const slots = ref([])
const pending = ref(false)
const error = ref('')

async function load() {
  if (!props.date) return
  pending.value = true
  error.value = ''
  try {
    slots.value = await api.getSlots(props.doctorId, props.date)
    // Drop a chosen time that is no longer free
    if (props.modelValue && !slots.value.some((s) => s.time === props.modelValue && s.available)) {
      emit('update:modelValue', '')
    }
  } catch (err) {
    slots.value = []
    error.value = isAr ? tx.timesError : apiErrorMessage(err, tx.timesError)
  } finally {
    pending.value = false
  }
}

watch(() => [props.doctorId, props.date], load)
onMounted(load)

// A soft ripple wherever a time is tapped
function ripple(e) {
  const btn = e.target.closest('.slot-btn')
  if (!btn || btn.disabled) return
  const r = btn.getBoundingClientRect()
  const dot = document.createElement('span')
  dot.className = 'bk-ripple'
  dot.style.left = e.clientX - r.left + 'px'
  dot.style.top = e.clientY - r.top + 'px'
  btn.appendChild(dot)
  setTimeout(() => dot.remove(), 650)
}
</script>
