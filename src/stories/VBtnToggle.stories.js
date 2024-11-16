import { VBtnToggle, VBtn, VTooltip } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'
import VBtnToggleDefaultIconText from './examples/VBtnToggle-default-icon-text.vue?raw'
import VBtnToggleDefaultText from './examples/VBtnToggle-default-text.vue?raw'
import VBtnToggleDefaultIcon from './examples/VBtnToggle-default-icon.vue?raw'

export default {
  title: 'SLON/BUTTONS/v-btn-toggle',
  component: VBtnToggle
}

export const DefaultIconText = {
  render: (args) => ({
    components: { VBtnToggle, VBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
     <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <v-btn-toggle>
          <v-btn prepend-icon="mdi-elephant">Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
        <v-btn-toggle color="primary">
          <v-btn prepend-icon="mdi-elephant">Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
        <v-btn-toggle color="warning">
          <v-btn prepend-icon="mdi-elephant">Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
        <v-btn-toggle color="error">
          <v-btn prepend-icon="mdi-elephant">Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
      </div>
    `
  }),
  name: 'Default (icon & text)',
  parameters: {
    docs: { source: { code: VBtnToggleDefaultIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultText = {
  render: (args) => ({
    components: { VBtnToggle, VBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <v-btn-toggle>
          <v-btn>Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
        <v-btn-toggle color="primary">
          <v-btn>Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
               <v-btn-toggle color="warning">
          <v-btn>Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
        <v-btn-toggle color="error">
          <v-btn>Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
        </v-btn-toggle>
      </div>
    `
  }),
  name: 'Default (text)',
  parameters: {
    docs: { source: { code: VBtnToggleDefaultText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultIcon = {
  render: (args) => ({
    components: { VBtnToggle, VBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        
      <v-btn-toggle>
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="primary">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="warning">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="error">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      </div>
    `
  }),
  name: 'Default (icon)',
  parameters: {
    docs: { source: { code: VBtnToggleDefaultIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}