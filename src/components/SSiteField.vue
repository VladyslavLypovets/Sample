<script>
export const specialUrlRegex =
  /^([\w-]+\.)+[\w-]+(:\d+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(\?[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(#[\w\-]*)?$/

</script>

<script setup>
import { ref, computed, inject } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { genUniqueFieldName } from '@/utils/genUniqueFieldName'

const model = defineModel()

const caseSensitiveDomains = [
  'goo.gl',
  'google.com',
  'arcg.is',
  'arcgis.com',
  'mapbox.com',
  'osm.org',
  'openstreetmap.org',
  'leaflet.com',
  'bing.com/maps',
  'here.com',
  'bit.ly', 
  't.co',  
  'tinyurl.com', 
  'geoportal.com',
  'qgis.org',
  'carto.com',
  'amzn.to',      
  'fb.me',           
  'lnkd.in',         
  'youtu.be',     
  't2m.io',          
  'vm.tiktok.com',
  'ig.me', 
  'snip.ly',
  't.me',
];

const props = defineProps({
  label: {
    type: String,
    default: 'Вебсайт'
  },
  maxlength: {
    type: Number,
    default: 255
  },
  maxWidth: {
    type: [String, Number]
  },
  rules: {
    type: Array,
    default: () => [
      (v) =>
        (v?.length >= 2 && v?.length <= 255) ||
        !v?.length ||
        'Довжина URL повинна бути від 2 до 255 символів',
      (v) => specialUrlRegex.test(v) || !v?.length || 'Неправильний формат URL'
    ]
  },
  validateOn: {
    type: String,
    default: 'blur'
  }
})

const { mobile } = useDisplay()
const maxWidth = computed(() => props.maxWidth || (mobile.value ? '100%' : '56ch'))
const isFocused = ref(false)
const notify = inject('notify')

function isIncludeCaseSensitiveDomains(text) {
  return !!caseSensitiveDomains.find(domain => text.toLowerCase().includes(domain))
}

function inputFormat() {
  isFocused.value = false
  let value = model.value
  if (!value) return

  if (!isIncludeCaseSensitiveDomains(value)) {
    value = value.toLowerCase()
  }

  value = value
    .replace('www.', '') // Видаляємо префікс 'www.'
    .replaceAll('https://', '') // Видаляємо протокол 'https://'
    .replaceAll('http://', '') // Видаляємо протокол 'http://'
    .replace(/[а-яА-ЯёЁїЇєЄіІґҐ]/g, '') // Видаляємо кирилічні літери
    .replace(/\s+/g, ' ') // Замінюємо послідовні пробіли одним пробілом
    .trim() // Видаляємо зайві пробіли та переноси
    .replace(/(\r\n|\n|\r)/gm, '') // Видаляємо символи нового рядка (\r, \n)

    if (value.endsWith("/")) {
      value = value.slice(0, -1);
    }

    model.value = value
}

function clearField() {
  model.value = null
}

function handleFocus() {
  isFocused.value = true
}

function prependInnerOnClick() {
  if (model.value && specialUrlRegex.test(model.value)) {
    try {
      window.open(`https://${model.value}`, '_blank')
    } catch {}
  }
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    model.value = text
  } catch (error) {
    console.error('Помилка доступу до буфера обміну:', error)
  }
}

const shouldShowIcon = computed(() => {
  return (mobile.value  || isFocused.value)
})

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

function share() {
  if (navigator.share) {
    navigator.share({
      url: `https://${model.value}`
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}

function copyToClipboard() {
  navigator.clipboard
    .writeText(`https://${model.value}`)
    .then(() => {
      notify({
        text: 'Посилання скопійовано до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати URL',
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
    type="url"
    inputmode="url"
    autocapitalize="off"
    spellcheck="false"
    class="field-hover-handle"
    autocorrect="off"
    autocomplete="false"
    :label="props.label"
    :maxlength="props.maxlength"
    :max-width="convertToUnit(maxWidth)"
    :rules="props.rules"
    :validate-on="props.validateOn"
    :name="genUniqueFieldName('site-field')"
    @focus="handleFocus"
    @blur="inputFormat"
  >
    <template #prepend-inner>
      <v-icon @click="openAbsoluteMenu">
        mdi-web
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
      <v-icon v-if="model" :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`" @click.stop="clearField" icon="mdi-close" />
      <v-icon
        v-else
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`"
        @click.stop="pasteFromClipboard"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
