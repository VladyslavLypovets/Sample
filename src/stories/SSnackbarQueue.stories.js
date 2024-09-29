import { ref } from 'vue'
import SSnackbarQueue from '@/components/SSnackbarQueue.vue'
import NotifyDefault from './examples/Notify-default.vue?raw'
import NotifyMultiLanguage from './examples/Notify-multi-language.vue?raw'
import { VBtn } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/SERVICES/Notify',
  component: SSnackbarQueue,
  subcomponents: { VBtn }
}

export const Default = {
  render: (args) => ({
    components: { SSnackbarQueue, VBtn },
    setup() {
      const messages = ref([])

      function sendMessage() {
        messages.value.push({
          text: args.text,
          color: args.color,
          timeout: args.timeout,
          lowercase: args.lowercase,
          width: args.width,
          'min-width': args['min-width'],
          'max-width': args['max-width']
        })
      }

      return { messages, sendMessage }
    },
    template: `
        <VBtn @click="sendMessage">Надіслати</VBtn>
        <SSnackbarQueue v-model="messages" />
      `
  }),
  name: 'По замовчуванню',
  args: {
    text: 'Скопійовано до буферу обміну',
    color: 'primary',
    timeout: 4000,
    lowercase: false,
    width: undefined,
    'min-width': undefined,
    'max-width': undefined
  },
  argTypes: {
    width: {
      type: 'number'
    },
    'min-width': {
      type: 'number'
    },
    'max-width': {
      type: 'number'
    }
  },
  parameters: {
    docs: { source: { code: NotifyDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Default,
  name: 'По замовчування мобільний',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const MultiLanguage = {
  render: (args) => ({
    components: { SSnackbarQueue, VBtn },
    setup() {
      const messages = ref([])

      function sendMessage() {
        messages.value.push({
          ua: args.ua,
          ru: args.ru,
          color: args.color,
          timeout: args.timeout,
          lowercase: args.lowercase,
          width: args.width,
          'min-width': args['min-width'],
          'max-width': args['max-width']
        })
      }

      return { messages, sendMessage }
    },
    template: `
        <VBtn @click="sendMessage">Надіслати</VBtn>
        <SSnackbarQueue v-model="messages" />
      `
  }),
  name: 'Багатомовне',
  args: {
    ua: 'Повідомлення українською мовою',
    ru: 'Сообщение на русском языке',
    color: 'warning',
    timeout: 4000,
    lowercase: false,
    width: undefined,
    'min-width': undefined,
    'max-width': undefined
  },
  argTypes: {
    width: {
      type: 'number'
    },
    'min-width': {
      type: 'number'
    },
    'max-width': {
      type: 'number'
    }
  },
  parameters: {
    docs: { source: { code: NotifyMultiLanguage, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const MultiLanguageMobile = {
  ...MultiLanguage,
  name: 'Багатомовне мобільний',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
