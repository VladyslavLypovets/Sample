import { inject, ref } from 'vue'
import {VTextField, VIcon} from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/FUNCTIONS/actions',
  subcomponents: [VTextField, VIcon]
}

export const CopyExample = {
  render: (args) => ({
    setup() {
        const notify = inject('notify')
        const text = 'Lorem ipsum dolor sit amet.'
        const message = 'Текст скопійовано'
        function copy(text, message) {
            navigator.clipboard.writeText(text).then(() => {
                notify({
                    text: message,
                    color: 'primary',
                    timeout: 1500,
                    lowercase: true,
                    width: 400
                })
                })
        }
      return { args, copy, text, message }
    },
    template: `
        <p class="text-subtitle-2">{{text}}</p>
        <s-btn @click="copy(text, message)">Скопіювати текст</s-btn>
    `
  }),
  name: 'CopyExample',
  parameters: {
    docs: { source: { code: `
        <script setup>
            import {inject} from 'vue'

            const notify = inject('notify')
            const text = 'Lorem ipsum dolor sit amet.'
            const message = 'Текст скопійовано'
            function copy(text, message) {
                navigator.clipboard.writeText(text).then(() => {
                    notify({
                        text: message,
                        color: 'primary',
                        timeout: 1500,
                        lowercase: true,
                        width: 400
                    })
                })
            }
        </script>
    `, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PasteExample = {
    render: (args) => ({
        components: {VTextField, VIcon},
        setup() {
            const model = ref('')
            async function paste() {
                model.value = await navigator.clipboard.readText()
            }
            return { args, paste, model }
        },
        template: `
            <v-text-field
                label="Текст"
                type="text"
                v-model="model"
            >
                <template #append-inner>
                    <v-icon
                        @click.stop="paste"
                        icon="mdi-clipboard-arrow-down-outline"
                    />
                </template>
            </v-text-field>
        `
    }),
    name: 'PasteExample',
    parameters: {
      docs: { source: { code: `
        <script setup>
            async function paste() {
                model.value = await navigator.clipboard.readText()
            }
        </script>
      `, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const ShareExample = {
    render: (args) => ({
        components: {VTextField, VIcon},
        setup() {
            const model = ref('')
            function share({title, text, url}) {
                if (navigator.share) {
                  navigator.share({
                    title,
                    text,
                    url
                  })
                  .then(() => console.log('Успіх'))
                  .catch((err) => console.error(err));
                } else {
                  alert('Поділитися неможливо: браузер не підтримує Web Share API');
                }
            }
            return { args, share, model }
        },
        template: `
            <v-text-field
                label="Ведіть текст"
                type="text"
                v-model="model"
            >
            </v-text-field>
            <s-btn @click="share({text: model})">Поширити текст</s-btn>
        `
    }),
    name: 'ShareExample',
    parameters: {
      docs: { source: { code: `
        <script setup>
            function share({title, text, url}) {
                if (navigator.share) {
                  navigator.share({
                    title,
                    text,
                    url
                  })
                  .then(() => console.log('Успіх'))
                  .catch((err) => console.error(err));
                } else {
                  alert('Поділитися неможливо: браузер не підтримує Web Share API');
                }
            }
        </script>
      `, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}