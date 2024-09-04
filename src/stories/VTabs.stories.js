import { VTabs } from 'vuetify/lib/components/index.mjs'
import STab from '@/components/STab.vue'
import VTabsDefaultCode from './examples/VTabs-default.vue?raw'

export default {
  title: 'SLON BLUEPRINT/Navigations/VTabs',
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
          <STab icon="mdi-cog" value="1">Налаштування</STab>
          <STab icon="mdi-phone" value="2">Телефонія</STab>
          <STab icon="mdi-account" value="3">Записник</STab>
        </VTabs>
      `
  }),
  name: 'По замовчуванню',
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
          <STab icon="mdi-cog" value="1">Налаштування</STab>
          <STab icon="mdi-phone" value="2">Телефонія</STab>
          <STab icon="mdi-account" value="3">Записник</STab>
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
