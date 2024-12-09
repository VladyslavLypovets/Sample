import { VSelect, VIcon, VMenu, VList, VListItem } from 'vuetify/lib/components/index.mjs'
import { ref } from 'vue'
import VSelectBasic from './examples/VSelect-basic.vue?raw'
import VSelectPrependIcon from './examples/VSelect-prependIcon.vue?raw'
import VSelectAppendIcon from './examples/VSelect-appendIcon.vue?raw'

import VSelectDefault from './examples/VSelect-default.vue?raw'


export default {
  title: 'SLON/INPUTS/v-select',
  component: VSelect,
  subcomponents: { VIcon }
}

export const Basic = {
  render: (args) => ({
    components: { VSelect, VIcon },
    setup() {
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
      ]);

      return { items }
    },
    template: `
    <v-select 
      label="Лейбл"
      hint="Текст підказки"
      max-width="24ch"
      clearable
      :items="items"
    >
    </v-select>
    `
  }),
  name: 'Basic',
  parameters: {
    docs: { source: { code: VSelectBasic, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PrependIcon = {
  render: (args) => ({
    components: { VSelect, VIcon },
    setup() {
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
      ]);

      return { items }
    },
    template: `
    <div class="d-flex flex-wrap ga-10">
      <v-select 
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #prepend-inner>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-select>

      <v-select 
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #prepend>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-select>
    </div>
    `
  }),
  name: 'PrependIcon',
  parameters: {
    docs: { source: { code: VSelectPrependIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AppendIcon = {
  render: (args) => ({
    components: { VSelect, VIcon, VMenu, VList, VListItem },
    setup() {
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
      ]);

      return { items }
    },
    template: `
      <v-select 
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #append>
          <v-icon id="show-menu" class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-select>

      <v-menu activator="#show-menu" location="end">
        <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="140">
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-3-box-outline </v-icon>
            </template>
            Тайтл 3
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
            </template>
            Тайтл 4
          </v-list-item>
        </v-list>
      </v-menu>  
    `
  }),
  name: 'AppendIcon',
  parameters: {
    docs: { source: { code: VSelectAppendIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}



export const Default = {
  render: (args) => ({
    components: { VSelect, VIcon },
    setup() {
      const items = ref(['Київ', 'Одеса', 'Дніпро', 'Харків', "Кам'янець-Подільський", 'Херсон'])

      return { items }
    },
    template: `
      <div class="d-flex flex-column">
        <v-select class="ma-2" label="Селект" :items="items" max-width="25ch"></v-select>
        <v-select class="ma-2" label="Лише читання" :items="items" max-width="25ch" readonly></v-select>
        <v-select class="ma-2" label="Неактивне" :items="items" max-width="25ch" disabled></v-select>
        <v-select class="ma-2" label="Підказка" :items="items" max-width="25ch" hint="Оберіть місто"></v-select>
        <v-select class="ma-2" label="Постійна підказка" :items="items" max-width="25ch" hint="Оберіть місто" persistent-hint></v-select>
        <v-select class="ma-2" label="Іконка зовні" :items="items" max-width="25ch" prepend-icon="mdi-text-box-plus"></v-select>
        <v-select class="ma-2" label="Іконка всередині" :items="items" max-width="25ch" prepend-inner-icon="mdi-text-box-plus"></v-select>
        <v-select class="ma-2" label="Іконка всередині" :items="items" max-width="25ch" append-inner-icon="mdi-text-box-plus"></v-select>
        <v-select class="ma-2" label="Іконка зовні" :items="items" max-width="25ch" append-icon="mdi-text-box-plus"></v-select>
      </div>
    `
  }),
  name: 'Chips',
  parameters: {
    docs: { source: { code: VSelectDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Chips = {
  render: (args) => ({
    components: { VSelect, VIcon },
    setup() {
      const items= ref(['Київ', 'Одеса', 'Дніпро', 'Харків', 'Кам\'янець-Подільський', 'Херсон', 'Чернігі', 'Чернівці', 'Запоріжжя'])

      return { args, items }
    },
    template: `
      <div class="d-flex flex-column">
        <v-select v-model="args.modelValue" class="ma-2 two-rows" item-color="success" label="Чіпи макс 2 строки" :items="items" max-width="30ch" chips closable-chips multiple></v-select>
        <v-select v-model="args.modelValue" class="ma-2 three-rows" item-color="success" label="Чіпи макс 3 строки" :items="items" max-width="30ch" chips closable-chips multiple></v-select>
        <v-select v-model="args.modelValue" class="ma-2 four-rows" item-color="success" label="Чіпи макс 4 строки" :items="items" max-width="30ch" chips closable-chips multiple></v-select>
        <v-select v-model="args.modelValue" class="ma-2 five-rows" item-color="success" label="Чіпи макс 5 строки" :items="items" max-width="30ch" chips closable-chips multiple></v-select>
      </div>
    `
  }),
  name: 'chips',
  args: {
    modelValue: ['Київ', 'Одеса', 'Дніпро', 'Харків', 'Кам\'янець-Подільський', 'Херсон', 'Чернігі', 'Чернівці', 'Запоріжжя']
  },
  parameters: {
    //docs: { source: { code: VSelectDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}