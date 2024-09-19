import { VBtnToggle, VBtn } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'
import VBtnToggleCodeExample from './examples/VBtnToggle-code-example.vue?raw'

export default {
  title: 'SLON/BUTTONS/v-btn-toggle',
  component: VBtnToggle
}

export const DefaultCodeExample = {
  render: (args) => ({
    components: { VBtnToggle, VBtn },
    setup() {
      return { args }
    },
    template: `
      <div class="ma-2">
        <v-btn-toggle class="mr-2">
          <v-btn prepend-icon="mdi-access-point">Кнопка</v-btn>
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="primary">
          <v-btn prepend-icon="mdi-access-point">Кнопка</v-btn>
        </v-btn-toggle>
      </div>
      <div class="ma-2">
        <v-btn-toggle class="mr-2">
          <v-btn>Текст</v-btn>
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="primary">
          <v-btn>Текст</v-btn>
        </v-btn-toggle>
      </div>
      <div class="ma-2">
        <v-btn-toggle class="mr-2">
          <v-btn icon="mdi-access-point" />
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="primary">
          <v-btn icon="mdi-access-point" />
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="success">
          <v-btn icon="mdi-access-point" />
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="warning">
          <v-btn icon="mdi-access-point" />
        </v-btn-toggle>
        <v-btn-toggle class="mr-2" color="error">
          <v-btn icon="mdi-access-point" />
        </v-btn-toggle>
      </div>
    `
  }),
  name: 'Приклад',
  parameters: {
    docs: { source: { code: VBtnToggleCodeExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
