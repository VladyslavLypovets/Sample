import { ref } from 'vue'
import SSnackbarQueue from '@/components/SSnackbarQueue.vue'
import NotifyDefault from './examples/Notify-default.vue?raw'
import NotifyMultiLanguage from './examples/Notify-multi-language.vue?raw'
import { VBtn } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'

export default {
  title: 'SLON/SERVICES/Notify',
  component: SSnackbarQueue,
  subcomponents: { SBtn }
}

export const Default = {
  render: (args) => ({
    components: { SSnackbarQueue, SBtn },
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
        <s-btn @click="sendMessage" prepend-icon="mdi-message" width="220">Сповіщення</s-btn>
        <SSnackbarQueue v-model="messages" />
      `
  }),
  name: 'Default',
  args: {
    text: 'Текстове сповіщення',
    color: 'primary',
    timeout: 4000,
    lowercase: true,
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
  name: 'Default Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const MultiLanguage = {
  render: (args) => ({
    components: { SSnackbarQueue, SBtn },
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
        <s-btn @click="sendMessage" prepend-icon="mdi-forum" color="warning" width="260">Мульти-сповіщення</s-btn>
        <SSnackbarQueue v-model="messages" />
      `
  }),
  name: 'MultiMessage',
  args: {
    ua: 'Сповіщення українською мовою',
    ru: 'Оповещение на русском языке',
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
  name: 'MultiMessage Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
