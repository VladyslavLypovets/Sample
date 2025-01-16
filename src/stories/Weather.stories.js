import Weather from '@/components/Weather.vue'
import WeatherMini from './examples/Weather-Mini.vue?raw'
import WeatherBlock from './examples/Weather-Block.vue?raw'
import WeatherConfiguration from './examples/Weather-Configuration.vue?raw'
import { VToolbar, VSpacer, VContainer } from 'vuetify/lib/components/index.mjs'

export default {
    title: 'SLON/DISPLAY/weather',
    component: Weather,
    subcomponents: { VToolbar, VSpacer, VContainer }
}

export const MiniDesktop = {
    render: (args) => ({
      components: { Weather, VToolbar, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid height="200">
                <VToolbar :elevation="2" color="white">
                    <VSpacer></VSpacer>
                    <Weather v-bind="args" />
                </VToolbar>
            </VContainer>
        `
    }),
    name: 'Mini Desktop',
    args: {
        modelValue: null
    },
    parameters: {
      docs: { source: { code: WeatherMini, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const MiniMobile = {
  ...MiniDesktop,
  name: 'Mini Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const BlockDesktopDefault = {
    render: (args) => ({
      components: { Weather, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid max-width="500">
                <Weather v-bind="args" mode="block" />
            </VContainer>
        `
    }),
    name: 'Desktop Default',
    args: {
        modelValue: null,
    },
    parameters: {
      docs: { source: { code: WeatherBlock, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const BlockMobileDefault = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer max-width="500">
              <Weather v-bind="args" mode="block" />
          </VContainer>
      `
  }),
  name: 'Mobile Default',
  args: {
      modelValue: null,
  },
  argTypes: {
    size: {
      control: 'select',
      options: [
        'default',
        'x-small'
      ]
    }
  },
  parameters: {
    docs: { source: { code: WeatherBlock, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  },
}

export const ConfigurationLviv = {
    render: (args) => ({
      components: { Weather, VSpacer, VContainer },
      setup() {
        return args
      },
      template: `
            <VContainer fluid max-width="500">
                <Weather
                    v-bind="args"
                    mode="block"
                    :latitude="49.842957"
                    :longitude="24.031111"
                    :refreshRate="1000 * 60 * 60 * 2"
                    :hotThreshold="28"
                    :coldThreshold="-7"
                    :precipitationThreshold="70"
                />
            </VContainer>
        `
    }),
    name: 'Lviv',
    args: {
        modelValue: null,
    },
    parameters: {
      docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const ConfigurationContrast = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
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
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationContrast2 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="47.9167"
                  :longitude="106.9170"
              />
          </VContainer>
      `
  }),
  name: 'Contrast 2',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationHot = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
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
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


export const ConfigurationCold = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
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
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationFogy = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="-22.9068"
                  :longitude="-43.1729"
              />
          </VContainer>
      `
  }),
  name: 'Fogy',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationSnowy = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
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
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationSnowy2 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="43.0618"
                  :longitude="141.3545"
              />
          </VContainer>
      `
  }),
  name: 'Snowy 2',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationSnowy3 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="43.65107"
                  :longitude="-79.347015"
              />
          </VContainer>
      `
  }),
  name: 'Snowy 3',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationRainy = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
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
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationRainy2 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="-0.1807"
                  :longitude="-78.4678"
              />
          </VContainer>
      `
  }),
  name: 'Rainy 2',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationRainy3 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="60.39299"
                  :longitude="5.32415"
              />
          </VContainer>
      `
  }),
  name: 'Rainy 3',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationRainy4 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="0.4162"
                  :longitude="9.4673"
              />
          </VContainer>
      `
  }),
  name: 'Rainy 4',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ConfigurationRainy5 = {
  render: (args) => ({
    components: { Weather, VSpacer, VContainer },
    setup() {
      return args
    },
    template: `
          <VContainer fluid max-width="500">
              <Weather
                  v-bind="args"
                  mode="block"
                  :latitude="61.6030" 
                  :longitude="5.0314"
              />
          </VContainer>
      `
  }),
  name: 'Rainy 5',
  args: {
      modelValue: null,
  },
  parameters: {
    docs: { source: { code: WeatherConfiguration, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}