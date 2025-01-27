<script setup>

import { ref, useTemplateRef } from "vue"
import highlightHtml from '@/utils/highlightHtml'

const highlightRules = [
{
    regx: /ББ/g,
    replacement: '<strong>ББ</strong>'
},
{
    regx: /ВВВ/g,
    replacement: '<em>ВВВ</em>'
},
{
    regx: /ГГ/g,
    replacement: '<span class="text-yellow-darken-2">ГГ</span>'
},
{
    regx: /ҐҐҐ/g,
    replacement: '<span class="text-orange-darken-3">ҐҐҐ</span>'
},
{
    regx: /ДД/g,
    replacement: '<span class="text-green-darken-3">ДД</span>'
},
{
    regx: /ЕЕЕ/g,
    replacement: '<span class="text-light-blue-darken-2">ЕЕЕ</span>'
},
{
    regx: /ЄЄ/g,
    replacement: '<span class="text-orange-darken-2">ЄЄ</span>'
},
{
    regx: /ЖЖЖ/g,
    replacement: '<span class="text-purple-darken-1">ЖЖЖ</span>'
},
{
    regx: /ИИ/g,
    replacement: '<span class="text-pink-darken-1">ИИ</span>'
},
{
    regx: /ІІІ/g,
    replacement: '<span class="text-lime-darken-3">ІІІ</span>'
},
{
    regx: /ЇЇ/g,
    replacement: '<span class="text-brown-darken-1">ЇЇ</span>'
},
]

const items = ref([
  'ААА ББ ВВВ ГГ ҐҐҐ ДД ЕЕЕ ЄЄ',
  'ААА ББ ВВВ ГГ ҐҐҐ ДД ЕЕЕ ЄЄ ААА ББ ВВВ ГГ ҐҐҐ ДД ЕЕЕ ЄЄ ААА ББ ВВВ Г',
  'ААА ББ ВВВ ГГ ҐҐҐ ДД ЕЕЕ',
  'ААА ББ ВВВ ГГ ҐҐҐ ДД',
  'ААА ББ ВВВ ГГ ҐҐҐ',
  "ААА ББ ВВВ ГГ",
])

const isFocused = ref(false)
const model = ref("ААА ББ ВВВ ГГ ҐҐҐ ДД ЕЕЕ ЄЄ")
const highlightFieldRef = useTemplateRef('highlight-field')
const maxWidth = "36ch;"


function focusOnField() {
  isFocused.value = true
  highlightFieldRef.value.focus()
}

</script>

<template>

    <div class="highlight-field" :style="`max-width: ${maxWidth}`">
        <v-select
            ref="highlight-field"
            label="Лейбл"
            hint="Текст підказки"
            :max-width="maxWidth"
            v-model="model"
            clearable
            :items="items"
            @focus="isFocused = true"
            @blur="isFocused = false"
            :class="{ 'hide-input': !isFocused }"
        >
        <template v-slot:selection="{ item, index }">
            <component
                :is="highlightHtml(
                    item.value,
                    highlightRules,
                    'text-truncate select'
                )" 
            />
        </template>

        </v-select>
    </div>
    
</template>