import { trimExtraSpacesAndLines, removeExtraSpaces } from '@/utils/cleanText'
import {ref} from 'vue'
import TrimExtraSpacesAndLinesExample from './examples/TrimExtraSpacesAndLinesExample.vue?raw'
import RemoveExtraSpacesCodeExample from './examples/RemoveExtraSpacesCodeExample.vue?raw'
import { VTextarea } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/FUNCTIONS/cleanText',
  subcomponents: {VTextarea}
}

export const TrimExtraSpacesAndLinesCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = trimExtraSpacesAndLines(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="50ch"
            rows="10"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'trimExtraSpacesAndLines',
  args: {
    text: `
приклад очистки тексту    

         від зайвих пробілів та переносів строки     
    

    натисни на пилосмок   
               
      
    `
  },
  parameters: {
    docs: { source: { code: TrimExtraSpacesAndLinesExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const RemoveExtraSpacesCode = {
    render: (args) => ({
      components: {VTextarea},
      setup() {
          const text = ref(args.text)
          function btnClickHandle() {
              text.value = removeExtraSpaces(text.value)
          }
  
          return { args, text, btnClickHandle }
      },
      template: `
      <div class="d-flex align-center">
          <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
          <v-textarea
              v-model="text"
              label="Приклад"
              max-width="50ch"
              rows="10"
          >
          </v-textarea>
      </div>
      `
    }),
    name: 'removeExtraSpaces',
    args: {
      text: `
      приклад       очистки тексту    
      
               від       зайвих  та задубльованих   пробілів     
          
      
          натисни   на    пилосмок   
                     
            
          `
    },
    parameters: {
      docs: { source: { code: RemoveExtraSpacesCodeExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
  }