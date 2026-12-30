<!-- The phone box of the "Request a call back" forms: the same country code and number rules as booking.
     The browser stops the form while the number is not valid. -->
<template>
  <div ref="root" class="ai-phone">
    <!-- The whole number, country code included -->
    <input type="hidden" name="mobile" :value="number ? joinPhone(code, number) : ''" />
    <span aria-hidden="true">{{ label }}</span>
    <PhoneField
      v-model="number"
      v-model:code="code"
      class="is-boxed"
      name="phone"
      :lang="isAr ? 'ar' : 'en'"
      :label="label"
      :code-label="isAr ? 'رمز الدولة' : 'Country code'"
      :message="isAr ? 'يرجى إدخال رقم هاتف محمول صحيح للدولة المختارة.' : 'Please enter a valid mobile number for the country selected.'"
    />
  </div>
</template>

<script setup>
defineProps({ label: { type: String, required: true } })

const { isAr } = useArabicChrome()
const code = ref('971')
const number = ref('')

// Emptying the form (after it is sent) empties this box too
const root = ref(null)
const clear = () => { code.value = '971'; number.value = '' }
let form = null
onMounted(() => {
  form = root.value.closest('form')
  form?.addEventListener('reset', clear)
})
onBeforeUnmount(() => form?.removeEventListener('reset', clear))
</script>
