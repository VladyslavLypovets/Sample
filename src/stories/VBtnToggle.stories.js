import { VBtnToggle } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'
import VBtnToggleCodeExample from './examples/VBtnToggle-code-example.vue?raw'

export default {
  title: 'SLON/BUTTONS/v-btn-toggle',
  component: VBtnToggle
}

export const DefaultCodeExample = {
  render: (args) => ({
    components: { VBtnToggle, SBtn },
    setup() {
      return { args }
    },
    template: `
      <v-btn-toggle class="mr-2">
        <s-btn icon="mdi-access-point" ></s-btn>
      </v-btn-toggle>
      <v-btn-toggle class="mr-2">
        <s-btn icon="mdi-access-point" color="primary" />
      </v-btn-toggle>
      <v-btn-toggle class="mr-2">
        <s-btn icon="mdi-access-point" color="success" />
      </v-btn-toggle>
      <v-btn-toggle class="mr-2">
        <s-btn icon="mdi-access-point" color="warning" />
      </v-btn-toggle>
      <v-btn-toggle class="mr-2">
        <s-btn icon="mdi-access-point" color="error" />
      </v-btn-toggle>
    `
  }),
  name: 'Приклад',
  parameters: {
    docs: { source: { code: VBtnToggleCodeExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
