import { VBtn, VList } from 'vuetify/lib/components/index.mjs'
import SBtnListCode from './examples/SBtnList.vue?raw'

export default {
  title: 'SLON/BUTTONS/s-btn-list',
  component: VBtn
}

export const Example = {
  render: (args) => ({
    components: { VBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" color="primary" />
        <s-btn icon="mdi-elephant" color="success" />
        <s-btn icon="mdi-elephant" color="warning" />
        <s-btn icon="mdi-elephant" color="error" />
      </div>
    `
  }),
  name: 'Example',
  args: {
    icon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnListCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}