<script setup>
import { ref } from 'vue'

const items = ref([
  { title: 'Морква', text: 'Солодка морква', tags: ['овочі', 'помаранчевий'], id: 1 },
  { title: 'Картопля', text: 'Ніжна картопля', tags: ['овочі', 'коричневий'], id: 2 },
  { title: 'Огірок', text: 'Свіжий огірок', tags: ['овочі', 'зелений'], id: 4 },
  { title: 'Помідор', text: 'Соковитий помідор', tags: ['овочі', 'червоний'], id: 5 },
  { title: 'Кабачок', text: 'Ніжний кабачок', tags: ['овочі', 'зелений'], id: 6 },
  { title: 'Цибуля', text: 'Пікантна цибуля', tags: ['овочі', 'білий'], id: 7 },
  { title: 'Перець', text: 'Солодкий перець', tags: ['овочі', 'червоний'], id: 8 },
  { title: 'Баклажан', text: 'Ніжний баклажан', tags: ['овочі', 'фіолетовий'], id: 9 },
  { title: 'Буряк', text: 'Солодкий буряк', tags: ['овочі', 'червоний'], id: 10 },
  { title: 'Капуста', text: 'Свіжа капуста', tags: ['овочі', 'зелений'], id: 11 },
  { title: 'Яблуко', text: 'Соковите яблуко', tags: ['фрукти', 'червоний'], id: 12 },
  { title: 'Банан', text: 'Солодкий банан', tags: ['фрукти', 'жовтий'], id: 13 },
  { title: 'Апельсин', text: 'Соковитий апельсин', tags: ['фрукти', 'оранжевий'], id: 14 },
  { title: 'Груша', text: 'Солодка груша', tags: ['фрукти', 'зелений'], id: 15 },
  { title: 'Виноград', text: 'Солодкий виноград', tags: ['фрукти', 'фіолетовий'], id: 16 },
  { title: 'Лимон', text: 'Кислий лимон', tags: ['фрукти', 'жовтий'], id: 17 },
  { title: 'Ківі', text: 'Ніжний ківі', tags: ['фрукти', 'коричневий'], id: 18 },
  { title: 'Ананас', text: 'Солодкий ананас', tags: ['фрукти', 'жовтий'], id: 19 },
  { title: 'Полуниця', text: 'Ароматна полуниця', tags: ['фрукти', 'червоний'], id: 20 },
  { title: 'Манго', text: 'Екзотичне манго', tags: ['фрукти', 'зелений'], id: 21 },
  { title: 'Шоколад', text: 'Солодкий шоколад', tags: ['солодощі', 'коричневий'], id: 22 },
  { title: 'Зефір', text: 'Повітряний зефір', tags: ['солодощі', 'білий'], id: 23 },
  { title: 'Торт', text: 'Солодкий торт', tags: ['солодощі', 'білий'], id: 24 },
  { title: 'Льодяник', text: 'Солодкий льодяник', tags: ['солодощі', 'червоний'], id: 25 },
  { title: 'Печиво', text: 'Хрустке печиво', tags: ['солодощі', 'золотистий'], id: 26 },
  { title: 'Маршмеллоу', text: 'Ніжний маршмеллоу', tags: ['солодощі', 'рожевий'], id: 27 },
  { title: 'Вафлі', text: 'Хрусткі вафлі', tags: ['солодощі', 'бежевий'], id: 28 },
  { title: 'Карамель', text: 'Солодка карамель', tags: ['солодощі', 'бурштиновий'], id: 29 },
  { title: 'Пастила', text: 'Солодка пастила', tags: ['солодощі', 'білий'], id: 30 },
  { title: 'Пряник', text: 'Ароматний пряник', tags: ['солодощі', 'коричневий'], id: 31 },
  { title: 'Креветки', text: 'Соковиті креветки', tags: ['морепродукти', 'рожевий'], id: 32 },
  { title: 'Мідії', text: 'Соковиті мідії', tags: ['морепродукти', 'чорний'], id: 33 },
  { title: 'Кальмари', text: 'Соковиті кальмари', tags: ['морепродукти', 'білий'], id: 34 },
  { title: 'Омар', text: 'Соковитий омар', tags: ['морепродукти', 'червоний'], id: 35 },
  { title: 'Гребінці', text: 'Соковиті гребінці', tags: ['морепродукти', 'білий'], id: 36 },
  { title: 'Краб', text: 'Соковитий краб', tags: ['морепродукти', 'червоний'], id: 37 },
  { title: 'Лосось', text: 'Ніжний лосось', tags: ['морепродукти', 'помаранчевий'], id: 38 },
  { title: 'Тунець', text: 'Ніжний тунець', tags: ['морепродукти', 'рожевий'], id: 39 },
  { title: 'Скумбрія', text: 'Соковита скумбрія', tags: ['морепродукти', 'сріблястий'], id: 40 },
  { title: 'Оселедець', text: 'Солоний оселедець', tags: ['морепродукти', 'сірий'], id: 41 }
]);

const filteredItems = ref(items.value)

// function onInput(value) {
//   filteredItems.value = items.value.filter(item => {
//     const searchValue = value.toLowerCase()
//     return item.title.toLowerCase().includes(searchValue) || item.tags.some(tag => tag.toLowerCase().includes(searchValue))
//   })
// }
</script>

<template>
  <v-combobox
      label="Лейбл"
      hint="Текст підказки"
      max-width="48ch"
      clearable
      class="center-affix rows-3"
      chips
      closable-chips
      multiple
      :items="filteredItems"
      @update:model-value="onInput"
      filter-keys="title, text, tags"
    >
      <template #prepend>
          <v-icon id="show-tags-menu" class="cursor-pointer">mdi-help-box</v-icon>
      </template>
  </v-combobox>

  <!-- однорівневе меню -->
  <v-menu activator="#show-tags-menu" location="end">
    <v-list class="text-lowercase s-list cursor-pointer" max-height="384" width="160">
      <v-list-item>Овочі</v-list-item>
      <v-list-item>Фрукти</v-list-item>
      <v-list-item>Солодощі</v-list-item>
      <v-list-item>Білий</v-list-item>
      <v-list-item>Помаранчевий</v-list-item>
      <v-list-item>Червоний</v-list-item>
      <v-list-item>Зелений</v-list-item>
      <v-list-item>Жовтий</v-list-item>
      <v-list-item>Рожевий</v-list-item>
      <v-list-item>Золотистий</v-list-item>
      <v-list-item>Чорний</v-list-item>
    </v-list>
  </v-menu>
</template>
