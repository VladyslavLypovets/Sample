import { VCombobox, VIcon, VMenu, VList, VListItem } from 'vuetify/lib/components/index.mjs'
import { ref } from 'vue'
import VComboboxBasic from './examples/VCombobox-basic.vue?raw'
import VComboboxPrependIcon from './examples/VCombobox-prependIcon.vue?raw'
import VComboboxAppendIcon from './examples/VCombobox-appendIcon.vue?raw'
import VComboboxTagsSearchExample from './examples/VCombobox-tagsSearchExample.vue'
import VComboboxTagsSearch from './examples/VCombobox-tagsSearch.vue?raw'
import SForm from '@/components/SForm.vue'

export default {
  title: 'SLON/INPUTS/v-combobox',
  component: VCombobox,
  subcomponents: { VIcon, SForm }
}

export const Basic = {
  render: (args) => ({
    components: { VCombobox, VIcon },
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
    <v-combobox
      label="Лейбл"
      hint="Текст підказки"
      max-width="24ch"
      clearable
      :items="items"
    >
    </v-combobox>
    `
  }),
  name: 'Basic',
  parameters: {
    docs: { source: { code: VComboboxBasic, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PrependIcon = {
  render: (args) => ({
    components: { VCombobox, VIcon },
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
    <div class="d-flex flex-wrap ga-10">
      <v-combobox 
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #prepend-inner>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-combobox>

      <v-combobox
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #prepend>
          <v-icon class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-combobox>
    </div>
    `
  }),
  name: 'PrependIcon',
  parameters: {
    docs: { source: { code: VComboboxPrependIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AppendIcon = {
  render: (args) => ({
    components: { VCombobox, VIcon, VMenu, VList, VListItem },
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
      <v-combobox
        label="Лейбл"
        hint="Текст підказки"
        max-width="24ch"
        clearable
        :items="items"
      >
        <template #append>
          <v-icon id="show-menu" class="cursor-pointer">mdi-help-box</v-icon>
        </template>
      </v-combobox>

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
    docs: { source: { code: VComboboxAppendIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TagsSearch = {
  render: (args) => ({
    components: { VComboboxTagsSearchExample },
    setup() {
      return { args }
    },
    template: `
      <VComboboxTagsSearchExample v-bind="args"></VComboboxTagsSearchExample>
    `
  }),
  name: 'TagsSearch',
  parameters: {
    docs: { source: { code: VComboboxTagsSearch, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TagsSearchInForm = {
  render: (args) => ({
    components: { VComboboxTagsSearchExample, SForm },
    setup() {
      return { args }
    },
    template: `
      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="save">
  
        <!-- шаблон для активатора -->
        <template #activator="{ props }">
          <s-btn v-bind="props">Кнопка</s-btn>
        </template>

        <!--контейнер вмісту форми -->
        <div>
          <VComboboxTagsSearchExample v-bind="args"></VComboboxTagsSearchExample>
        </div>

      </s-form>
    `
  }),
  name: 'TagsSearchInForm',
  parameters: {
    docs: { source: { code: VComboboxTagsSearch, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}