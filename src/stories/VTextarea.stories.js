import { VHover, VIcon, VTextarea } from 'vuetify/lib/components/index.mjs'
import VTextareaDefault from './examples/VTextarea-default.vue?raw'

export default {
  title: 'SLON/INPUTS/v-textarea',
  component: VTextarea,
  subcomponents: { VHover, VIcon }
}

export const Default = {
  render: (args) => ({
    components: { VHover, VIcon, VTextarea },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex flex-wrap">
        <v-textarea class="ma-2" v-model="args.modelValue" label="Без іконок" width="32ch"></v-textarea>
        <v-textarea class="ma-2" v-model="args.modelValue" label="Лічильник" width="32ch" counter></v-textarea>
        <v-textarea class="ma-2" v-model="args.modelValue" label="Лише читання" width="32ch" readonly></v-textarea>
        <v-textarea class="ma-2" v-model="args.modelValue" label="Неактивне" width="32ch" disabled></v-textarea>
        <v-textarea class="ma-2" v-model="args.modelValue" label="Підказка" width="32ch" hint="Текст підказки"></v-textarea>
      </div>
      <div class="d-flex flex-wrap">
        <v-textarea
          class="ma-2"
          v-model="args.modelValue"
          label="Постійна підказка"
          width="32ch"
          hint="Текст підказки"
          persistent-hint
        ></v-textarea>
        <v-hover>
          <template v-slot:default="{ isHovering, props }">
            <v-textarea v-model="args.modelValue" v-bind="props" class="ma-2" width="32ch">
              <template #label>
                ІКОНКИ У LABEL
                <template v-if="isHovering">
                  <v-icon size="16">mdi-content-copy</v-icon>
                  <v-icon color="warning" size="16">mdi-hand-back-left</v-icon>
                </template>
                <v-icon size="16">mdi-cog</v-icon>
              </template>
            </v-textarea>
          </template>
        </v-hover>
        <v-textarea
          class="ma-2"
          label="Помилка"
          width="32ch"
          error-messages="текст помилки"
        ></v-textarea>
        <v-textarea class="ma-2" label="Помилка" width="32ch" messages="Текст помилки">
          <template #message="{ message }">
            <span class="text-error">{{ message }}</span>
          </template>
        </v-textarea>
        <v-textarea class="ma-2" label="Помилка" width="32ch" messages="Текст попередження">
          <template #message="{ message }">
            <span class="text-warning">{{ message }}</span>
          </template>
        </v-textarea>
      </div>
      `
  }),
  name: 'По замовчуванню',
  argTypes: {
    density: {
      type: 'select',
      options: ['default', 'comfortable', 'compact']
    },
    type: {
      type: 'select',
      options: ['text', 'email', 'password']
    },
    width: {
      type: 'string'
    },
    rows: {
      type: 'number'
    },
    prefix: {
      type: 'string'
    }
  },
  args: {
    modelValue: 'Текст текст текст',
    label: 'Багаторядкове поле вводу',
    color: 'primary',
    'auto-grow': false,
    rows: 5,
    'no-resize': false,
    'max-width': 480,
    width: '',
    'append-icon': '',
    'append-inner-icon': '',
    'prepend-icon': '',
    'prepend-inner-icon': '',
    counter: false,
    clearable: false,
    density: 'default',
    disabled: false,
    readonly: false,
    type: 'text',
    placeholder: '',
    'persistent-placeholder': false,
    hint: '',
    'persistent-hint': false,
    'hide-details': false,
    messages: '',
    loading: false,
    'single-line': false,
    prefix: undefined
  },
  parameters: {
    docs: { source: { code: VTextareaDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
