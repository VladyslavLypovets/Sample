import { VRating } from 'vuetify/lib/components/index.mjs'
import VRatingExample from './examples/VRating.vue?raw'


export default {
  title: 'SLON/CONTROLS/v-rating',
  component: VRating
}

export const Default = {
  render: (args) => ({
    components: { VRating },
    setup() {
      return { args }
    },
    template: `
      <v-rating
        :model-value="3"
      />
      `
  }),
  name: 'Example',
  args: {},
  parameters: {
    docs: { source: { code: VRatingExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
