<script setup>
import { ref, computed, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { vMaska } from 'maska/vue'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'

const model = defineModel()

const props = defineProps({
  /** Назва поля, по замовчуванню ТЕЛЕФОН */
  label: {
    type: String,
    default: 'Телефон'
  },
  /** Відображати іконку для роботи з буфером обміну? */
  clipboard: {
    type: Boolean,
    default: true
  },
  /** Відображати іконку очистки, коли поле повністю заповнене? */
  clearable: {
    type: Boolean,
    default: true
  },
  /** Ширина поля бажано задавати в ch */
  maxWidth: {
    type: [String, Number]
  },
  rules: {
    type: Array,
    default: []
  }
})

const emit = defineEmits(['click:clear','blur', 'focus'])
const { mobile } = useDisplay()

const maskedValue = ref('')
const unmaskedValue = ref('')
const isFocused = ref(false)
defineExpose({ unmaskedValue })

watch(
  model,
  (newPhone, oldPhone) => {
    if (newPhone?.length === 13 && newPhone !== oldPhone) {
      maskedValue.value = newPhone
    } else if (!newPhone) {
      clearField()
    }
  },
  { immediate: true }
)

watch(unmaskedValue, (newPhone) => {
  if (newPhone?.length === 10 && newPhone !== model.value) {
    model.value = `+38${newPhone}`
  }
})

watch(isFocused, value => {
  if(value) {
    emit('focus')
  } else {
    emit('blur')
  }
})

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    let time = text?.replace('+38', '')
    if (time.startsWith('380')) {
      time = time.replace('380', '0')
    }
    maskedValue.value = time
      .replace(/\D/g, "")
      .slice(0, 13)
  } catch (error) {
    console.error('Помилка буфера обміну:', error)
  }
}

function clearField() {
  maskedValue.value = ''
  unmaskedValue.value = ''
  model.value = ''
  emit('click:clear')
}

const fieldMaxWidth = computed(() => {
  if (props.clearable) return props.maxWidth || '20.4ch'
  return props.maxWidth || '17.4ch'
})

const shouldShowIcon = computed(() => {
  return (mobile.value  || isFocused.value)
})
</script>

<template>
  <v-text-field
    class="s-phone-field field-hover-handle"
    v-model="maskedValue"
    v-maska:unmaskedValue.unmasked="'+38 (###) ### ## ##'"
    :label="props.label"
    :max-width="convertToUnit(fieldMaxWidth)"
    type="tel"
    inputmode="tel"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    @paste.stop="pasteFromClipboard"
    @focus="isFocused = true"
    @blur="isFocused = false"
    :rules="rules"
  >
    <template v-if="$slots['prepend-inner']" #prepend-inner>
      <slot name="prepend-inner" />
    </template>
    <template #append-inner>
      <v-icon v-if="props.clearable && maskedValue?.length" :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`" @click.stop="clearField" icon="mdi-close" />
      <v-icon
        v-else-if="props.clipboard"
        @click.stop="pasteFromClipboard"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>

<style lang="scss">
.s-phone-field {
  .v-field__input {
    padding-inline: unset;
  }
  .v-field__clearable {
    margin-inline: unset;
  }
}
</style>
