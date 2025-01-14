import Weather from '@/components/Weather.vue'
import WeatherWidgetMenu from './examples/WeatherWidgetMenu.vue?raw'
import WeatherWidgetBlock from './examples/WeatherWidgetBlock.vue?raw'
import WeatherWidgetBlockInLviv from './examples/WeatherWidgetBlockInLviv.vue?raw'
import { VToolbar, VSpacer, VContainer } from 'vuetify/lib/components/index.mjs'

export default {
    title: 'SLON/DISPLAY/weather',
    component: Weather,
    subcomponents: { VToolbar, VSpacer, VContainer }
}

export const MiniWidget = {
    render: (args) => ({
      components: { Weather, VToolbar, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid height="200">
                <VToolbar>
                    <VSpacer></VSpacer>
                    <Weather v-bind="args" />
                </VToolbar>
            </VContainer>
        `
    }),
    name: 'MiniWidget',
    args: {
        modelValue: null
    },
    parameters: {
      docs: { source: { code: WeatherWidgetMenu, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const WeatherBlock = {
    render: (args) => ({
      components: { Weather, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid>
                <Weather v-bind="args" mode="block" />
            </VContainer>
        `
    }),
    name: 'WeatherBlock',
    args: {
        modelValue: null,
    },
    parameters: {
      docs: { source: { code: WeatherWidgetBlock, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const WeatherBlockLviv = {
    render: (args) => ({
      components: { Weather, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid>
                <Weather
                    v-bind="args"
                    mode="block"
                    :latitude="49.842957"
                    :longitude="24.031111"
                />
            </VContainer>
        `
    }),
    name: 'WeatherBlockLviv',
    args: {
        modelValue: null,
    },
    parameters: {
      docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}