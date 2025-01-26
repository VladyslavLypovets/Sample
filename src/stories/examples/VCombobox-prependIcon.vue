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

</script>

<template>

  <v-combobox label="Лейбл" hint="Текст підказки" max-width="24ch" clearable :items="items">
    <template #prepend-inner>
      <v-icon class="cursor-pointer">mdi-help-box</v-icon>
    </template>
  </v-combobox>
  
</template>
