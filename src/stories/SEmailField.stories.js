import SEmailField from '@/components/SEmailField.vue'
import SEmailFieldExample from './examples/SEmailField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-email-field',
  component: SEmailField
}

export const Desktop = {
  render: (args) => ({
    components: { SEmailField },
    setup() {
      return { args }
    },
    template: `
      <s-email-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'slonbeton@ukr.net',
    maxWidth: '56ch'
  },
  parameters: {
    docs: { source: { code: SEmailFieldExample, format: true, language: 'html' } },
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