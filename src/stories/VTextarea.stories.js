import { VTextarea, VHover, VIcon, VList, VMenu, VListItem } from 'vuetify/lib/components/index.mjs'
import VTextareaBasic from './examples/VTextarea-basic.vue?raw'
import VTextareaPrependIcon from './examples/VTextarea-prependIcon.vue?raw'
import VTextareaLabelIcons from './examples/VTextarea-labelIcons.vue?raw'
import VTextareaLabelIconsExample from './examples/VTextarea-labelIconsExample.vue'


export default {
  title: 'SLON/INPUTS/v-textarea',
  component: VTextarea,
  subcomponents: { VHover, VIcon, VMenu }
}


export const Basic = {
  render: (args) => ({
    components: {VTextarea, VHover},
    setup() {
      return { args }
    },
    template: `
    <v-textarea
        label="Лейбл"
        hint="Текст підказки"
        max-width="40ch"
        rows="7"
        maxlength="1000"
        counter
        type="text" 
        inputmode="text"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
    >
    </v-textarea>
    `
  }),
  name: 'Basic',
  parameters: {
    docs: { source: { code: VTextareaBasic, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PrependIcon = {
  render: (args) => ({
    components: {VTextarea, VHover, VIcon, VMenu, VList, VListItem},
    setup() {
      return { args }
    },
    template: `
    <v-textarea
        label="Лейбл"
        hint="Текст підказки"
        max-width="40ch"
        rows="7"
        maxlength="1000"
        class="center-affix"
        counter
        type="text" 
        inputmode="text"
        autocapitalize="off"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
    >
        <template #prepend>
          <v-icon id="show-menu" class="cursor-pointer">mdi-help-box</v-icon>
        </template>
    </v-textarea>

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
  name: 'Prepend Icon',
  parameters: {
    docs: { source: { code: VTextareaPrependIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const LabelIcons = {
  render: (args) => ({
    components: { VTextareaLabelIconsExample },
    setup() {
      return { args }
    },
    template: `
      <VTextareaLabelIconsExample v-bind="args"></VTextareaLabelIconsExample>
    `
  }),
  name: 'Label Icons',
  parameters: {
    docs: { source: { code: VTextareaLabelIcons, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
