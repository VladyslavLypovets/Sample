<script setup>
import { ref, computed, nextTick, inject } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { toLatLon } from '@/utils/utm.js'
import { convert } from 'geo-coordinates-parser'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'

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
  }
})

const geolocationField = ref(null)


const { mobile } = useDisplay()
const maxWidth = computed(() => props.maxWidth || (mobile.value ? '100%' : '52ch'))
const isFocused = ref(false)
const notify = inject('notify')

const menu = ref(false)
const x = ref(0)
const y = ref(0)
function openAbsoluteMenu(event) {
  if(!model.value) {
    return
  }
  x.value = event.clientX
  y.value = event.clientY
  menu.value = true
}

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

const shouldShowIcon = computed(() => {
  return (mobile.value  || isFocused.value)
})

function share() {
  if (navigator.share) {
    navigator.share({
      url: model.value
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}

function copyToClipboard() {
  navigator.clipboard
    .writeText(model.value)
    .then(() => {
      notify({
        text: 'локація скопійована до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати локацію',
        color: 'warning',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
}
</script>

<template>
  <v-text-field
    v-model="model"
    ref="geolocationField"
    inputmode="text"
    autocapitalize="off"
    class="field-hover-handle"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    :label="props.label"
    :maxlength="props.maxlength"
    :max-width="convertToUnit(maxWidth)"
    :name="genUniqueFieldName('geolocation-field')"
    @focus="isFocused = true"
    @blur="inputFormat"
    @paste.prevent.stop="pasteFromClipboard"
    @click:prepend-inner="prependInnerOnClick"
  >
    <template #prepend-inner>
      <v-icon @click="openAbsoluteMenu">
        mdi-map-marker-outline
      </v-icon>
      <v-menu v-model="menu" :target="[x, y]">
        <v-card width="220">
          <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="prependInnerOnClick()">
                <template #prepend>
                  <v-icon>mdi-open-in-new</v-icon>
                </template>
                ВІДКРИТИ
            </v-list-item>
            <v-list-item @click="share">
              <template v-slot:prepend>
                <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
              </template>
              <v-list-item-title> ПОШИРИТИ </v-list-item-title>
            </v-list-item>
            <v-list-item @click="copyToClipboard()">
                <template #prepend>
                  <v-icon >mdi-content-copy</v-icon>
                </template>
                СКОПІЮВАТИ
            </v-list-item>
          </v-list>
        </v-card>
      </v-menu>
    </template>
    <template #append-inner>
      <v-icon
        v-if="model"
        @click.stop="clear"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`"
        icon="mdi-close"
      />
      <v-icon
        v-else
        @click.stop="pasteFromClipboard"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
