import { VTextField, VIcon, VCard, VCardText, VHover } from 'vuetify/lib/components/index.mjs'
import VTextFieldDefault from './examples/VTextField-default.vue?raw'

export default {
  title: 'SLON/INPUTS/v-text-field',
  component: VTextField,
  subcomponents: { VCard, VCardText, VHover, VIcon, VHover }
}



export const Basic = {
  render: (args) => ({
    components: {VTextField, VHover},
    setup() {
      return { args }
    },
    template: `

    <v-text-field

        label="Без іконок"
        hint="Текст підказки"
        clearable
        validate-on="lazy"
        maxlength="100"
        style="max-width: 20ch;"




    />

    `

    // maxWidth: '24ch'
    // label="Електронна пошта"
    // type="email"
    // autocapitalize="off"
    // maxlength="254"
    // :model-value="modelValue"
    // :rules="rules"
    // validate-on="blur"

  }),
  name: 'Basic',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}












export const PrependInnerIcon = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />
    `

  }),
  name: 'Prepend Inner Icon',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AppendInnerIcon = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />
    `

  }),
  name: 'Append Inner Icon',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AppendToggleIcon = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />
    `

  }),
  name: 'Append Toggle Icon',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const BothInnerIcons = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />
    `

  }),
  name: 'Both Inner Icons',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const LabelIcons = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />
    `

  }),
  name: 'Label Icons',
  parameters: {
  //  docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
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
  name: 'Default',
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
