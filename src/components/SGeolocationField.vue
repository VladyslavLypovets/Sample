<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useElementHover } from '@vueuse/core'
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

const geolocationField = useTemplateRef('geolocation-field')
const isHovered = useElementHover(geolocationField)

const { mobile } = useDisplay()
const isFocused = ref(false)

// Логіка для іконки перед текстовим полем
const prependInnerIcon = computed(() => {
  return model.value ? 'mdi-open-in-new' : 'mdi-map-marker-outline'
})

// Логіка для іконки після текстового поля
const appendInnerIcon = computed(() => {
  if (mobile.value) {
    if (model.value && !isFocused.value) {
      return 'mdi-close'
    }
  }

  if (isHovered.value || isFocused.value || mobile.value) {
    return model.value ? 'mdi-close' : 'mdi-clipboard-arrow-down-outline'
  }

  return null
})

// Відкриття посилання у новій вкладці
function prependInnerOnClick() {
  if (model.value) {
    window.open(model.value, '_blank')
  }
}

// Дії для іконки після текстового поля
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

// Функція для вставки тексту з буфера обміну
function pasteFromClipboard() {
  navigator.clipboard.readText().then(async (text) => {
    model.value = text
    await nextTick()
    geolocationField.value?.blur() // Зняття фокусу після вставки
  })
}

// Обробка вставки тексту через подію paste
async function pasteHandler(event) {
  model.value = event.clipboardData.getData('text/plain')
  await nextTick()
  geolocationField.value?.blur()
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
      const {latitude, longitude} = tryToFormatCoordinates(input);
      model.value = cleanGeoUrl(`https://google.com/maps?q=${latitude},${longitude}`)
    } catch(e) {
      // Обробка інших варіантів (адреса чи текст)
      model.value = `https://google.com/search?q=${encodeURIComponent(cleanString(input))}`
    }
  }
}

// Спроба відформатувати координати
function tryToFormatCoordinates(str) {
  const utmRegex = /^\d{1,2}[C-Xc-x]\s+\d+\s+\d+$/; // UTM формат
  const clearStr = str
    .replace('пн.', 'N')   // замінюємо 'пн.' на 'N'
    .replace('пд.', 'S')   // замінюємо 'пд.' на 'S'
    .replace('зх.', 'W')   // замінюємо 'зх.' на 'W'
    .replace('сх.', 'E')   // замінюємо 'сх.' на 'E'
    .replace('д.', '')     // видаляємо 'д.'
    .replace('ш.', '')     // видаляємо 'ш.'
    .trim()   // прибираємо зайві пробіли
    .replaceAll('. ', ' ');  // видаляємо можливу точку після цифри
  
    if (utmRegex.test(clearStr)) {
      const { latitude, longitude } = UTMCordinateToFormat(clearStr);
      return {latitude, longitude};
    } else {
      const coordinate = getCordinates(clearStr);
      const {decimalLatitude: latitude, decimalLongitude: longitude } = convert(coordinate);
      return {latitude, longitude};
    }
}

// Отримання координат зі строки
function getCordinates(str) {
  const coordinateMatch = str.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/);

  return coordinateMatch ? coordinateMatch[0].replace(/\s+/g, '') : str;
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
  );

  return { latitude, longitude };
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
    ref="geolocation-field"
    inputmode="text"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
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