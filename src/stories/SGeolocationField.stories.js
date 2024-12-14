import SGeolocationField from "@/components/SGeolocationField.vue"
import SGeolocationFieldCode from "./examples/SGeolocationField.vue?raw"

export default {
  title: 'SLON/INPUTS/s-geolocation-field',
  component: SGeolocationField
}

export const Default = {
  render: (args) => ({
    components: { SGeolocationField },
    setup() {
      return { args }
    },
    template: `
      <s-geolocation-field v-bind="args" />
    `
  }),
  name: 'Example',
  args: {
    modelValue: ''
  },
  parameters: {
    docs: { source: { code: SGeolocationFieldCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}