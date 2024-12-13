import { VSelect, VIcon, VMenu, VList, VListItem } from 'vuetify/lib/components/index.mjs'
import { ref } from 'vue'
import MultiSelectAutoGrow from './examples/MultiSelect-autoGrow.vue?raw'
import MultiSelectFixed from './examples/MultiSelect-fixed.vue?raw'

export default {
  title: 'SLON/INPUTS/multi-select',
  component: VSelect,
  subcomponents: { VIcon }
}

export const Fixed = {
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
      ])

      return { items }
    },
    template: `
      <v-select 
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
      </v-select>
    `
  }),
  name: 'Fixed',
  parameters: {
    docs: { source: { code: MultiSelectFixed, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AutoGrow = {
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
      ])

      return { items }
    },
    template: `
      <v-select 
        label="Лейбл"
        hint="Текст підказки"
        max-width="40ch"
        clearable
        class="center-affix"
        :items="items"
        chips
        closable-chips
        multiple
      >
        <template #prepend>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-select>
    `
  }),
  name: 'AutoGrow',
  parameters: {
    docs: { source: { code: MultiSelectAutoGrow, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}