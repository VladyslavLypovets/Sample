import SAddressField from "@/components/SAddressField.vue"

export default {
  title: 'SLON/INPUTS/s-address-field',
  component: SAddressField
}

export const Desktop = {
  render: (args) => ({
    components: { SAddressField },
    setup() {
      return { args }
    },
    template: `
      <s-address-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'Україна, 76018, Івано-Франківська область, Івано-Франківськ, Вулиця ЄВГЕНА КОНОВАЛЬЦЯ, будинок 132',
    maxWidth: '100%'
  },
  parameters: {
    docs: { source: { code: '', format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}