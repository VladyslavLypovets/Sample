import { VBadge, VIcon, VAvatar, VImg } from 'vuetify/lib/components/index.mjs'
import VBadgeDefault from './examples/VBadge.vue?raw'

export default {
  title: 'SLON/DISPLAY/v-badge',
  component: VBadge,
  subcomponents: { VIcon, VAvatar, VImg }
}

export const Default = {
  render: (args) => ({
    components: { VBadge, VIcon, VAvatar, VImg },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex justify-start align-center">

        <v-badge class="ma-4" inline :content="33" color="primary"> </v-badge>

        <v-badge class="ma-4" color="primary">
          <v-icon class="opacity-70" icon="mdi-phone" size="32"></v-icon>
        </v-badge>

        <v-badge class="ma-4" content="22">
          <v-icon class="opacity-70" icon="mdi-phone" size="32"></v-icon>
        </v-badge>

        <v-badge class="ma-4" color="success">
          <v-avatar>
            <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
          </v-avatar>
        </v-badge>

      </div>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: VBadgeDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
