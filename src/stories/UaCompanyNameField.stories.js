import UaCompanyNameField from '@/components/UaCompanyNameField.vue'

export default {
  title: 'SLON/INPUTS/ua-company-name-field',
  component: UaCompanyNameField
}

export const Default = {
  render: (args) => ({
    components: { UaCompanyNameField },
    setup() {
      return { args }
    },
    template: `
      <ua-company-name-field v-bind="args" />
    `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: '',
    maxWidth: '40ch'
  },
  parameters: {
    //docs: { source: { code: SEmailFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Default,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
