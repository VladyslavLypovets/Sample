import ScrollOnFocus from './examples/ScrollOnFocus-field.vue'
import ScrollOnFocusContainer from './examples/ScrollOnFocus-container.vue'
import ScrollOnFocusFieldCode from './examples/ScrollOnFocus-fieldCode.vue?raw'
import ScrollOnFocusContainerCode from './examples/ScrollOnFocus-containerCode.vue?raw'


export default {
  title: 'SLON/DIRECTIVES/scrollOnFocus',
  component: ScrollOnFocus
}

export const Field = {
    render: (args) => ({
      components: {
        ScrollOnFocus
      },
      setup() {
        return { args }
      },
      template: `
        <scroll-on-focus />
      `
    }),
    name: 'Field',
    parameters: {
      docs: { source: { code: ScrollOnFocusFieldCode, format: true, language: 'html' } },
      viewport: { defaultViewport: 'mobile1' }
    }
}

export const Container = {
    render: (args) => ({
      components: {
        ScrollOnFocusContainer
      },
      setup() {
        return { args }
      },
      template: `
        <scroll-on-focus-container />
      `
    }),
    name: 'Container',
    parameters: {
      docs: { source: { code: ScrollOnFocusContainerCode, format: true, language: 'html' } },
      viewport: { defaultViewport: 'mobile1' }
    }
}