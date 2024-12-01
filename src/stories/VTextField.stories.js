import { VTextField, VIcon, VCard, VCardText, VHover, VMenu, VList, VListItem } from 'vuetify/lib/components/index.mjs'
import VTextFieldDefault from './examples/VTextField-default.vue?raw'
import VTextFieldBasic from './examples/VTextField-basic.vue?raw'
import VTextFieldPrependInnerIcon from './examples/VTextField-prependInnerIcon.vue?raw'
import VTextFieldAppendInnerIcon from './examples/VTextField-appendInnerIcon.vue?raw'
import VTextFieldAppendToggleIcon from './examples/VTextField-appendToggleIcon.vue?raw'
import VTextFieldBothInnerIcons from './examples/VTextField-bothInnerIcons.vue?raw'
import VTextFieldLabelIcons from './examples/VTextField-labelIcons.vue?raw'
import { ref, useTemplateRef, defineModel, defineProps } from "vue"
import { useElementHover } from '@vueuse/core'
import { useDisplay } from 'vuetify'

export default {
  title: 'SLON/INPUTS/v-text-field',
  component: VTextField,
  subcomponents: { VIcon, VCard, VCardText, VHover, VMenu, VList, VListItem }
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
        max-width="24ch" 
        maxlength="100"
        clearable
        type="text" 
        inputmode="text"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
    >
    </v-text-field>
    `
  }),
  name: 'Basic',
  parameters: {
    docs: { source: { code: VTextFieldBasic, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PrependInnerIcon = {
  render: (args) => ({
    components: { VTextField, VIcon, VMenu, VList, VListItem },
    setup() {
      return { args }
    },
    template: `
    <v-text-field
        label="Передня іконка"
        hint="Текст підказки"
        max-width="24ch" 
        maxlength="100"
        clearable
        type="text" 
        inputmode="text"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
    >
        <template #prepend-inner>
          <v-icon id="AppendMenu" class="cursor-pointer">mdi-alpha-b-box</v-icon>
        </template>
    </v-text-field>

    <v-menu activator="#AppendMenu" location="end">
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
  name: 'Prepend Inner Icon',
  parameters: {
    docs: { source: { code: VTextFieldPrependInnerIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


// FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUCCCCCCCCCCCCCCCCCCCCCCCCCKKKKKKKKKKKKKKKKKKKKKKKKKKKKK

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
    docs: { source: { code: VTextFieldAppendInnerIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AppendToggleIcon = {
  render: (args) => ({
    components: {VTextField, VMenu, VList, VListItem, VIcon},
    setup() {
      const model = defineModel()
      const props = defineProps({
        label: {
          type: String,
          default: "Поле"
        }
      
      })
      
      const field=useTemplateRef("field")
      const isHovered = useElementHover(field)
      const { mobile } = useDisplay()
      
      function clear() {
        model.value=null
        args.modelValue.value=null
      }

      return { model, props, field, isHovered, mobile, clear, args }
    },
    template: `
    <v-text-field ref="field" v-model="args.modelValue" label="Teст">
      <template #append-inner>
        <v-icon v-show="args.modelValue && (isHovered || mobile) " @click="clear">mdi-close</v-icon>
        <v-icon v-show="!args.modelValue && (isHovered || mobile)" id="config">mdi-cog</v-icon>
      </template>
    </v-text-field>

    <v-menu activator="#config" location="end">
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
  name: 'Append Toggle Icon',
  args: {modelValue:ref("")},
  parameters: {
    docs: { source: { code: VTextFieldAppendToggleIcon, format: true, language: 'html' } },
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
    docs: { source: { code: VTextFieldBothInnerIcons, format: true, language: 'html' } },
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
    docs: { source: { code: VTextFieldLabelIcons, format: true, language: 'html' } },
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
