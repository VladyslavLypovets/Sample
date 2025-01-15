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
    name: 'Mini Widget',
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
            <VContainer fluid max-width="560">
                <Weather v-bind="args" mode="block" />
            </VContainer>
        `
    }),
    name: 'Desktop Default',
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
            <VContainer fluid max-width="560">
                <Weather
                    v-bind="args"
                    mode="block"
                    :latitude="49.842957"
                    :longitude="24.031111"
                />
            </VContainer>
        `
    }),
    name: 'Lviv',
    args: {
        modelValue: null,
    },
    parameters: {
      docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const WeatherHot = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="560">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="14.2417"
                  :longitude="40.3000"
              />
          </VContainer>
      `
  }),
  name: 'Hot',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


export const WeatherCold = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="560">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="63.4641"
                  :longitude="142.7737"
              />
          </VContainer>
      `
  }),
  name: 'Cold',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const WeatherSnowy = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="560">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="46.1180"
                  :longitude="-74.5962"
              />
          </VContainer>
      `
  }),
  name: 'Snowy',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const WeatherRainy = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="560">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="-1.4558"
                  :longitude="-48.5044"
              />
          </VContainer>
      `
  }),
  name: 'Rainy',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const WeatherContrast = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="560">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="33.4484"
                  :longitude="-112.0740"
              />
          </VContainer>
      `
  }),
  name: 'Contrast',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherWidgetBlockInLviv, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}