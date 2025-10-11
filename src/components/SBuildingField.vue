<script setup>
import { ref, computed } from 'vue'
import {buildingFieldData} from '@/utils/buildingFieldData'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'
import { hasEmoji } from '@/utils/emojis'
import { useDisplay } from 'vuetify'
import { removeLineBreaks, removeQuotes, removeBrackets, removePunctuation, normalizeApostrophes, replaceDashesInWords, replaceSimilarChars, removeExtraSpaces } from '@/utils/cleanText'


const model = defineModel()
const props = defineProps({
  width: {
    type: [String, Number]
  },
  minWidth: {
    type: [String, Number]
  },
  maxWidth: {
    type: [String, Number]
  },
  label: {
    type: String,
    default: "Споруда"
  }
})

const { mobile } = useDisplay()
const maxWidth = computed(() => props.maxWidth || (mobile.value ? '100%' : '60ch'))

const initialItems = buildingFieldData.map(item => item.name)
const items = ref(JSON.parse(JSON.stringify(initialItems)))
const menu = ref(false)
const formatEnabled = ref(true)

function switchFormat() {
    formatEnabled.value = !formatEnabled.value
}

function blurHandle() {
    const text = model.value
    if(formatEnabled && text) {
        if (hasEmoji(text)) {
            model.value = text.trim().replace(/\s+/g, ' ').toLowerCase()
        } else {
            model.value = formatText(text)
        }
    }
}

function formatText(text) {
    const transformations = [
        removeLineBreaks,
        removeQuotes,
        removeBrackets,
        removePunctuation,
        normalizeApostrophes,
        replaceDashesInWords,
        replaceSimilarChars,
        text => text.replace(/[#$%&*+/<=>@\\^_|~]/g, ' '),
        text => text.trim(),
        removeExtraSpaces,
        text => text.toLowerCase(),
        text => ` ${text} ` // додаємо пробіл на початку і в кінці для зручності
    ]
    const prepared = transformations.reduce((acc, fn) => fn(acc), text);
    const foundedCategories = [];
    let result = ""
    buildingFieldData.forEach(item => {
        if (foundedCategories.includes(item.category) || foundedCategories.length === 3) {
            return;
        }
        const foundedPattern = item.patterns.find(pattern => prepared.includes(` ${pattern} `))
        if (foundedPattern) {
            foundedCategories.push(item.category)
            result += `${item.name} `;
        }
    })
    return result.trim()
}


function highlightMatch (item, query) {
  const text = item.raw
  if (!query || typeof query !== 'string') return text
  const regex = new RegExp(`(${query})`, 'gi')
  return `<span>${text.replace(
    regex,
    '<span class="v-combobox__mask">$1</span>'
  )}</span>`
}

function clearField() {
    model.value = null
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    model.value = text
  } catch (error) {
    console.error('Помилка доступу до буфера обміну:', error)
  }
}
</script>

<template>
  
    <v-combobox
        :label="label"
        :width="props.width"
        v-model:menu="menu"
        :min-width="props.minWidth"
        v-model="model"
        @blur="blurHandle"
        :name="genUniqueFieldName('building-field')"
        :max-width="maxWidth"
        :searchable="false"
        return-object
        :items="items"
    >
        <template #prepend-inner>
            <v-icon @click.stop="switchFormat">
                {{
                    formatEnabled ? 'mdi-home-city-outline' : 'mdi-hand-back-left-outline'
                }}
            </v-icon>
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
        <template v-slot:item="{ item, props }">
            <v-list-item
                v-bind="props"
                v-html="highlightMatch(item, model)"
            ></v-list-item>
        </template>
    </v-combobox>

</template>