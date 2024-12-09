import { VSelect, VIcon } from 'vuetify/lib/components/index.mjs'
import { ref } from 'vue'
import VSelectBasic from './examples/VSelect-basic.vue?raw'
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
      const items = ref(['Київ', 'Одеса', 'Дніпро', 'Харків', "Кам'янець-Подільський", 'Херсон'])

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
  name: 'По замовчуванню',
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