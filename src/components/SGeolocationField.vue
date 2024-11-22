<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useElementHover } from '@vueuse/core'

const model = defineModel()

const props = defineProps({
  label: {
    type: String,
    default: 'Геолокація'
  },
  maxlength: {
    type: Number,
    default: 200
  },
  maxWidth: {
    type: [String, Number],
    default: '52ch'
  }
})

const geolocationField = useTemplateRef('geolocation-field')
const isHovered = useElementHover(geolocationField)

const { mobile } = useDisplay()
const isFocused = ref(false)

const prependInnerIcon = computed(() => {
  return model.value ? 'mdi-open-in-new' : 'mdi-map-marker-outline'
})
const appendInnerIcon = computed(() => {
  if (mobile.value) {
    if (model.value && !isFocused.value) {
      return 'mdi-close'
    }
  }

  if (isHovered.value || isFocused.value) {
    return model.value ? 'mdi-close' : 'mdi-clipboard-arrow-down-outline'
  }

  return null
})

function prependInnerOnClick() {
  if (model.value) {
    window.open(model.value, '_blank')
  }
}

function appendInnerOnClick() {
  if (model.value) {
    clearField()
    return
  }

  pasteFromClipboard()
}

function clearField() {
  model.value = null
}

function pasteFromClipboard() {
  navigator.clipboard.readText().then(async (text) => {
    model.value = text
    await nextTick()
    geolocationField.value?.blur()
  })
}

async function pasteHandler(event) {
  model.value = event.clipboardData.getData("text/plain")
  await nextTick()
  geolocationField.value?.blur()
}

function inputFormat() {
  isFocused.value = false
  var input = model.value ?? ''
  if (!input) {
    model.value = null
    return
  }

  input.trim()

  if (isGeoCoordinates(input)) {
    const { latitude, longitude } = parseGeoCoordinates(input)
    model.value = `https://google.com/maps?q=${latitude},${longitude}`
  } else if (isURL(model.value)) {
    model.value = formatURL(input)
  } else {
    model.value = `https://google.com/search?q=${encodeURIComponent(input)}`
  }
}

function isGeoCoordinates(input) {
  const decimalDegreesRegex =
    /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?),\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/

  return decimalDegreesRegex.test(input)
}

function parseGeoCoordinates(input) {
  const [latitude, longitude] = input.split(',').map((coord) => parseFloat(coord.trim()))
  return { latitude, longitude }
}

function isURL(input) {
  try {
    const url = new URL(input)
    return true
  } catch (error) {
    return false
  }
}

function formatURL(input) {
  let url
  try {
    url = new URL(input)
  } catch {
    url = new URL('https://' + input)
  }

  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.replace('www.', '')
  }

  url.hostname = url.hostname.toLowerCase()
  return url.href
}
</script>

<template>
  <v-text-field
    v-model="model"
    ref="geolocation-field"
    inputmode="text"
    :label="props.label"
    :maxlength="props.maxlength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="prependInnerIcon"
    :append-inner-icon="appendInnerIcon"
    @focus="isFocused = true"
    @blur="inputFormat"
    @paste="pasteHandler"
    @click:prepend-inner="prependInnerOnClick"
    @click:append-inner="appendInnerOnClick"
  >
  </v-text-field>
</template>

<style lang="scss" scoped></style>
