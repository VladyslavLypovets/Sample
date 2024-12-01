import SBtn from '@/components/SBtn.vue'
import { VToolbar, VDivider, VTooltip } from 'vuetify/lib/components/index.mjs'
import SBtnDefaultIconText from './examples/SBtn-default-icon-text.vue?raw'
import SBtnDefaultText from './examples/SBtn-default-text.vue?raw'
import SBtnDefaultIcon from './examples/SBtn-default-icon.vue?raw'

export default {
  title: 'SLON/BUTTONS/s-btn',
  component: SBtn
}

export const DefaultIconText = {
  render: (args) => ({
    components: { SBtn },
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
  name: 'Default (text & icon)',
  args: {
    default: 'Кнопка з іконкою',
    prependIcon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultText = {
  render: (args) => ({
    components: { SBtn },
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
  name: 'Default (text)',
  args: {
    default: 'Текстова кнопка'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultIcon = {
  render: (args) => ({
    components: { SBtn },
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
  name: 'Default (icon)',
  args: {
    icon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}