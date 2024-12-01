import { VBtn } from 'vuetify/lib/components/index.mjs'
import FBtnIconText from './examples/FBtn-icon-text.vue?raw'
import FBtnText from './examples/FBtn-text.vue?raw'
import FBtnIcon from './examples/FBtn-icon.vue?raw'

export default {
  title: 'SLON/BUTTONS/f-btn',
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
        <f-btn prepend-icon="mdi-elephant">Кнопка з іконкою</f-btn>
        <f-btn prepend-icon="mdi-elephant" color="success">Кнопка з іконкою</f-btn>
        <f-btn prepend-icon="mdi-elephant" color="warning">Кнопка з іконкою</f-btn>
        <f-btn prepend-icon="mdi-elephant" color="error">Кнопка з іконкою</f-btn>
      </div>
    `
  }),
  name: 'Icon & Text',
  parameters: {
    docs: { source: { code: FBtnIconText, format: true, language: 'html' } },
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
        <f-btn>Текстова кнопка</f-btn>
        <f-btn color="success">Текстова кнопка</f-btn>
        <f-btn color="warning">Текстова кнопка</f-btn>
        <f-btn color="error">Текстова кнопка</f-btn>
      </div>
    `
  }),
  name: 'Text',
  parameters: {
    docs: { source: { code: FBtnText, format: true, language: 'html' } },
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
        <f-btn icon="mdi-phone" />
        <f-btn icon="mdi-phone" color="success" />
        <f-btn icon="mdi-phone" color="warning" />
        <f-btn icon="mdi-phone" color="error" />
      </div>
    `
  }),
  name: 'Icon',
  parameters: {
    docs: { source: { code: FBtnIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}