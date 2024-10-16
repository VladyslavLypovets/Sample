import { VCard, VCardText, VHover, VIcon, VTextField } from 'vuetify/lib/components/index.mjs'
import VTextFieldDefault from './examples/VTextField-default.vue?raw'

export default {
  title: 'SLON/INPUTS/v-text-field',
  component: VTextField,
  //subcomponents: { VCard, VCardText, VHover, VIcon },
}

export const Default = {
  render: (args) => ({
    components: { VTextField, VCard, VCardText, VHover, VIcon },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex flex-wrap">
        <v-card class="ma-2" title="ІКОНКИ" width="320">
          <v-card-text>
            <v-text-field v-model="args.modelValue" label="Без іконок"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Зовнішня іконка" prepend-icon="mdi-alpha-a-box"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Внутрішня іконка" prepend-inner-icon="mdi-alpha-b-box"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Внутрішня іконка" append-inner-icon="mdi-alpha-c-box"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Внутрішня іконка" append-icon="mdi-alpha-d-box"></v-text-field>
            <v-hover>
              <template v-slot:default="{ isHovering, props }">
                <v-text-field v-model="args.modelValue" v-bind="props">
                  <template #label>
                    ІКОНКИ У LABEL
                    <template v-if="isHovering">
                      <v-icon size="16">mdi-content-copy</v-icon>
                      <v-icon color="warning" size="16">mdi-hand-back-left</v-icon>
                    </template>
                    <v-icon size="16">mdi-cog</v-icon>
                  </template>
                </v-text-field>
              </template>
            </v-hover>
          </v-card-text>
        </v-card>

        <v-card class="ma-2" title="СТАН" width="320">
          <v-card-text>
            <v-text-field
              v-model="args.modelValue"
              label="Очищуване"
              prepend-inner-icon="mdi-alpha-b-box"
              clearable
            ></v-text-field>
            <v-text-field
              v-model="args.modelValue"
              label="Лише читання"
              prepend-inner-icon="mdi-alpha-b-box"
              readonly
            ></v-text-field>
            <v-text-field
              v-model="args.modelValue"
              label="Неактивне"
              prepend-inner-icon="mdi-alpha-b-box"
              disabled
            ></v-text-field>
          </v-card-text>
        </v-card>

        <v-card class="ma-2" title="ПРИМІТКИ" width="320">
          <v-card-text>
            <v-text-field v-model="args.modelValue" label="Підкажчик" placeholder="Плейсхолдер"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Префікс" prefix="логін"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Суфікс" suffix="@ukr.net"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Підказка" hint="Оберіть місто"></v-text-field>
            <v-text-field v-model="args.modelValue" label="Постійна підказка" hint="Оберіть місто" persistent-hint></v-text-field>
          </v-card-text>
        </v-card>
      </div>
    `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: 'Київ',
    label: 'Поле вводу',
    color: 'primary',
    'max-width': 320,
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
    placeholder: ''
  },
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
    }
  },
  parameters: {
    docs: { source: { code: VTextFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
