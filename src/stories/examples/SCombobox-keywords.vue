<script setup>

// перелічіть самі популярні ключові слова
const items = ref([
    { title: 'Морква', id: 1 },
    { title: 'Картопля', id: 2 },
    { title: 'Огірок', id: 4 },
    { title: 'Помідор', id: 5 },
    { title: 'Кабачок', id: 6 },
    { title: 'Цибуля', id: 7 },
    { title: 'Перець', id: 8 },
    { title: 'Баклажан', id: 9 },
    { title: 'Буряк', id: 10 },
    { title: 'Капуста', id: 11 },
    { title: 'Яблуко', id: 12 },
    { title: 'Банан', id: 13 },
    { title: 'Апельсин', id: 14 },
    { title: 'Груша', id: 15 },
    { title: 'Виноград', id: 16 },
    { title: 'Лимон', id: 17 },
    { title: 'Ківі', id: 18 },
    { title: 'Ананас', id: 19 },
    { title: 'Полуниця', id: 20 },
    { title: 'Манго', id: 21 },
    { title: 'Шоколад', id: 22 },
    { title: 'Зефір', id: 23 },
    { title: 'Торт', id: 24 },
    { title: 'Льодяник', id: 25 },
    { title: 'Печиво', id: 26 },
    { title: 'Маршмеллоу', id: 27 },
    { title: 'Вафлі', id: 28 },
    { title: 'Карамель', id: 29 },
    { title: 'Пастила', id: 30 },
    { title: 'Пряник', id: 31 },
    { title: 'Креветки', id: 32 },
    { title: 'Мідії', id: 33 },
    { title: 'Кальмари', id: 34 },
    { title: 'Омар', id: 35 },
    { title: 'Гребінці', id: 36 },
    { title: 'Краб', id: 37 },
    { title: 'Лосось', id: 38 },
    { title: 'Тунець', id: 39 },
    { title: 'Скумбрія', id: 40 },
    { title: 'Оселедець', id: 41 },
]);

</script>

<template>
  
  <s-combobox
    label="Комбобокс"
    maxWidth="60ch"
    optionField="title"
    prependIcon="mdi-elephant"
    :rows="2"
    :closable="true"
    :draggable="true"
    :selectable="false"
    :keywords="true"
    :items="items"
  />

</template>