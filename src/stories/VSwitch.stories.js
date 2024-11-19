import { VSwitch } from 'vuetify/lib/components/index.mjs'
import VSwitchExample from './examples/VSwitch.vue?raw'

export default {
  title: 'SLON/CONTROLS/v-switch',
  component: VSwitch
}

export const Default = {
  render: (args) => ({
    components: { VSwitch },
    setup() {
      return { args }
    },
    template: `
      <v-switch 
        label="Перемикач" 
        :model-value="false">
      </v-switch>
      `
  }),
  name: 'Example',
  args: {},
  parameters: {
    docs: { source: { code: VSwitchExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}