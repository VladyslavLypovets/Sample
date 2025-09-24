import {
  trimExtraSpacesAndLines,
  removeExtraSpaces,
  normalizeQuotes,
  normalizeApostrophes,
  replaceDashesInWords,
  replaceSimilarChars,
  fixSpaces,
  normalizePhones,
  splitConsecutivePhoneNumbers
} from '@/utils/cleanText'
import {ref} from 'vue'
import TrimExtraSpacesAndLinesExample from './examples/TrimExtraSpacesAndLinesExample.vue?raw'
import RemoveExtraSpacesCodeExample from './examples/RemoveExtraSpacesCodeExample.vue?raw'
import { VTextarea } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/FUNCTIONS/cleanText',
  subcomponents: {VTextarea}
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
            rows="8"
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

export const NormalizeQuotesCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = normalizeQuotes(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="72ch"
            rows="5"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'normalizeQuotes',
  args: {
    text: `Він сказав: "Це тестовий текст" і додав: 'Перевірка лапок'
„Німецькі лапки“ та “американські” не відповідають нашим стандартам
Книга містить ''цитати'' з різними форматами лапок, наприклад «основний»
Це "змішаний" випадок: ‘одинарні’, „різні“ лапки
`
  },
  parameters: {
    docs: { source: { code: 'normalizeQuotes(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const FixSpacesCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = fixSpaces(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="72ch"
            rows="5"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'fixSpaces',
  args: {
    text: `Це речення ( з зайвими пробілами ) ,і кома без пробілу після
Він сказав » привіт » .А потім пішов
Помилки тут :не лише один ;а багато !
Список ( яблуко , груша ;апельсин ) :все » неправильно

`
  },
  parameters: {
    docs: { source: { code: 'fixSpaces(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const NormalizeApostrophesCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = normalizeApostrophes(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="40ch"
            rows="7"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'normalizeApostrophes',
  args: {
    text: `Це текст з різними апострофами:
зʼєднання
п‘ять
обʼєкт
в'їзд
кілька' хвилин
`
  },
  parameters: {
    docs: { source: { code: 'normalizeApostrophes(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ReplaceDashesInWordsCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = replaceDashesInWords(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="56ch"
            rows="6"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'replaceDashesInWords',
  args: {
    text: `Слово‑з‑тире — а це окремий випадок.
HTML‑CSS, 1990‑ті, південно‑західний.
Текст з різними — тире, але слово–начебто залишиться.
Довге―слово, але не між словами ― ось так.
Французький‑мова, пісня‑хіт — а це вже інше.
`
  },
  parameters: {
    docs: { source: { code: 'replaceDashesInWords(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ReplaceSimilarCharsCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = replaceSimilarChars(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="48ch"
            rows="5"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'replaceSimilarChars',
  args: {
    text: `Cлава Yкрaїні! Герoям слава! 
Ми пeреможемо, бо нe мoжемo інакше.
Наша країна — це Kpaїна сильних,
і жoднa Pашa нe зупинить нaш рух уперед!`
  },
  parameters: {
    docs: { source: {
      code: `replaceSimilarChars(text) - latin to cyrillic
      replaceSimilarChars(text, 'toLatin') - cyrillic to latin
      replaceSimilarChars(text, 'auto') - latin to cyrillic
      `,
      format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const NormalizePhonesCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = normalizePhones(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="52ch"
            rows="10"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'normalizePhones',
  args: {
    text: `Lorem ipsum dolor 380991112233 , sit amet 
consectetur 0991112244 adipisicing elit. Itaque eos 
ab 38(066)11-12-255 vitae dolorem. Aperiam autem eaque facere, 
ab rerum doloribus.
0667453932 8050-323-22-11
Lorem ipsum dolor 099 444 22 11 , sit amet 
consectetur 099-666-33-55 adipisicing elit. 
Itaque eos ab 38(099)888-5-577 vitae dolorem. 
+380440001100 Aperiam autem eaque facere, 
ab rerum 80993339944 doloribus.
Lorem ipsum dolor sit amet, consectetur 
adipiscing elit, sed do eiusmod tempor incididunt 
ut labore et dolore magna aliqua. Ut enim ad 
minim +38 077 555 11 22 veniam, quis nostrud 
exercitation ullamco laboris nisi ut aliquip ex 
ea 577 555 11 33 commodo consequat. Duis 777 11 22 aute 
irure dolor in reprehenderit in voluptate velit esse 
cillum 777 11 22 +38 099 dolore eu fugiat nulla pariatur. 
Excepteur +38 099 994 02 0 sint occaecat cupidatat non 
proident, sunt in culpa +38 099 +38 099 11 44 qui 
officia deserunt mollit anim id est laborum.
`
  },
  parameters: {
    docs: { source: { code: 'normalizePhones(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const splitConsecutivePhoneNumbersCode = {
  render: (args) => ({
    components: {VTextarea},
    setup() {
        const text = ref(args.text)
        function btnClickHandle() {
            text.value = splitConsecutivePhoneNumbers(text.value)
        }

        return { args, text, btnClickHandle }
    },
    template: `
    <div class="d-flex align-center">
        <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
        <v-textarea
            v-model="text"
            label="Приклад"
            max-width="52ch"
            rows="9"
        >
        </v-textarea>
    </div>
    `
  }),
  name: 'splitConsecutivePhoneNumbers',
  args: {
    text: `Lorem ipsum dolor +380776548234 +380506674321
+380776548234 some text +380506674321
dolorem. Aperiam
+380663232232 +380678161012
+380663232182, +380668434123
+380663232932
`
  },
  parameters: {
    docs: { source: { code: 'normalizePhones(text)', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


