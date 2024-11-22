<script setup>
import { ref, useTemplateRef, onMounted } from 'vue'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import DOMPurify from 'dompurify'

const model = defineModel()

const props = defineProps({
  label: {
    type: String,
    default: 'Поле з підсвіткою'
  },
  appendInnerIcon: {
    type: String,
    default: 'mdi-cart-arrow-down'
  },
  maxlength: {
    type: Number,
    default: 40
  },
  maxWidth: {
    type: [String, Number],
    default: '40ch'
  },
  handler: {
    type: Function,
    required: true
  }
})

const isFocused = ref(false)
onMounted(() => {
  inputFormat()
})

const colorizedInput = ref('')
const highlightFieldRef = useTemplateRef('highlight-field')

function inputFormat() {
  if (!model.value) {
    colorizedInput.value = ''
    return
  }
  isFocused.value = false

  colorizedInput.value = DOMPurify.sanitize(props.handler(model.value))
}

function focusOnField() {
  isFocused.value = true
  highlightFieldRef.value.focus()
}
</script>

<template>
  <div class="highlight-field">
    <v-text-field
      ref="highlight-field"
      v-model="model"
      inputmode="text"
      autocomplete="off"
      spellcheck="false"
      autocorrect="off"
      autocapitalize="characters"
      :class="{
        'hide-input': !isFocused
      }"
      :append-inner-icon="props.appendInnerIcon"
      :maxlength="props.maxlength"
      :max-width="convertToUnit(props.maxWidth)"
      :label="props.label"
      @focus="isFocused = true"
      @blur="inputFormat"
      @click:append-inner="inputFormat"
    >
    </v-text-field>
    <div
      v-show="!isFocused"
      class="colorize-title text-truncate"
      :style="`max-width: calc(${convertToUnit(props.maxWidth)} - 24px);`"
      @click="focusOnField"
    >
      <span v-html="colorizedInput"></span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.highlight-field {
  width: 100%;
  .colorize-title {
    position: relative;
    top: -50px;
    background-color: rgb(var(--v-theme-background));
    width: fit-content;
  }
}
</style>
