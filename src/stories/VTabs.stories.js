import { VTabs, VTab, VIcon } from 'vuetify/lib/components/index.mjs'
import VTabsIconText from './examples/VTabs-icon-text.vue?raw'
import VTabsText from './examples/VTabs-text.vue?raw'
import VTabsIcon from './examples/VTabs-icon.vue?raw'

export default {
  title: 'SLON/NAVIGATION/v-tabs',
  component: VTabs,
  subcomponents: { VTab }
}

export const IconText = {
  render: (args) => ({
    components: { VTabs, VTab, VIcon },
    template: `
      <v-tabs>
        <v-tab prepend-icon="mdi-numeric-1-circle-outline" value="1">Перший</v-tab>
        <v-tab prepend-icon="mdi-numeric-2-circle-outline" value="2">Другий</v-tab>
        <v-tab prepend-icon="mdi-numeric-3-circle-outline" value="3">Третій</v-tab>
      </v-tabs>
      `
  }),
  name: 'Icon & Text',
  parameters: {
    docs: { source: { code: VTabsIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Text = {
  render: (args) => ({
    components: { VTabs, VTab, VIcon },
    template: `
      <v-tabs>
        <v-tab value="1">Перший</v-tab>
        <v-tab value="2">Другий</v-tab>
        <v-tab value="3">Третій</v-tab>
      </v-tabs>
      `
  }),
  name: 'Text',
  parameters: {
    docs: { source: { code: VTabsText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Icon = {
  render: (args) => ({
    components: { VTabs, VTab, VIcon },
    template: `
      <v-tabs>
        <v-tab value="1">
          <v-icon>mdi-numeric-1-circle-outline</v-icon>
        </v-tab>
        <v-tab value="2">
          <v-icon>mdi-numeric-2-circle-outline</v-icon>
        </v-tab>
        <v-tab value="3">
          <v-icon>mdi-numeric-3-circle-outline</v-icon>
        </v-tab>
      </v-tabs>
      `
  }),
  name: 'Icon',
  parameters: {
    docs: { source: { code: VTabsIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}