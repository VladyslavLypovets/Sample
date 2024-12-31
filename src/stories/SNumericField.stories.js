import SNumericField from '@/components/SNumericField.vue'
import SNumericFieldExample from './examples/SNumericField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-numeric-field',
  component: SNumericField
}

export const Desktop = {
  render: (args) => ({
    components: { SNumericField },
    setup() {
      return { args }
    },
    template: `
      <s-numeric-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: '0123456789',
    maxWidth: '18ch',
    maxLength: 12,
    prependInnerIcon: 'mdi-numeric',
    minLength: 8
  },
  parameters: {
    docs: { source: { code: SNumericFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
