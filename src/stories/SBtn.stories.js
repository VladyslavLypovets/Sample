import { VBtn } from 'vuetify/lib/components/index.mjs'
import SBtnIconText from './examples/SBtn-icon-text.vue?raw'
import SBtnText from './examples/SBtn-text.vue?raw'
import SBtnIcon from './examples/SBtn-icon.vue?raw'

export default {
  title: 'SLON/BUTTONS/s-btn',
  component: VBtn
}

export const IconText = {
  render: (args) => ({
    components: { VBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn2 prepend-icon="mdi-elephant">Кнопка з іконкою</s-btn2>
        <s-btn2 prepend-icon="mdi-elephant" color="primary">Кнопка з іконкою</s-btn2>
        <s-btn2 prepend-icon="mdi-elephant" color="success">Кнопка з іконкою</s-btn2>
        <s-btn2 prepend-icon="mdi-elephant" color="warning">Кнопка з іконкою</s-btn2>
        <s-btn2 prepend-icon="mdi-elephant" color="error">Кнопка з іконкою</s-btn2>
      </div>
    `
  }),
  name: 'Icon & Text',
  args: {
    default: 'Кнопка з іконкою',
    prependIcon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Text = {
  render: (args) => ({
    components: { VBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn2>Текстова кнопка</s-btn2>
        <s-btn2 color="primary">Текстова кнопка</s-btn2>
        <s-btn2 color="success">Текстова кнопка</s-btn2>
        <s-btn2 color="warning">Текстова кнопка</s-btn2>
        <s-btn2 color="error">Текстова кнопка</s-btn2>
      </div>
    `
  }),
  name: 'Text',
  args: {
    default: 'Текстова кнопка'
  },
  parameters: {
    docs: { source: { code: SBtnText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Icon = {
  render: (args) => ({
    components: { VBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn2 icon="mdi-elephant" />
        <s-btn2 icon="mdi-elephant" color="primary" />
        <s-btn2 icon="mdi-elephant" color="success" />
        <s-btn2 icon="mdi-elephant" color="warning" />
        <s-btn2 icon="mdi-elephant" color="error" />
      </div>
    `
  }),
  name: 'Icon',
  args: {
    icon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}