import { VTextField, VIcon, VCard, VCardText, VHover, VMenu, VList, VListItem, VLabel } from 'vuetify/lib/components/index.mjs'
import VTextFieldBasic from './examples/VTextField-basic.vue?raw'
import VTextFieldPrependIcon from './examples/VTextField-prependIcon.vue?raw'
import VTextFieldMultiActionExample from './examples/VTextField-multiActionExample.vue'
import VTextFieldMultiAction from './examples/VTextField-multiAction.vue?raw'
import VTextFieldLabelIconsExample from './examples/VTextField-labelIconsExample.vue'
import VTextFieldLabelIcons from './examples/VTextField-labelIcons.vue?raw'

import { ref } from "vue"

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
        label="Лейбл"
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

export const PrependIcon = {
  render: (args) => ({
    components: { VTextField, VIcon, VMenu, VList, VListItem },
    setup() {
      return { args }
    },
    template: `
    <v-text-field
        label="Лейбл"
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
          <v-icon id="show-menu" class="cursor-pointer">mdi-help-box</v-icon>
        </template>
    </v-text-field>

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
  name: 'Prepend Icon Field',
  parameters: {
    docs: { source: { code: VTextFieldPrependIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const MultiAction = {
  render: (args) => ({
    components: {VTextFieldMultiActionExample},
    setup() {
      return { args }
    },
    template: `
      <VTextFieldMultiActionExample v-bind="args"></VTextFieldMultiActionExample>
    `
  }),
  name: 'MultiAction',
  args: {modelValue:ref("")},
  parameters: {
    docs: { source: { code: VTextFieldMultiAction, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const LabelIcons = {
  render: (args) => ({
    components: { VTextFieldLabelIconsExample },
    setup() {
      return { args }
    },
    template: `
      <VTextFieldLabelIconsExample v-bind="args"></VTextFieldLabelIconsExample>
    `
  }),
  name: 'Label Icons',
  parameters: {
    docs: { source: { code: VTextFieldLabelIcons, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}