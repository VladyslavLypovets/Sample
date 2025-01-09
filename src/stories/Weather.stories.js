import Weather from '@/components/Weather.vue'
import WeatherExample from './examples/WeatherExample.vue?raw'
import { VToolbar, VSpacer, VContainer } from 'vuetify/lib/components/index.mjs'

export default {
    title: 'SLON/DISPLAY/weather',
    component: Weather,
    subcomponents: { VToolbar, VSpacer, VContainer }
}

export const Example = {
    render: (args) => ({
      components: { Weather, VToolbar, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid height="600">
                <VToolbar>
                    <VSpacer></VSpacer>
                    <Weather v-bind="args">
                </VToolbar>
            </VContainer>
        `
    }),
    name: 'Example',
    args: {
        modelValue: null
    },
    parameters: {
      docs: { source: { code: WeatherExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}