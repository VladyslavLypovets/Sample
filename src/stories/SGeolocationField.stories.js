import SGeolocationField from "@/components/SGeolocationField.vue"
import SGeolocationFieldDefault from "./examples/SGeolocationField-default.vue?raw"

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
  name: 'Default',
  args: {
    modelValue: ''
  },
  parameters: {
    docs: { source: { code: SGeolocationFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}