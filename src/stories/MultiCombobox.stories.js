import { VCombobox, VIcon, VMenu, VList, VListItem } from 'vuetify/lib/components/index.mjs'
import { ref } from 'vue'
import MultiComboboxAutoGrow from './examples/MultiCombobox-autoGrow.vue?raw'
import MultiComboboxFixed from './examples/MultiCombobox-fixed.vue?raw'
import MultiComboboxTagsSearchExample from './examples/MultiCombobox-tagsSearchExample.vue'
import MultiComboboxTagsSearch from './examples/MultiCombobox-tagsSearch.vue?raw'

export default {
  title: 'SLON/INPUTS/multi-combobox',
  component: VCombobox,
  subcomponents: { VIcon }
}

export const Fixed = {
  render: (args) => ({
    components: { VCombobox, VIcon },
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
    `
  }),
  name: 'Fixed',
  parameters: {
    docs: { source: { code: MultiComboboxFixed, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AutoGrow = {
  render: (args) => ({
    components: { VCombobox, VIcon },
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
      >
        <template #prepend>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-combobox>
    `
  }),
  name: 'AutoGrow',
  parameters: {
    docs: { source: { code: MultiComboboxAutoGrow, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TagsSearch = {
  render: (args) => ({
    components: { MultiComboboxTagsSearchExample },
    setup() {
      return { args }
    },
    template: `
      <MultiComboboxTagsSearchExample v-bind="args"></MultiComboboxTagsSearchExample>
    `
  }),
  name: 'TagsSearch',
  parameters: {
    docs: { source: { code: MultiComboboxTagsSearch, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}