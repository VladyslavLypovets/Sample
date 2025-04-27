import PageToolbar from "./examples/PageToolbar.vue"
import PageToolbarExample from "./examples/PageToolbar.vue?raw"

export default {
  title: 'SLON/EXAMPLES/page-toolbar',
  component: PageToolbar,
  subcomponents: {}
}

export const Default = {
  render: (args) => ({
    components: { PageToolbar },
    setup() {
      return { args, PageToolbar }
    },
    template: `
      <page-toolbar />
    `
  }),
  name: 'Page Toolbar',
  parameters: {
    docs: { source: { code: PageToolbarExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}