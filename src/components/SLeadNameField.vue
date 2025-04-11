<script setup>
import { ref, computed, inject } from 'vue'
import { useDisplay } from 'vuetify'
import { removeExtraSpaces } from '@/utils/cleanText'

const props = defineProps({
  label: {
    type: String,
    default: 'МОЖЛИВЕ ІМ’Я'
  },
  maxLength: {
    type: Number,
    default: 60
  },
  additionalRules: {
    type: Array,
    default: []
  },
  hint: {
    type: String,
    default: "підпишіть: прізвище, ім'я, по батькові, компанія"
  },
  maxWidth: {
    type: String,
    default: "58ch"
  },
  autoFormat: {
    type: Boolean,
    default: true
  },
  skipWords: {
    type: Array,
    default: [
      "клн", "прб", "пср", "рз", "бух", "УВАГА", "тхн", "тхн.",
      "зав", "сип", "збв", "фем", "стн",    "мтл", "пил", "фібра",
      "оплбк", "пстч", "вод", "вод2", "вод3", "грж", "грж2",
      "водстж", "водчж", "слон", "слон.", "слон..", "стж", "зпч", "рмн", "пслг", "прд"
    ]
  }
})
const model = defineModel()
const { mobile } = useDisplay()
const isFocused = ref(false)
const notify = inject('notify')
const formatEnabled = ref(props.autoFormat)

const menu = ref(false)
const x = ref(0)
const y = ref(0)
function openAbsoluteMenu(event) {
  if(!model.value) {
    formatEnabled.value = !formatEnabled.value
    return
  }
  x.value = event.clientX
  y.value = event.clientY
  menu.value = true
}

const rules = [
  (v) =>
    v?.length > 0 && (v?.length < 2 || v?.length > props.maxLength)
      ? `Введіть від 2 до ${props.maxLength} симв.`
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

function capitalize(word) {
  if (!word) return '';
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function checkCase(word) {
  if (!word) return 'empty';
  if (word === word.toUpperCase() && word !== word.toLowerCase()) {
    return 'upper';
  }
  if (word === word.toLowerCase() && word !== word.toUpperCase()) {
    return 'lower';
  }
  return 'mixed';
}

function shouldFormat(words) {
  let lookingWordCount = 0;
  words.forEach(word => {
    if (
      !word.skip && (
        checkCase(word.text) === 'upper'
        || checkCase(word.text) === 'lower'
      )
    ) {
      lookingWordCount += 1
    }
  })
  return lookingWordCount >= 2
}

function formatLeadName(text) {
  let words = text.split(' ').map(word => {
    const skipWord = props.skipWords.find(skipWord => skipWord.toLowerCase() ===  word.toLowerCase())
    return {
      skip: !!skipWord,
      text: skipWord ? skipWord : word
    }
  })

  if (shouldFormat(words)) {
    words = words.map(word => {
      if (word.skip) {
        return word.text
      }
      if (checkCase(word.text) === 'upper' || checkCase(word.text) === 'lower') {
        return capitalize(word.text)
      }
      return word.text
    })
  } else {
    words = words.map(word => word.text)
  }

  return words.join(' ')
}

function blurHandle(text) {
  let clearText = text.trim();
  if(formatEnabled.value) {
    clearText = removeExtraSpaces(formatLeadName(clearText))
  }

  model.value = clearText
  isFocused.value = false
}

const shouldShowIcon = computed(() => {
  return mobile.value || isFocused.value
})

function clear() {
  model.value = ''
}

function copyToClipboard() {
  navigator.clipboard
    .writeText(model.value)
    .then(() => {
      notify({
        text: 'ім’я скопійовано до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати ім’я',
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
    :label="props.label"
    type="text"
    maxlength="60"
    class="field-hover-handle"
    autocapitalize="off"
    autocorrect="off"
    autocomplete="false"
    spellcheck="false"
    :max-width="props.maxWidth"
    :hint="props.hint"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    @blur="blurHandle(model)"
    @focus="focusHandle()"
    @paste.prevent.stop="pasteFromClipboard"
  >
    <template #prepend-inner>
      <v-icon @click="openAbsoluteMenu">
        {{
          formatEnabled ? 'mdi-account-tag' : 'mdi-hand-back-left-outline'
        }}
      </v-icon>
      <v-menu v-model="menu" :target="[x, y]">
        <v-card width="310">
          <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="formatEnabled = !formatEnabled">
                <template #prepend>
                  <v-icon>{{formatEnabled ? 'mdi-hand-back-left-outline' : 'mdi-account-tag'}}</v-icon>
                </template>
                {{formatEnabled ? 'РУЧНЕ ФОРМАТУВАННЯ' : 'АВТОМАТИЧНЕ ФОРМАТУВАННЯ'}}
            </v-list-item>
            <v-list-item @click="copyToClipboard()">
                <template #prepend>
                  <v-icon >mdi-content-copy</v-icon>
                </template>
                СКОПІЮВАТИ ІМ’Я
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
