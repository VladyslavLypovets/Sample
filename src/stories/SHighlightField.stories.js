import SHighlightFieldTextFieldExample from './examples/SHighlightField-TextFieldExample.vue'
import SHighlightFieldTextFieldCode from './examples/SHighlightField-TextFieldCode.vue?raw'
import SHighlightFieldSelectExample from './examples/SHighlightField-SelectExample.vue'
import SHighlightFieldSelectCode from './examples/SHighlightField-SelectCode.vue?raw'
import SHighlightFieldTextAreaExample from './examples/SHighlightField-TextAreaExample.vue'
import SHighlightFieldTextAreaCode from './examples/SHighlightField-TextAreaCode.vue?raw'

export default {
  title: 'SLON/INPUTS/s-highlight-field',
  component: SHighlightFieldTextFieldExample,
}

export const TextField = {
  render: (args) => ({
    components: { SHighlightFieldTextFieldExample },
    setup() {
      return { args }
    },
    template: `
      <SHighlightFieldTextFieldExample></SHighlightFieldTextFieldExample>
    `
  }),
  name: 'TextField',
  parameters: {
    docs: { source: { code: SHighlightFieldTextFieldCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Select = {
  render: (args) => ({
    components: { SHighlightFieldSelectExample },
    setup() {
      return { args }
    },
    template: `
      <SHighlightFieldSelectExample></SHighlightFieldSelectExample>
    `
  }),
  name: 'Select',
  parameters: {
    docs: { source: { code: SHighlightFieldSelectCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TextArea = {
  render: (args) => ({
    components: { SHighlightFieldTextAreaExample },
    setup() {
      return { args }
    },
    template: `
      <SHighlightFieldTextAreaExample></SHighlightFieldTextAreaExample>
    `
  }),
  name: 'TextArea',
  parameters: {
    docs: { source: { code: SHighlightFieldTextAreaCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
