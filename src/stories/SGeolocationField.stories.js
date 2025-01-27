import SGeolocationField from "@/components/SGeolocationField.vue"
import SGeolocationFieldCode from "./examples/SGeolocationField.vue?raw"

export default {
  title: 'SLON/INPUTS/s-geolocation-field',
  component: SGeolocationField
}

export const Desktop = {
  render: (args) => ({
    components: { SGeolocationField },
    setup() {
      return { args }
    },
    template: `
      <s-geolocation-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: '50.412889, 30.644694'
  },
  parameters: {
    docs: { source: { code: SGeolocationFieldCode, format: true, language: 'html' } },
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
