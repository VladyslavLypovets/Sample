import { VTextField } from 'vuetify/lib/components/index.mjs'
import { genUniqueFieldName } from '@/utils/genUniqueFieldName'

export default {
    title: 'SLON/FUNCTIONS/genUniqueFieldName',
    component: VTextField
}

export const Example = {
    render: (args) => ({
      components: { VTextField },
      setup() {
        const uniqName = genUniqueFieldName('prefix')
        return { args, uniqName }
      },
      template: `
        <v-text-field
          label="Поле з унікальним іменем"
          :name="uniqName"
        >
        </v-text-field>
        generated name: {{ uniqName }}
      `
    }),
    name: 'Example',
    parameters: {
      docs: { source: { code: `<v-text-field :name="genUniqueFieldName('prefix')"></v-text-field>`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
  }