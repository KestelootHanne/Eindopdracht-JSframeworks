<script setup>
import errorDot from '../assets/icons/error-dot.svg'

defineProps({
  // id van het invoerveld, het label verwijst ernaar
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  placeholder: {
    type: String,
    default: '',
  },
  // helpt de browser om het veld automatisch in te vullen (bv. "email", "postal-code")
  autocomplete: {
    type: String,
    default: 'on',
  },
  // foutmelding onder het veld, leeg = geen fout
  error: {
    type: String,
    default: '',
  },
})

// v-model: de ingevulde tekst
const model = defineModel({ type: String, default: '' })
</script>

<template>
  <!-- Figma "Field": label, invoerveld en eventueel een foutmelding met een oranje bolletje -->
  <div class="c-form-field" :class="{ 'c-form-field--error': error }">
    <label :for="id" class="c-form-field__label">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      class="c-form-field__input"
    />
    <p v-if="error" :id="`${id}-error`" class="c-form-field__error">
      <img :src="errorDot" alt="" class="c-form-field__error-dot" width="12" height="12" />
      {{ error }}
    </p>
  </div>
</template>
