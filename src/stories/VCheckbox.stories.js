import { VCheckbox } from 'vuetify/lib/components/index.mjs'
import VCheckboxExample from './examples/VCheckbox.vue?raw'

export default {
  title: 'SLON/CONTROLS/v-checkbox',
  component: VCheckbox
}

export const Default = {
  render: (args) => ({
    components: { VCheckbox },
    setup() {
      return { args }
    },
    template: `
      <v-checkbox 
        label="Чекбокс" 
        :model-value="false">
      </v-checkbox>
      `
  }),
  name: 'Example',
  args: {},
  parameters: {
    docs: { source: { code: VCheckboxExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}