<script setup>
import { ref, computed, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { toLatLon } from '@/utils/utm.js'
import { convert } from 'geo-coordinates-parser'

const model = defineModel()
const props = defineProps({
  label: {
    type: String,
    default: 'Геолокація'
  },
  maxlength: {
    type: Number,
    default: 50
  },
  maxWidth: {
    type: [String, Number],
    default: '52ch'
  }
})

const geolocationField = ref(null)
const isHovered = ref(false)
function setHover(state) {
  isHovered.value = state
}

const shouldShowCloseIcon = computed(() => {
  return model.value && (mobile.value || isHovered.value || isFocused.value)
})

const shouldShowPasteIcon = computed(() => {
  return !model.value && (mobile.value || isHovered.value || isFocused.value)
})

const { mobile } = useDisplay()
const isFocused = ref(false)

// Логіка для іконки перед текстовим полем
const prependInnerIcon = computed(() => {
  return model.value ? 'mdi-open-in-new' : 'mdi-map-marker-outline'
})

// Відкриття посилання у новій вкладці
function prependInnerOnClick() {
  if (model.value) {
    window.open(model.value, '_blank')
  }
}

function clear() {
  model.value = null
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    model.value = text
    await nextTick()
    geolocationField.value?.$el?.blur()
  } catch (error) {
    console.error('Помилка доступу до буфера обміну:', error)
  }
}

// Оновлений обробник paste з обробкою помилок
async function pasteHandler(event) {
  try {
    model.value = event.clipboardData.getData('text/plain')
    await nextTick()
    geolocationField.value?.$el?.blur()
  } catch (error) {
    console.error('Помилка обробки вставки:', error)
  }
}

// Очищення зайвих пробілів у тексті
function cleanString(input) {
  return input.replace(/\s+/g, ' ').trim()
}

// Очищення URL від непотрібних символів
function cleanGeoUrl(url) {
  return url.replace(/,%20/g, '').replace(/, /g, ',')
}

// Форматування введення після втрати фокусу
function inputFormat() {
  isFocused.value = false
  const input = model.value ?? ''
  if (!input) {
    model.value = null
    return
  }

  if (isURL(model.value)) {
    model.value = formatURL(input) // Форматування, якщо це URL
  } else {
    try {
      const { latitude, longitude } = tryToFormatCoordinates(input)
      model.value = cleanGeoUrl(`https://google.com/maps?q=${latitude},${longitude}`)
    } catch (e) {
      // Обробка інших варіантів (адреса чи текст)
      model.value = `https://google.com/search?q=${encodeURIComponent(cleanString(input))}`
    }
  }
}

// Спроба відформатувати координати
function tryToFormatCoordinates(str) {
  const utmRegex = /^\d{1,2}[C-Xc-x]\s+\d+\s+\d+$/ // UTM формат
  const clearStr = str
    .replace('пн.', 'N') // замінюємо 'пн.' на 'N'
    .replace('пд.', 'S') // замінюємо 'пд.' на 'S'
    .replace('зх.', 'W') // замінюємо 'зх.' на 'W'
    .replace('сх.', 'E') // замінюємо 'сх.' на 'E'
    .replace('д.', '') // видаляємо 'д.'
    .replace('ш.', '') // видаляємо 'ш.'
    .trim() // прибираємо зайві пробіли
    .replaceAll('. ', ' ') // видаляємо можливу точку після цифри

  if (utmRegex.test(clearStr)) {
    const { latitude, longitude } = UTMCordinateToFormat(clearStr)
    return { latitude, longitude }
  } else {
    const coordinate = getCordinates(clearStr)
    const { decimalLatitude: latitude, decimalLongitude: longitude } = convert(coordinate)
    return { latitude, longitude }
  }
}

// Отримання координат зі строки
function getCordinates(str) {
  const coordinateMatch = str.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/)

  return coordinateMatch ? coordinateMatch[0].replace(/\s+/g, '') : str
}

// Конвертація UTM координат у широту і довготу
function UTMCordinateToFormat(normalizedInput) {
  const [zone, easting, northing] = normalizedInput.split(/\s+/)
  const zoneNumber = parseInt(zone.slice(0, -1), 10)
  const zoneLetter = zone.slice(-1).toUpperCase()

  const { latitude, longitude } = toLatLon(
    parseFloat(easting),
    parseFloat(northing),
    zoneNumber,
    zoneLetter
  )

  return { latitude, longitude }
}

// Перевірка, чи є строка URL
function isURL(input) {
  try {
    const url = new URL(input)
    return true
  } catch (error) {
    return false
  }
}

// Форматування URL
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
    ref="geolocationField"
    inputmode="text"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    :label="props.label"
    :maxlength="props.maxlength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="prependInnerIcon"
    @focus="isFocused = true"
    @blur="inputFormat"
    @paste="pasteHandler"
    @mouseenter="setHover(true)"
    @mouseleave="setHover(false)"
    @click:prepend-inner="prependInnerOnClick"
  >
    <template #append-inner>
      <v-icon
        v-if="shouldShowCloseIcon"
        @mouseenter="setHover(true)"
        @click.stop="clear"
        icon="mdi-close"
      />
      <v-icon
        v-else-if="shouldShowPasteIcon"
        @click.stop="pasteFromClipboard"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
