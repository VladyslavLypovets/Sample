import TextParser from '@/components/TextParser.vue'
import TextParserExample from './examples/TextParser.vue?raw'
import TextParserLinksOnlyExample from './examples/TextParserLinksOnly.vue?raw'
import TextParserPhonesOnlyExample from './examples/TextParserPhonesOnly.vue?raw'
import TextParserWithExtraItems from './examples/TextParserWithExtraItems.vue'
import { VListItem, VIcon, VListItemTitle } from 'vuetify/lib/components/index.mjs'


export default {
    title: 'SLON/SERVICES/TextParser',
    component: TextParser
}

export const ExampleBoth = {
    render: (args) => ({
      components: { TextParser, VListItem, VIcon, VListItemTitle },
      setup() {
        function searchStory(phone) {
          console.log(phone)
        }
        return { args, searchStory }
      },
      template: `
          <text-parser v-bind="args">
          </text-parser>
        `
    }),
    name: 'Example (Links, Phones)',
    args: {
        text: 'Lorem ipsum dolor +380776548234 google.com sit amet https://www.google.com?test=qqqq consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. https://www.google.com/maps?q=50.41289,30.64469 Aperiam autem eaque facere, https://slonbeton.com.ua/?test=test%20word%20with%20split ab rerum doloribus.'
    },
    parameters: {
      docs: { source: { code: TextParserExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const ExamplePhonesOnly = {
  render: (args) => ({
    components: { TextParser, VListItem, VIcon, VListItemTitle },
    setup() {
      function searchStory(phone) {
        console.log(phone)
      }
      return { args, searchStory }
    },
    template: `
        <text-parser v-bind="args" :links="false">
        </text-parser>
      `
  }),
  name: 'Example Phones only',
  args: {
      text: 'Lorem ipsum dolor +380776548234 google.com sit amet https://www.google.com?test=qqqq consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. https://www.google.com/maps?q=50.41289,30.64469 Aperiam autem eaque facere, https://slonbeton.com.ua/?test=test%20word%20with%20split ab rerum doloribus.'
  },
  parameters: {
    docs: { source: { code: TextParserPhonesOnlyExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ExampleLinksOnly = {
  render: (args) => ({
    components: { TextParser, VListItem, VIcon, VListItemTitle },
    setup() {
      function searchStory(phone) {
        console.log(phone)
      }
      return { args, searchStory }
    },
    template: `
        <text-parser v-bind="args" :phones="false">
        </text-parser>
      `
  }),
  name: 'Example Links Only',
  args: {
      text: 'Lorem ipsum dolor +380776548234 google.com sit amet https://www.google.com?test=qqqq consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. https://www.google.com/maps?q=50.41289,30.64469 Aperiam autem eaque facere, https://slonbeton.com.ua/?test=test%20word%20with%20split ab rerum doloribus.'
  },
  parameters: {
    docs: { source: { code: TextParserLinksOnlyExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ExampleWithTopItemsSlot = {
  render: (args) => ({
    components: { TextParser, VListItem, VIcon, VListItemTitle },
    setup() {
      function searchStory(phone) {
        console.log(phone)
      }
      return { args, searchStory }
    },
    template: `
        <text-parser v-bind="args">
          <template #phone-top-items-mobile="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
              <template v-slot:prepend>
                <v-icon size="32" icon="mdi-magnify"></v-icon>
              </template>
              <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </v-list-item>
          </template>
          <template #phone-top-items="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
              <template v-slot:prepend>
                <v-icon size="32" icon="mdi-magnify"></v-icon>
              </template>
              <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </v-list-item>
          </template>
        </text-parser>
      `
  }),
  name: 'Example with extra item on top',
  args: {
      text: 'Lorem ipsum dolor +380776548234 sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.'
  },
  parameters: {
    docs: { source: { code: TextParserWithExtraItems, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}