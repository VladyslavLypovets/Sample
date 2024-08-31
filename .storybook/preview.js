import { withVuetify } from './withVuetify.js'
import vuetify from '../src/plugins/vuetify.js'

const preview = {
  parameters: {
    backgrounds: { disable: true },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  },
  globalTypes: {
    theme: {
      description: 'Dark/Light mode',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true
      }
    }
  },
  globals: {
    vueMdx: {
      beforeVueAppMount(app) {
        app.use(vuetify)
      }
    }
  },
  decorators: [withVuetify]
}

export default preview
