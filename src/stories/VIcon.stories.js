import { VIcon } from 'vuetify/lib/components/index.mjs'
import VIconExample from './examples/VIcon.vue?raw'

export default {
  title: 'SLON/DISPLAY/v-icon',
  component: VIcon,
  subcomponents: { }
}

export const Example = {
  render: (args) => ({
    components: { VIcon },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex flex-wrap ga-10">
        <v-icon size="36"> mdi-elephant </v-icon>
        <v-icon size="32" class="opacity-60"> mdi-elephant </v-icon>
        <v-icon size="32" class="opacity-100" color="error"> mdi-elephant </v-icon>
        <v-icon size="32" class="opacity-100" color="success"> mdi-elephant </v-icon>
        <v-icon size="24" class="opacity-60"> mdi-elephant </v-icon>
        <v-icon size="24" class="opacity-100" color="warning"> mdi-elephant </v-icon>
        <v-icon size="16" class="opacity-60"> mdi-elephant </v-icon>
        <v-icon size="16" class="opacity-100" color="primary"> mdi-elephant </v-icon>
      </div>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: VIconExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
