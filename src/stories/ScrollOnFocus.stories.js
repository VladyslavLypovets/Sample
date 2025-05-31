import ScrollOnFocus from './examples/ScrollOnFocus.vue'
import ScrollOnFocusCode from './examples/ScrollOnFocusCode.vue?raw'


export default {
  title: 'SLON/DIRECTIVES/scrollOnFocus',
  component: ScrollOnFocus
}

export const Example = {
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
    name: 'Mobile',
    parameters: {
      docs: { source: { code: ScrollOnFocusCode, format: true, language: 'html' } },
      viewport: { defaultViewport: 'mobile1' }
    }
}