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
            <div class="d-flex align-center">
                <s-btn icon="mdi-share-variant-outline" @click="share({text: model})" />
                <v-textarea
                    label="Приклад"
                    v-model="model"
                ></v-textarea>
            </div>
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

        Приклади виклику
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
      return { args, copy, model, message }
    },
    template: `
        <div class="d-flex align-center">
            <s-btn icon="mdi-content-copy" @click="copy(model, message)" />
            <v-textarea
                label="Приклад"
                v-model="model"
            ></v-textarea>
        </div>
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

        Приклад виклику
        copy('текст', 'повідомлення про успіх')
    `, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PasteExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const model = ref('')
            async function paste() {
                model.value = await navigator.clipboard.readText()
            }
            return { args, paste, model }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-briefcase-download-outline" @click="paste()" />
                <v-textarea
                    label="Приклад"
                    v-model="model"
                ></v-textarea>
            </div>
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

        Приклад виклику
        paste()
      `, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}