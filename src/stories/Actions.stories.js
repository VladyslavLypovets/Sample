import { inject, ref } from 'vue'
import {VTextarea} from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/FUNCTIONS/actions',
  subcomponents: [VTextarea]
}

export const ShareExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const model = ref('')
            function share({title, text, url}) {
                if (navigator.share) {
                  navigator.share({
                    title,
                    text,
                    url: url ? url.startsWith('http') ? url : `https://${url}` : undefined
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
            <div class="d-flex align-center">
                <s-btn icon="mdi-share-variant-outline" @click="share({text: model})" />
                <v-textarea
                    label="Приклад share"
                    v-model="model"
                ></v-textarea>
            </div>
        `
    }),
    name: 'share',
    parameters: {
      docs: { source: { code: `
        <script setup>
            function share({title, text, url}) {
                if (navigator.share) {
                  navigator.share({
                    title,
                    text,
                    url: url ? url.startsWith('http') ? url : \`https://\${url}\` : undefined
                  })
                  .then(() => console.log('Успіх'))x
                  .catch((err) => console.error(err));
                } else {
                  alert('Поділитися неможливо: браузер не підтримує Web Share API');
                }
            }
        </script>

        //приклади виклику
        share({title: 'Google', text: 'Google - site for search', url: 'https://google.com'})
        share({title: 'John Dou', text: '+30994567382'})
      `, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const CopyExample = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const notify = inject('notify')
        const model = ref('Lorem ipsum dolor sit amet.')
        const message = 'Текст скопійовано до буферу обміну'
        function copyToClipboard(text, message) {
            navigator.clipboard.writeText(text).then(() => {
                notify({
                    text: message,
                    color: 'primary',
                    timeout: 1500,
                    lowercase: true,
                    width: 300
                })
                })
        }
      return { args, copyToClipboard, model, message }
    },
    template: `
        <div class="d-flex align-center">
            <s-btn icon="mdi-content-copy" @click="copyToClipboard(model, message)" />
            <v-textarea
                label="Приклад copy"
                v-model="model"
            ></v-textarea>
        </div>
    `
  }),
  name: 'copyToClipboard',
  parameters: {
    docs: { source: { code: `
        <script setup>
            import {inject} from 'vue'

            const notify = inject('notify')
            const text = 'Lorem ipsum dolor sit amet.'
            const message = 'ТЕКСТ скопійовано до буферу обміну'
            function copyToClipboard(text, message) {
                navigator.clipboard.writeText(text).then(() => {
                    notify({
                        text: message,
                        color: 'primary',
                        timeout: 1500,
                        lowercase: true,
                        width: 300
                    })
                })
            }
        </script>

        copyToClipboard('текст', 'повідомлення про успіх') // приклад виклику
    `, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PasteExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const model = ref('')
            async function pasteFromClipboard() {
                model.value = await navigator.clipboard.readText()
            }
            return { args, pasteFromClipboard, model }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-briefcase-download-outline" @click="pasteFromClipboard()" />
                <v-textarea
                    label="Приклад paste"
                    v-model="model"
                ></v-textarea>
            </div>
        `
    }),
    name: 'pasteFromClipboard',
    parameters: {
      docs: { source: { code: `
        <script setup>
            async function pasteFromClipboard() {
                model.value = await navigator.clipboard.readText()
            }
        </script>

        pasteFromClipboard() // приклад виклику
      `, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}