import { VTabs, VTab, VIcon, VTooltip } from 'vuetify/lib/components/index.mjs'
import VTabsIconText from './examples/VTabs-icon-text.vue?raw'
import VTabsText from './examples/VTabs-text.vue?raw'
import VTabsIcon from './examples/VTabs-icon.vue?raw'

export default {
  title: 'SLON/NAVIGATION/v-tabs',
  component: VTabs,
  subcomponents: { VTab, VIcon, VTooltip }
}

export const IconText = {
  render: (args) => ({
    components: { VTabs, VTab, VIcon, VTooltip },
    template: `
      <v-tabs class="add-slider">
        <v-tab id="tab-1" prepend-icon="mdi-numeric-1-circle-outline" value="1">Перша</v-tab>
        <v-tab id="tab-2" prepend-icon="mdi-numeric-2-circle-outline" value="2">Друга</v-tab>
        <v-tab id="tab-3" prepend-icon="mdi-numeric-3-circle-outline" value="3">Третя</v-tab>
        <v-tooltip activator="#tab-1">
          <span>Перша підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-2">
          <span>Друга підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-3">
          <span>Третя підказка</span>
        </v-tooltip>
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
    components: { VTabs, VTab, VIcon, VTooltip },
    template: `
      <v-tabs class="add-slider">
        <v-tab id="tab-1" value="1">Перший</v-tab>
        <v-tab id="tab-2" value="2">Другий</v-tab>
        <v-tab id="tab-3" value="3">Третій</v-tab>
        <v-tooltip activator="#tab-1">
          <span>Перша підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-2">
          <span>Друга підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-3">
          <span>Третя підказка</span>
        </v-tooltip>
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
    components: { VTabs, VTab, VIcon, VTooltip },
    template: `
      <v-tabs class="add-slider">
        <v-tab id="tab-1" value="1">
          <v-icon>mdi-numeric-1-circle-outline</v-icon>
        </v-tab>
        <v-tab id="tab-2" value="2">
          <v-icon>mdi-numeric-2-circle-outline</v-icon>
        </v-tab>
        <v-tab id="tab-3" value="3">
          <v-icon>mdi-numeric-3-circle-outline</v-icon>
        </v-tab>
        <v-tooltip activator="#tab-1">
          <span>Перша підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-2">
          <span>Друга підказка</span>
        </v-tooltip>
        <v-tooltip activator="#tab-3">
          <span>Третя підказка</span>
        </v-tooltip>
      </v-tabs>
      `
  }),
  name: 'Icon',
  parameters: {
    docs: { source: { code: VTabsIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}