import SSearchField from "@/components/SSearchField.vue"
import SSearchFieldExample from "./examples/SSearchField.vue?raw"

export default {
  title: 'SLON/INPUTS/s-search-field',
  component: SSearchField,
}

export const Default = {
  render: (args) => ({
    components: { SSearchField },
    setup() {
      return { args }
    },
    template: `
      <s-search-field v-bind="args" />
    `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: 'пошук',
  },
  parameters: {
    docs: { source: { code: SSearchFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}