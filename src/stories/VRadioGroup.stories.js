import { VRadioGroup, VRadio } from 'vuetify/lib/components/index.mjs'
import VRadioGroupExample from './examples/VRadioGroup.vue?raw'

export default {
  title: 'SLON/CONTROLS/v-radio-group',
  component: VRadioGroup,
  subcomponents: VRadio,
}

export const Default = {
  render: (args) => ({
    components: { VRadioGroup, VRadio },
    setup() {
      return { args }
    },
    template: `
      <v-radio-group model-value="2">
        <v-radio label="Варіант А" value="1" />
        <v-radio label="Варіант Б" value="2" />
        <v-radio label="Варіант В" value="3" />
        <v-radio label="Варіант Г" value="4" />
      </v-radio-group>
      `
  }),
  name: 'Example',
  args: {},
  parameters: {
    docs: { source: { code: VRadioGroupExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}