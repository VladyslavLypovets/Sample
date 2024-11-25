<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useElementHover } from '@vueuse/core'
import { toLatLon } from '@/utils/utm.js'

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
  model.value = event.clipboardData.getData('text/plain')
  await nextTick()
  geolocationField.value?.blur()
}

function cleanString(input) {
  return input.replace(/\s+/g, ' ').trim()
}

function cleanGeoUrl(url) {
  return url.replace(/,%20/g, '').replace(/, /g, ',')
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
    console.log('cleanGeoUrl ', cleanGeoUrl(`https://google.com/maps?q=${latitude},${longitude}`))
    model.value = cleanGeoUrl(`https://google.com/maps?q=${latitude},${longitude}`)
  } else if (isURL(model.value)) {
    model.value = formatURL(input)
  } else {
    model.value = `https://google.com/search?q=${encodeURIComponent(cleanString(input))}`
  }
}

// function isGeoCoordinates(input) {
//   const decimalDegreesRegex =
//     /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?),\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)$/

//   return decimalDegreesRegex.test(input)
// }

// function isGeoCoordinates(input) {
//   // Перевірка десяткових градусів з опціональним символом °
//   const decimalDegreesRegex =
//     /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/

//   // Перевірка формату з напрямками (N, S, E, W) з опціональним символом °
//   const directionalRegex =
//     /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i

//   // Перевірка формату градуси-хвилини-секунди (DMS)
//   const dmsRegex =
//     /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.? [шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.? [д]\.?|[NSWE])$/i

//   const normalizedInput = input
//     .replace(/'/g, '′') // Заміна апострофа на хвилину
//     .replace(/"/g, '″') // Заміна подвійної лапки на секунду
//     .replace(/[\s]+/g, ' ') // Прибираємо зайві пробіли
//     .trim() // Прибираємо пробіли на початку і в кінці
//   return (
//     decimalDegreesRegex.test(input.trim()) ||
//     directionalRegex.test(input.trim()) ||
//     dmsRegex.test(normalizedInput)
//   )
// }

// function isGeoCoordinates(input) {
//   const decimalDegreesRegex =
//     /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/;

//   const directionalRegex =
//     /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i;

//   const dmsRegex =
//     /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.? [шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.? [д]\.?|[NSWE])$/i;

//   // Виділяємо координати з тексту чи URL
//   const coordinateMatch = input.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/);
//   if (!coordinateMatch) {
//     return false;
//   }

//   // Нормалізуємо знайдені координати
//   const normalizedCoordinates = coordinateMatch[0].replace(/\s+/g, '');

//   // Перевіряємо координати за допомогою регулярних виразів
//   return (
//     decimalDegreesRegex.test(normalizedCoordinates) ||
//     directionalRegex.test(normalizedCoordinates) ||
//     dmsRegex.test(normalizedCoordinates)
//   );
// }

function isGeoCoordinates(input) {
  const decimalDegreesRegex =
    /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/

  const directionalRegex =
    /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i

  // const dmsRegex =
  //   /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.? [шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.? [д]\.?|[NSWE])$/i
  const dmsRegex =
    /^(\d{1,2})°\s*(\d{1,2})[′']\s*(\d{1,2}(\.\d+)?)?[″"]?\s*([NSПнСШпнш])[\s,]*([\d°\s]*\d{1,2})°\s*(\d{1,2})[′']\s*(\d{1,2}(\.\d+)?)?[″"]?\s*([EWСХЗДСхЗД])$/i

  const utmRegex = /^\d{1,2}[C-Xc-x]\s+\d+\s+\d+$/ // Формат UTM: зона (2 цифри + літера) і два числа

  // Виділяємо координати з тексту чи URL
  const coordinateMatch = input.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/)

  // Перевіряємо, чи це UTM формат
  if (utmRegex.test(input.trim())) {
    return true
  }

  if (!coordinateMatch) {
    return false
  }

  // Нормалізуємо знайдені координати
  const normalizedCoordinates = coordinateMatch[0].replace(/\s+/g, '')

  // Перевіряємо координати за допомогою регулярних виразів
  return (
    decimalDegreesRegex.test(normalizedCoordinates) ||
    directionalRegex.test(normalizedCoordinates) ||
    dmsRegex.test(normalizedCoordinates)
  )
}

// function parseGeoCoordinates(input) {
//   const [latitude, longitude] = input.split(',').map((coord) => parseFloat(coord.trim()))
//   return { latitude, longitude }
// }
// function parseGeoCoordinates(input) {
//   const decimalDegreesRegex =
//     /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/
//   const directionalRegex =
//     /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i
//   const dmsRegex =
//     /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.? [шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.? [д]\.?|[NSWE])$/i

//   const trimmedInput = input.trim()

//   if (decimalDegreesRegex.test(trimmedInput)) {
//     // Обробка десяткових градусів
//     const cleanedInput = trimmedInput.replace(/°/g, '') // Прибираємо символ °
//     const [latitude, longitude] = cleanedInput.split(',').map((coord) => parseFloat(coord.trim()))
//     return { latitude, longitude }
//   } else if (directionalRegex.test(trimmedInput)) {
//     // Обробка формату з напрямками (N, S, E, W)
//     const match = trimmedInput.match(directionalRegex)
//     const latitude = parseFloat(match[1])
//     const latDirection = match[4].toUpperCase()
//     const longitude = parseFloat(match[5])
//     const lonDirection = match[8].toUpperCase()

//     // Конвертуємо у десяткові градуси
//     const convertedLatitude = latDirection === 'S' ? -latitude : latitude
//     const convertedLongitude = lonDirection === 'W' ? -longitude : longitude

//     return { latitude: convertedLatitude, longitude: convertedLongitude }
//   } else if (dmsRegex.test(trimmedInput)) {
//     // Обробка формату градуси-хвилини-секунди (DMS)
//     const match = trimmedInput.match(dmsRegex)

//     // Широта
//     const latDegrees = parseFloat(match[1])
//     const latMinutes = parseFloat(match[2])
//     const latSeconds = parseFloat(match[3])
//     const latDirection = match[5].toLowerCase()
//     const latitude =
//       (latDegrees + latMinutes / 60 + latSeconds / 3600) *
//       (latDirection.includes('с') || latDirection === 's' ? -1 : 1)

//     // Довгота
//     const lonDegrees = parseFloat(match[6])
//     const lonMinutes = parseFloat(match[7])
//     const lonSeconds = parseFloat(match[8])
//     const lonDirection = match[10].toLowerCase()
//     const longitude =
//       (lonDegrees + lonMinutes / 60 + lonSeconds / 3600) *
//       (lonDirection.includes('з') || lonDirection === 'w' ? -1 : 1)

//     return { latitude, longitude }
//   } else {
//     throw new Error('Некоректний формат координат')
//   }
// }

// function parseGeoCoordinates(input) {
//   const decimalDegreesRegex =
//     /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/
//   const directionalRegex =
//     /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i
//   const dmsRegex =
//     /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.?[шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.?[д]\.?|[NSWE])$/i

//   // Нормалізуємо введення: прибираємо %20, зайві пробіли та обробляємо URL
//   const normalizedInput = input
//     .replace(/%20/g, '') // Видаляємо %20
//     .replace(/\s+/g, ' ') // Зайві пробіли
//     .trim()

//   // Виділяємо координати, якщо це URL
//   const coordinateMatch = normalizedInput.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/)
//   const trimmedInput = coordinateMatch ? coordinateMatch[0].replace(/\s+/g, '') : normalizedInput

//   if (decimalDegreesRegex.test(trimmedInput)) {
//     // Обробка десяткових градусів
//     const cleanedInput = trimmedInput.replace(/°/g, '') // Прибираємо символ °
//     const [latitude, longitude] = cleanedInput.split(',').map((coord) => parseFloat(coord.trim()))
//     return { latitude, longitude }
//   } else if (directionalRegex.test(trimmedInput)) {
//     // Обробка формату з напрямками (N, S, E, W)
//     const match = trimmedInput.match(directionalRegex)
//     const latitude = parseFloat(match[1])
//     const latDirection = match[4].toUpperCase()
//     const longitude = parseFloat(match[5])
//     const lonDirection = match[8].toUpperCase()

//     // Конвертуємо у десяткові градуси
//     const convertedLatitude = latDirection === 'S' ? -latitude : latitude
//     const convertedLongitude = lonDirection === 'W' ? -longitude : longitude

//     return { latitude: convertedLatitude, longitude: convertedLongitude }
//   } else if (dmsRegex.test(trimmedInput)) {
//     // Обробка формату градуси-хвилини-секунди (DMS)
//     const match = trimmedInput.match(dmsRegex)

//     // Широта
//     const latDegrees = parseFloat(match[1])
//     const latMinutes = parseFloat(match[2])
//     const latSeconds = parseFloat(match[3])
//     const latDirection = match[5].toLowerCase()
//     const latitude =
//       (latDegrees + latMinutes / 60 + latSeconds / 3600) *
//       (latDirection.includes('с') || latDirection === 's' ? -1 : 1)

//     // Довгота
//     const lonDegrees = parseFloat(match[6])
//     const lonMinutes = parseFloat(match[7])
//     const lonSeconds = parseFloat(match[8])
//     const lonDirection = match[10].toLowerCase()
//     const longitude =
//       (lonDegrees + lonMinutes / 60 + lonSeconds / 3600) *
//       (lonDirection.includes('з') || lonDirection === 'w' ? -1 : 1)

//     return { latitude, longitude }
//   } else {
//     throw new Error('Некоректний формат координат')
//   }
// }

function parseGeoCoordinates(input) {
  const decimalDegreesRegex =
    /^[-+]?([1-8]?\d(\.\d+)?|90(\.0+)?)[°\s]*,\s*[-+]?(180(\.0+)?|((1[0-7]\d)|([1-9]?\d))(\.\d+)?)[°\s]*$/
  const directionalRegex =
    /^([0-8]?\d(\.\d+)?|90(\.0+)?)[\s°]*([NS]),?\s*([0-1]?[0-7]?\d(\.\d+)?|180(\.0+)?)[\s°]*([EW])$/i
  const dmsRegex =
    /^(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([пнс]\.?[шд]\.?|[NSWE]),?\s*(\d{1,2})°\s*(\d{1,2})′\s*(\d{1,2}(\.\d+)?)″\s*([схз]\.?[д]\.?|[NSWE])$/i
  const utmRegex = /^\d{1,2}[C-Xc-x]\s+\d+\s+\d+$/ // Формат UTM: зона (2 цифри + літера) і два числа

  // Нормалізуємо введення: прибираємо %20, зайві пробіли та обробляємо URL
  const normalizedInput = input
    .replace(/%20/g, '') // Видаляємо %20
    .replace(/\s+/g, ' ') // Зайві пробіли
    .trim()

  // Виділяємо координати, якщо це URL
  const coordinateMatch = normalizedInput.match(/[-+]?[0-9]*\.?[0-9]+,\s*[-+]?[0-9]*\.?[0-9]+/)
  const trimmedInput = coordinateMatch ? coordinateMatch[0].replace(/\s+/g, '') : normalizedInput

  if (decimalDegreesRegex.test(trimmedInput)) {
    // Обробка десяткових градусів
    const cleanedInput = trimmedInput.replace(/°/g, '') // Прибираємо символ °
    const [latitude, longitude] = cleanedInput.split(',').map((coord) => parseFloat(coord.trim()))
    return { latitude, longitude }
  } else if (directionalRegex.test(trimmedInput)) {
    // Обробка формату з напрямками (N, S, E, W)
    const match = trimmedInput.match(directionalRegex)
    const latitude = parseFloat(match[1])
    const latDirection = match[4].toUpperCase()
    const longitude = parseFloat(match[5])
    const lonDirection = match[8].toUpperCase()

    // Конвертуємо у десяткові градуси
    const convertedLatitude = latDirection === 'S' ? -latitude : latitude
    const convertedLongitude = lonDirection === 'W' ? -longitude : longitude

    return { latitude: convertedLatitude, longitude: convertedLongitude }
  } else if (dmsRegex.test(trimmedInput)) {
    // Обробка формату градуси-хвилини-секунди (DMS)
    const match = trimmedInput.match(dmsRegex)

    // Широта
    const latDegrees = parseFloat(match[1])
    const latMinutes = parseFloat(match[2])
    const latSeconds = parseFloat(match[3])
    const latDirection = match[5].toLowerCase()
    const latitude =
      (latDegrees + latMinutes / 60 + latSeconds / 3600) *
      (latDirection.includes('с') || latDirection === 's' ? -1 : 1)

    // Довгота
    const lonDegrees = parseFloat(match[6])
    const lonMinutes = parseFloat(match[7])
    const lonSeconds = parseFloat(match[8])
    const lonDirection = match[10].toLowerCase()
    const longitude =
      (lonDegrees + lonMinutes / 60 + lonSeconds / 3600) *
      (lonDirection.includes('з') || lonDirection === 'w' ? -1 : 1)

    return { latitude, longitude }
  } else if (utmRegex.test(trimmedInput)) {
    // Обробка UTM координат
    const [zone, easting, northing] = normalizedInput.split(/\s+/)
    const zoneNumber = parseInt(zone.slice(0, -1), 10)
    const zoneLetter = zone.slice(-1).toUpperCase()

    // Використовуємо пакет utm для конвертації
    const { latitude, longitude } = toLatLon(
      parseFloat(easting),
      parseFloat(northing),
      zoneNumber,
      zoneLetter
    )

    return { latitude, longitude }
  } else {
    throw new Error('Некоректний формат координат')
  }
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
