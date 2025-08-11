const config = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx|vue)'],
  refs: (config, { configType }) => {
    if (configType != 'DEVELOPMENT') {
      return {
        clientpicker: {
          title: 'Віджет ClientPickerWidget',
          url: 'https://storybook.taxi-beton.ua/storybook-clientpicker'
        }
      }
    }

    return {}
  },
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-links',
    '@storybook/addon-viewport',
    'storybook-addon-vue-mdx',
    'storybook-vue-addon'
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {
      docgen: 'vue-component-meta'
    }
  },
  core: {
    disableTelemetry: true
  },
  docs: {}
}

export default config
