import { VTabs } from 'vuetify/lib/components/index.mjs'
import STab from '@/components/STab.vue'
import VTabsDefaultCode from './examples/VTabs-default.vue?raw'

export default {
  title: 'SLON/NAVIGATION/VTabs',
  component: VTabs,
  subcomponents: { STab }
}

export const Default = {
  render: (args) => ({
    components: { VTabs, STab },
    setup() {
      return { args }
    },
    template: `
        <VTabs v-bind="args">
          <STab icon="mdi-numeric-1-circle-outline" value="1">Перший</STab>
          <STab icon="mdi-numeric-2-circle-outline" value="2">Другий</STab>
          <STab icon="mdi-numeric-3-circle-outline" value="3">Третій</STab>
        </VTabs>
      `
  }),
  name: 'Default',
  args: {
    modelValue: ''
  },
  parameters: {
    docs: { source: { code: VTabsDefaultCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  render: (args) => ({
    components: { VTabs, STab },
    setup() {
      return { args }
    },
    template: `
        <VTabs v-bind="args">
          <STab icon="mdi-numeric-1-circle-outline" value="1">Перший</STab>
          <STab icon="mdi-numeric-2-circle-outline" value="2">Другий</STab>
          <STab icon="mdi-numeric-3-circle-outline" value="3">Третій</STab>
        </VTabs>
      `
  }),
  args: {
    ...Default.args
  },
  parameters: {
    docs: { source: { code: VTabsDefaultCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}
