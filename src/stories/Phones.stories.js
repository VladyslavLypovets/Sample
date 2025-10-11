import {
    normalizePhones,
    splitConsecutivePhones,
    getPhones
} from '@/utils/phones'
import {ref} from 'vue'
import { VTextarea } from 'vuetify/lib/components/index.mjs'

export default {
    title: 'SLON/FUNCTIONS/phones',
    subcomponents: {VTextarea}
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
              max-width="64ch"
              rows="12"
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
  
export const splitConsecutivePhonesCode = {
    render: (args) => ({
      components: {VTextarea},
      setup() {
          const text = ref(args.text)
          function btnClickHandle() {
              text.value = splitConsecutivePhones(text.value)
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
    name: 'splitConsecutivePhones',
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
      docs: { source: { code: 'splitConsecutivePhones(text)', format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const getPhonesCode = {
    render: (args) => ({
      components: {VTextarea},
      setup() {
          const text = ref(args.text)
          function btnClickHandle() {
              text.value = JSON.stringify(getPhones(text.value))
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
    name: 'getPhones',
    args: {
      text: `Lorem ipsum dolor 380991112233 , sit amet consectetur 0991112244 adipisicing
elit. Itaque eos ab 38(066)11-12-255 vit (066)1112255 ae 380661112255 dolorem.
Aperiam autem eaque facere, ab rerum doloribus.
Lorem ipsum dolor 099 444 22 11 , sit amet consectetur 099-666-33-55 adipisicing
elit. Itaque eos ab 38(099)888-5-577 vitae dolorem. +380440001100 Aperiam autem
eaque facere, ab rerum 80993339944 doloribus.
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
labore et dolore magna aliqua. Ut enim ad minim +28 077 555 11 22 veniam, quis nostrud
exercitation ullamcolaboris nisi ut aliquip ex ea 577 555 11 33 commodo consequat.
Duis 777 11 22 aute irure dolor in reprehenderit in voluptate velit esse cillum 777 11 22 +38 099
dolore eu fugiat nulla pariatur. Excepteur +38 099 994 02 0 sint occaecat cupidatat non proident,
sunt in culpa +38 099 +38 099 11 44 qui officia deserunt mollit anim id est laborum.

  `
    },
    parameters: {
      docs: { source: { code: 'getPhones(text)', format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}