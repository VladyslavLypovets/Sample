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