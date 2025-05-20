<script setup>
import { ref, computed, nextTick, inject } from 'vue'
import {
    removeExtraSpaces,
    normalizeQuotes,
    normalizeApostrophes,
    useShortDashesOnly,
} from '@/utils/cleanText'
import {
    resolveMSLetterAmbiguity,
    resolveVULetterAmbiguity,
    formatBuildingLetters,
    normalizeBuildingLetter,
    removePrepositions,
    abbreviateAddress,
    normalizeAddressTypes,
    normalizeSTAddressTypes,
    normalizeHyphenatedPlaceNames,
    normalizeUnclearPlaceNames,
    normalizeDistrictNames,
    normalizeRegionNames,
    normalizeCityNames,
    normalizeCountryName,
    normalizePostalCode,
    convertMultiLetterUpperCaseToLower,
    capitalizeLongWords,
    normalizeKyivDistrictNames,
    capitalizePartAfterDash,
    normalizeWordWithOneLetterBeforeDot,
    addExtraComas
} from '@/utils/address'
import { useDisplay } from 'vuetify'

const props = defineProps({
  label: {
    type: String,
    default: 'Адреса'
  },
  maxLength:{
    type: String,
    default: '200px'
  },
  maxWidth:{
    type: String,
    default: '60ch'
  }
})

const model = defineModel()
const { mobile } = useDisplay()
const notify = inject('notify')

const companyNameField = ref(null)
const isFocused = ref(false)

const autoFormat = ref(true)

function toggleAutoFormat() {
  autoFormat.value = !autoFormat.value
}

const menu = ref(false)
const x = ref(0)
const y = ref(0)
function openAbsoluteMenu(event) {
  if(!model.value) {
    toggleAutoFormat()
    return
  }
  x.value = event.clientX
  y.value = event.clientY
  menu.value = true
}

function appendInnerHandler() {
  if (model.value) {
    clear()
    return
  }

  pasteFromClipboard()
}

const isActive = ref(false)
function setActive(state) {
  isActive.value = state
  isFocused.value = state

  if (!state && autoFormat.value && model.value) {
    model.value = inputFormat(model.value)
    return
  }
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    model.value = text
    await nextTick()
    companyNameField.value?.$el?.blur()
  } catch (error) {
    console.error('Помилка доступу до буфера обміну:', error)
  }
}

function workWithExceptions(address) {
  return address
    .replaceAll('Біла церк.', 'Біла Церква')
}


function clear() {
  model.value = null
}

function inputFormat(text) {
    let result = removeExtraSpaces(text)
    result = normalizeQuotes(result)
    result = normalizeApostrophes(result)
    result = useShortDashesOnly(result)
    result = result.replaceAll(' - ', '-')
    result = abbreviateAddress(result)
    result = resolveMSLetterAmbiguity(result)
    result = normalizeKyivDistrictNames(result)
    result = resolveVULetterAmbiguity(result)
    result = formatBuildingLetters(result)
    result = normalizeBuildingLetter(result)
    result = removePrepositions(result)
    result = workWithExceptions(result)
    result = normalizeAddressTypes(result)
    result = normalizeSTAddressTypes(result)
    result = addExtraComas(result)
    result = normalizeHyphenatedPlaceNames(result)
    result = normalizeUnclearPlaceNames(result)
    result = normalizeDistrictNames(result)
    result = normalizeRegionNames(result)
    result = normalizeCityNames(result)
    result = normalizeCountryName(result)
    result = normalizePostalCode(result)
    result = convertMultiLetterUpperCaseToLower(result)
    result = capitalizeLongWords(result)
    result = normalizeWordWithOneLetterBeforeDot(result)
    result = capitalizePartAfterDash(result)
    result = removeExtraSpaces(result)
    return result.replace(/[\s]{1,}/g, ' ').replaceAll(' ,', ',').replace(/[,]{1,}/g, ',')
}

const shouldShowIcon = computed(() => {
  return (mobile.value  || isFocused.value)
})

function copyToClipboard() {
  navigator.clipboard
    .writeText(model.value)
    .then(() => {
      notify({
        text: 'Назва компанії скопійована до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати назву компанії',
        color: 'warning',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
}

function googleName() {
  const url = `https://www.google.com/search?q=${model.value}`
  window.open(url, '_blank')
}

function share() {
  if (navigator.share) {
    navigator.share({
      title: model.value
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}
</script>

<template>
  <v-text-field
    v-model="model"
    :label="label"
    ref="companyNameField"
    :max-width="maxWidth"
    :maxlength="maxLength"
    type="text"
    inputmode="text"
    autocapitalize="words"
    class="field-hover-handle"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    @click:appendInner="appendInnerHandler"
    @focus="setActive(true)"
    @blur="setActive(false)"
  >
    <template #prepend-inner>
      <v-icon @click="openAbsoluteMenu">
        {{
          autoFormat ? 'mdi-mailbox-outline' : 'mdi-hand-back-left-outline'
        }}
      </v-icon>
      <v-menu v-model="menu" :target="[x, y]">
        <v-card width="220">
          <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="autoFormat = !autoFormat">
                <template #prepend>
                  <v-icon>{{autoFormat ? 'mdi-hand-back-left-outline' : 'mdi-mailbox-outline'}}</v-icon>
                </template>
                {{autoFormat ? 'НЕ ФОРМАТУВАТИ' : 'ФОРМАТУВАТИ'}}
            </v-list-item>
            <v-list-item @click="googleName">
              <template v-slot:prepend>
                <v-icon class="opacity-100" size="32">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    x="0px"
                    y="0px"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                  >
                    <path
                      fill="#FFC107"
                      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
                    ></path>
                    <path
                      fill="#FF3D00"
                      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
                    ></path>
                    <path
                      fill="#4CAF50"
                      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
                    ></path>
                    <path
                      fill="#1976D2"
                      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
                    ></path>
                  </svg>
                </v-icon>
              </template>
              <v-list-item-title> ШУКАТИ У GOOGLE </v-list-item-title>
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
