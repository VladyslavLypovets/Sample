<script setup>
import { ref, computed, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { vMaska } from 'maska/vue'
import { useElementHover } from '@vueuse/core'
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
    type: String || Number
  }
})

const emit = defineEmits(['click:clear'])

const { mobile } = useDisplay()

const maskedValue = ref('')
const unmaskedValue = ref('')
defineExpose({ unmaskedValue })

const phoneField = ref()
const isHovered = useElementHover(phoneField)

watch(
  model,
  (newPhone, oldPhone) => {
    if (newPhone?.length == 13 && newPhone != oldPhone) {
      maskedValue.value = newPhone
    }
  },
  { immediate: true }
)

watch(unmaskedValue, (newPhone) => {
  if (newPhone?.length == 10 && newPhone != model.value) {
    model.value = `+38${newPhone}`
    return
  }

  // if (model.value != '') {
  //   model.value = ''
  //   maskedValue.value = ''
  // }
})

function pasteFromClipboard() {
  navigator.clipboard.readText().then((text) => {
    if (text?.length > 13) {
      maskedValue.value = text?.trim()
        .replace('+38', '')
        .replace('380', '0');
    } else {
      maskedValue.value = text
    }
    phoneField.value?.blur();
  })
}

function inputHandler(event) {
  if (event.data?.length > 13) {
    maskedValue.value = event.data?.trim()
    .replace('+38', '')
    .replace('380', '0');
  }
}

function pasteCtrlV(event) {
  maskedValue.value = (event.clipboardData || window.clipboardData).getData('text')
}

function clearField() {
  maskedValue.value = ''
  unmaskedValue.value = ''
  model.value = ''
  emit('click:clear')
}

const fieldMaxWidth = computed(() => {
  if (props.clearable) {
    return !props.maxWidth ? '20.4ch' : props.maxWidth
  }

  if (props.maxWidth) {
    return props.maxWidth
  }

  return '17.4ch'
})

const isActive = ref(false)
function setActive(value) {
  if (!mobile.value) {
    isActive.value = value
  }
}
</script>

<template>
  <v-text-field
    ref="phoneField"
    class="s-phone-field"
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
    @input="inputHandler"
    @focus="setActive(true)"
    @blur="setActive(false)"
    @paste="pasteCtrlV"
  >
    <template v-if="$slots['prepend-inner']" #prepend-inner>
      <slot name="prepend-inner" />
    </template>
    
    <template v-if="mobile || isActive || isHovered" #append-inner>
      <v-icon v-if="props.clearable && maskedValue?.length" @click="clearField">mdi-close</v-icon>
      <v-icon v-else-if="props.clipboard" @click="pasteFromClipboard">
        mdi-clipboard-arrow-down-outline
      </v-icon>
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