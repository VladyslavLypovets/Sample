import { cleanText } from '@/utils/cleanText'
import {ref} from 'vue'
import CleanTextExampleCode from './examples/CleanTextExample.vue?raw'
import { VTextarea, VBtn } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/FUNCTIONS/cleanText',
  subcomponents: {VTextarea, VBtn}
}

export const CleanTextExample = {
  render: (args) => ({
    components: {VTextarea, VBtn},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = cleanText(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <v-btn icon="mdi-vacuum" variant="plain" class="mr-4" @click="btnClickHandle"></v-btn>
        <v-textarea
            v-model="text"
            rows="10"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'CleatTextExample',
  args: {
    text: `
Lorem ipsum dolor sit amet,    

   Lorem ipsum dolor sit amet,     
    
Lorem ipsum dolor sit amet,
    
    


    `
  },
  parameters: {
    docs: { source: { code: CleanTextExampleCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
