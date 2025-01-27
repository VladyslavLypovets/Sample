import SSiteField from '@/components/SSiteField.vue'
import SSiteFieldDefault from './examples/SSiteField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-site-field',
  component: SSiteField
}

export const Desktop = {
  render: (args) => ({
    components: { SSiteField },
    setup() {
      return { args }
    },
    template: `
      <s-site-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'https://slonbeton.com.ua'
  },
  parameters: {
    docs: { source: { code: SSiteFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
