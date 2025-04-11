import { removeEmojis, replaceEmojis } from '@/utils/emojis'
import EmojisRemove from './examples/EmojisRemove.vue?raw'
import EmojisReplace from './examples/EmojisReplace.vue?raw'
import { VTextarea } from 'vuetify/lib/components/index.mjs'
import {ref} from 'vue'

export default {
  title: 'SLON/FUNCTIONS/emojis',
  subcomponents: {VTextarea}
}

export const EmojisRemoveExample = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
      const text = ref(args.text)
      function btnClickHandle() {
          text.value = removeEmojis(text.value)
      }
      return { text, btnClickHandle }
    },
    template: `
      <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="50ch"
            rows="7"
        >
        </v-textarea>
      </div>
    `
  }),
  name: 'RemoveEmojis',
  args: {
    text: `Привіт! 😊😊😊 Це тестовий текст з використанням emoji 🚀.
 Ми перевіряємо, як працює функція по видаленню emoji з текста 🔥🚀☀️🍕🎉😍💡📅✈️⚽🐱❤️😂🔥`
  },
  parameters: {
    docs: { source: { code: EmojisRemove, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const EmojisReplaceExample = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
      const text = ref(args.text)
      const replacement = ref(args.replacement)
      function btnClickHandle() {
          text.value = replaceEmojis(args.text, args.replacement)
      }
      return { text, btnClickHandle }
    },
    template: `
      <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="50ch"
            rows="7"
        >
        </v-textarea>
      </div>
    `
  }),
  name: 'ReplaceEmojis',
  args: {
    replacement: {
      '🚀': 'ракета',
      '🔥': 'ВОГОНЬ',
      '☀': 'Сонце️',
      '⚽': 'Футбольний Мяч'
    },
    text: `Привіт! 😊😊😊 \n Це 🚀, а це 🔥, а це ☀️, а це ⚽!`
  },
  parameters: {
    docs: { source: { code: EmojisReplace, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
