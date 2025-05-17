<script setup>

import { ref } from 'vue'

const filters = ['овочі', 'фрукти', 'солодощі', 'морепродукти', 'помаранчевий', 'червоний']
const initialItems = [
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
];
const items = ref(JSON.parse(JSON.stringify(initialItems)))
const menu = ref(false)
const model = ref([])
const search = ref('')

async function searchByTag(tag) {
  search.value = tag
  menu.value = true
  updateHandle(search.value)
}

function updateHandle(search) {
  if(search && typeof search === 'string') {
    const result = initialItems.filter(obj => {
      const searchStr = search?.toLowerCase()
      return (
        obj.title.toLowerCase().includes(searchStr) ||
        obj.text.toLowerCase().includes(searchStr) ||
        obj.tags.some(tag => tag.toLowerCase().includes(searchStr))
      )
    })
    items.value = result
  } else {
    clearFilters()
  }
}

function clearFilters() {
  menu.value = false
  items.value = JSON.parse(JSON.stringify(initialItems))
}

function highlightMatch (item, query) {
  const { text } = item.raw
  if (!query) return text
  const regex = new RegExp(`(${query})`, 'gi')
  return `<span>${text.replace(
    regex,
    '<span class="v-combobox__mask">$1</span>'
  )}</span>`
}

</script>

<template>

  <v-combobox
    label="Лейбл"
    hint="Текст підказки"
    max-width="48ch"
    v-model:menu="menu"
    v-model="model"
    clearable
    class="center-affix rows-3"
    chips
    closable-chips
    multiple
    :items="items"
    v-model:search="search"
    :custom-filter="() => true"
    item-value="title"
    item-title="title"
    @update:search="updateHandle"
    @update:model-value="clearFilters"
  >
    <template #append>
        <v-icon id="show-tags-menu" class="cursor-pointer">mdi-help-box</v-icon>
    </template>
    <template v-slot:item="{ item, props }">
      <v-list-item
        v-bind="props"
        v-html="highlightMatch(item, search)"
      ></v-list-item>
    </template>
  </v-combobox>

  <!-- однорівневе меню -->
  <v-menu activator="#show-tags-menu" location="end" attach>
    <v-list class="text-lowercase s-list cursor-pointer" max-height="384" width="160">
      <v-list-item class="text-truncate" v-for="(tag, index) in filters" :key="index" @click="searchByTag(tag)">{{ tag }}</v-list-item>
    </v-list>
  </v-menu>
  
</template>