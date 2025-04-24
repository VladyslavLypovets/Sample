<script setup>

import { ref } from 'vue'

const items = ref([
  'Морква',
  'Картопля',
  'Огірок',
  'Помідор',
  "Кабачок",
  'Цибуля',
  'Перець',
  'Баклажан',
  'Буряк',
  'Капуста',
  'Яблуко',
  'Банан',
  'Апельсин',
  'Груша',
  'Виноград',
  'Лимон',
  'Ківі',
  'Ананас',
  'Полуниця',
  'Манго',
  'Шоколад',
  'Зефір',
  'Торт',
  'Льодяник',
  'Печиво',
  'Маршмеллоу',
  'Вафлі',
  'Карамель',
  'Пастила',
  'Пряник',
  'Креветки',
  'Мідії',
  'Кальмари'
])
const menu = ref(false)

</script>

<template>
    
    <v-combobox
        label="Лейбл"
        hint="Текст підказки"
        max-width="40ch"
        clearable
        class="center-affix"
        :items="items"
        chips
        closable-chips
        multiple
        v-model:menu="menu"
        @update:modelValue="menu = false"
    >
        <template #prepend>
            <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>  
    </v-combobox>

</template>
