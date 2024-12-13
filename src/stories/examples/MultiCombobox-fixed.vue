<script setup>
import { ref } from 'vue'

const items = ref([
  'Київ',
  'Одеса',
  'Дніпро',
  'Харків',
  "Кам'янець-Подільський",
  'Херсон',
  'Львів',
  'Чернівці',
  'Вінниця',
  'Полтава',
  'Запоріжжя',
  'Кропивницький',
  'Івано-Франківськ',
  'Ужгород',
  'Тернопіль',
  'Житомир',
  'Суми',
  'Луцьк',
  'Черкаси',
  'Миколаїв',
  'Маріуполь',
  'Слов’янськ',
  'Краматорськ',
  'Бердянськ',
  'Біла Церква',
  'Ірпінь',
  'Фастів',
  'Переяслав-Хмельницький',
  'Новомосковськ',
  'Ніжин',
  'Васильків',
  'Приморськ',
  'Світловодськ'
])
</script>

<template>

    <v-combobox
        label="Лейбл"
        hint="Текст підказки"
        max-width="40ch"
        clearable
        class="center-affix rows-3"
        :items="items"
        chips
        closable-chips
        multiple
    >
        <template #prepend>
            <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
    </v-combobox>

</template>
