import ExchangeRates from '@/components/ExchangeRates.vue'
import { VToolbar, VSpacer } from 'vuetify/lib/components/index.mjs'
import ExchangeRatesExample from './examples/ExchangeRates.vue?raw'

export default {
    title: 'SLON/DISPLAY/exchange-rates',
    component: ExchangeRates,
    subcomponents: { VToolbar, VSpacer }
}

export const Desktop = {
    render: (args) => ({
      components: { ExchangeRates, VToolbar, VSpacer },
      setup() {},
      template: `
            <VToolbar :elevation="2" class="custom-toolbar">
                <VSpacer></VSpacer>
                <exchange-rates v-bind="args" />
            </VToolbar>
        `
    }),
    name: 'Desktop',
    args: {},
    parameters: {
      docs: { source: { code: ExchangeRatesExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}


export const Mobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}