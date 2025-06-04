import PhoneTextParser from '@/components/PhoneTextParser.vue'
import PhoneTextParserExample from './examples/PhoneTextParser.vue?raw'
import PhoneTextParserWithExtraItems from './examples/PhoneTextParserWithExtraItems.vue'
import { VListItem, VIcon, VListItemTitle } from 'vuetify/lib/components/index.mjs'


export default {
    title: 'SLON/SERVICES/PhoneTextParser',
    component: PhoneTextParser
}

export const Example = {
    render: (args) => ({
      components: { PhoneTextParser, VListItem, VIcon, VListItemTitle },
      setup() {
        function searchStory(phone) {
          console.log(phone)
        }
        return { args, searchStory }
      },
      template: `
          <phone-text-parser v-bind="args">
          </phone-text-parser>
        `
    }),
    name: 'Example',
    args: {
        text: 'Lorem ipsum dolor +380776548234 sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.'
    },
    parameters: {
      docs: { source: { code: PhoneTextParserExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const ExampleWithTopItemsSlot = {
  render: (args) => ({
    components: { PhoneTextParser, VListItem, VIcon, VListItemTitle },
    setup() {
      function searchStory(phone) {
        console.log(phone)
      }
      return { args, searchStory }
    },
    template: `
        <phone-text-parser v-bind="args">
          <template #phone-top-items-mobile="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
              <template v-slot:prepend>
                <v-icon size="32" icon="mdi-magnify"></v-icon>
              </template>
              <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </<v-list-item>
          </template>
          <template #phone-top-items="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
              <template v-slot:prepend>
                <v-icon size="32" icon="mdi-magnify"></v-icon>
              </template>
              <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </v-list-item>
          </template>
        </phone-text-parser>
      `
  }),
  name: 'Example with extra item on top',
  args: {
      text: 'Lorem ipsum dolor +380776548234 sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.'
  },
  parameters: {
    docs: { source: { code: PhoneTextParserWithExtraItems, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}