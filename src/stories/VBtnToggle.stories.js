import { VBtnToggle, VBtn, VTooltip } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'
import VBtnToggleIconText from './examples/VBtnToggle-icon-text.vue?raw'
import VBtnToggleText from './examples/VBtnToggle-text.vue?raw'
import VBtnToggleIcon from './examples/VBtnToggle-icon.vue?raw'

export default {
  title: 'SLON/BUTTONS/v-btn-toggle',
  component: VBtnToggle
}

export const IconText = {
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
  name: 'Icon & Text',
  parameters: {
    docs: { source: { code: VBtnToggleIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Text = {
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
  name: 'Text',
  parameters: {
    docs: { source: { code: VBtnToggleText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Icon = {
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
  name: 'Icon',
  parameters: {
    docs: { source: { code: VBtnToggleIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}