import { withVuetify } from './withVuetify.js'
import vuetify from '../src/plugins/vuetify.js'
import { DEFAULT_VIEWPORT, MINIMAL_VIEWPORTS } from '@storybook/addon-viewport'

MINIMAL_VIEWPORTS.responsive = {
  name: 'Responsive',
  styles: {
    width: '100%',
    height: '100%'
  },
  type: 'desktop'
}

const preview = {
  parameters: {
    backgrounds: { disable: true },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    viewport: {
      viewports: {
        ...MINIMAL_VIEWPORTS
      },
      defaultViewport: DEFAULT_VIEWPORT
    },
    options: {
      storySort: {
        order: ['SLON', ['OVERVIEW', ['Stack', 'Instruction', 'Layout', 'ComponentsImport'], 'STYLES', ['Text', 'Colors', 'UtilityClasses'], 'SERVICES', ['ConfirmDialog', 'Notify', 'PlayAudio'], 'FUNCTIONS', ['actions', 'cleanText', 'phones', 'emojis', 'time', 'date', 'keywordChecker', 'highlightHtml'], 'DIRECTIVES', ['scrollOnFocus'], 'BUTTONS', ['s-btn', 'f-btn', 'v-btn-toggle', 's-btn-list', 'absolute-btn', 'v-btn-group', 'v-fab', 'v-speed-dial'], 'INPUTS', ['v-text-field', 'v-textarea', 'v-messages', 'v-select', 'multi-select', 'v-combobox', 'multi-combobox', 's-combobox', 's-time-field', 's-date-field', 's-number-input', 's-numeric-field', 's-phone-field', 's-phone-toolbox', 's-lead-name-field', 's-email-field', 's-site-field', 's-search-field', 'ua-company-name-field', 's-geolocation-field', 's-address-field', 's-building-field', 's-highlight-field', 's-password-field', '', '', '', ''], 'WRAPPERS', ['s-form', 'v-tooltip'], 'MENUS & LISTS', ['v-list', 'nested-menu', 's-bottom-menu', 'аbsolute-menu'], 'NAVIGATION', ['v-tabs', 's-tab'], 'CONTROLS', ['v-switch', 'v-radio-group', 'v-radio', 'v-checkbox', 'v-rating', 'language-switch'], 'DISPLAY', ['s-chips', 'v-badge', 'v-icon'], 'WIDGETS', ['exchange-rates', 'weather', 'EXAMPLES', ['clientProfile', 'leadProfile']]]]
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
  initialGlobals: {
    vueMdx: {
      beforeVueAppMount(app) {
        app.use(vuetify)
      }
    }
  },
  decorators: [withVuetify]
}

export default preview
