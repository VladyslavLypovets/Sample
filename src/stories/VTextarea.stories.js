import { VTextarea, VHover, VIcon } from 'vuetify/lib/components/index.mjs'
import VTextareaBasic from './examples/VTextarea-basic.vue?raw'
import VTextareaLabelIcons from './examples/VTextarea-labelIcons.vue?raw'
import VTextareaLabelIconsExample from './examples/VTextarea-labelIconsExample.vue'


export default {
  title: 'SLON/INPUTS/v-textarea',
  component: VTextarea,
  subcomponents: { VHover, VIcon }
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
