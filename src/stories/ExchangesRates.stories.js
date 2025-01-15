import ExchangeRates from '@/components/ExchangeRates.vue'
import { VToolbar} from 'vuetify/lib/components/index.mjs'
import ExchangeRatesExample from './examples/ExchangeRates.vue?raw'

export default {
    title: 'SLON/DISPLAY/exchange-rates',
    component: ExchangeRates,
    subcomponents: { VToolbar }
}

export const Example = {
    render: (args) => ({
      components: { ExchangeRates, VToolbar },
      setup() {},
      template: `
            <VToolbar :elevation="2" color="white">
                <exchange-rates v-bind="args" />
            </VToolbar>
        `
    }),
    name: 'Example',
    args: {},
    parameters: {
      docs: { source: { code: ExchangeRatesExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}