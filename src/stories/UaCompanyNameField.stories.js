import UaCompanyNameField from '@/components/UaCompanyNameField.vue'
import UaCompanyNameFieldCode from './examples/UaCompanyNameField.vue?raw'

export default {
  title: 'SLON/INPUTS/ua-company-name-field',
  component: UaCompanyNameField
}

export const Desktop = {
  render: (args) => ({
    components: { UaCompanyNameField },
    setup() {
      return { args }
    },
    template: `
      <ua-company-name-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'Товариство З Обмеженою Відповідальністю "СЛОН БЕТОН"',
    maxWidth: '50ch'
  },
  parameters: {
    docs: { source: { code: UaCompanyNameFieldCode, format: true, language: 'html' } },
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
