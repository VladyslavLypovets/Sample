import PhoneTextParser from '@/components/PhoneTextParser.vue'
import PhoneTextParserExample from './examples/PhoneTextParser.vue?raw'

export default {
    title: 'SLON/SERVICES/PhoneTextParser',
    component: PhoneTextParser
}

export const Example = {
    render: (args) => ({
      components: { PhoneTextParser },
      setup() {
        return { args }
      },
      template: `
          <PhoneTextParser v-bind="args" />
        `
    }),
    name: 'Example',
    args: {
        text: 'Lorem ipsum dolor +380776548234, sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.'
    },
    parameters: {
      docs: { source: { code: PhoneTextParserExample, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}