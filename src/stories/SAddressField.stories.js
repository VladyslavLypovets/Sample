import SAddressField from "@/components/SAddressField.vue"
import SAddressFieldDefault from './examples/SAddressField.vue?raw'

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
      <s-address-field v-bind="args" max-width="64ch" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'Україна, 21021, Вінницька область, місто Вінниця, ВУЛИЦЯ В.ПОРИКА, будинок 8',
    maxWidth: '100%'
  },
  parameters: {
    docs: { source: { code: SAddressFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}