<script setup>
import { ref, computed, inject } from 'vue'
import { useDisplay } from 'vuetify'

const props = defineProps({
  additionalRules: {
    type: Array,
    default: []
  }
})
const model = defineModel()
const { mobile } = useDisplay()
const isFocused = ref(false)
const notify = inject('notify')

const validRegex = /^(?!.*\.\.)([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/

const rules = [
  (v) => (!v?.match(validRegex) && v?.length > 0 ? 'Некоректна електронна адреса' : true),
  (v) =>
    v?.length < 6 && v?.length > 0
      ? 'Електронна пошта повинна містити щонайменше 6 символів'
      : true,
  (v) =>
    v?.length > 256 && v?.length > 0
      ? 'Електронна пошта повинна містити не більше 256 символів'
      : true,
    ...props.additionalRules
]

function focusHandle() {
  isFocused.value = true
}

async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText()
  blurHandle(text)
}

function blurHandle(text) {
  // видалення всього окрім латиниці, цифр і спецсимволів
  const cleanUpRegex = /[^\w\s!@#$%^&*()_+{}\[\]:;"'<>,.?\/\\|`~\-]/g
  const clearText = text
    .slice(0, 256)
    .replace(/\s+/g, '')
    .replace(cleanUpRegex, '')
    .trim()
    .toLowerCase()

  model.value = clearText
  isFocused.value = false
}

const shouldShowIcon = computed(() => {
  return mobile.value || isFocused.value
})

function clear() {
  model.value = ''
}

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

function searchInGoogle() {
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

function copyToClipboard() {
  navigator.clipboard
    .writeText(model.value)
    .then(() => {
      notify({
        text: 'Електронна пошта скопійована до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати Електронну пошту',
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
    label="Електронна пошта"
    type="email"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    class="field-hover-handle"
    autocomplete="false"
    max-width="56ch"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    @blur="blurHandle(model)"
    @focus="focusHandle()"
  >
    <template #prepend-inner>
      <v-icon @click="openAbsoluteMenu">
        mdi-web
      </v-icon>
      <v-menu v-model="menu" :target="[x, y]">
        <v-card width="220">
          <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="searchInGoogle()">
                <template #prepend>
                  <v-icon>mdi-email-outline</v-icon>
                </template>
                ШУКАТИ У GOOGLE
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
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : ''}`"
        icon="mdi-close"
      />
      <v-icon
        v-else
        @click.stop="pasteFromClipboard"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : ''}`"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
