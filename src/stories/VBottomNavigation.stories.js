import { VBtn, VBtnGroup, VBottomNavigation, VTooltip, VContainer, VIcon, VDivider } from 'vuetify/lib/components/index.mjs'
import VBottomNavigationHorizontal from './examples/VBottomNavigation-threeButtons.vue?raw'

export default {
  title: 'SLON/NAVIGATION/v-bottom-navigation',
  component: VBottomNavigation,
  subcomponents: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VDivider }
}

export const ThreeButtons = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VBottomNavigation },
    setup() {
      return { args }
    },
    template: `
    <!-- горизонтальна група кнопок (висота регулюється у контейнері) -->
    <v-container height="300">
      <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
      <v-btn-group divided class="fill-height">

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-1-circle-outline" class="fill-height"></s-btn>
          </template>
          <span>Підказка 1</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-2-circle-outline" class="fill-height"></s-btn>
          </template>
          <span>Підказка 2</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-3-circle-outline" class="fill-height"></s-btn>
          </template>
          <span>Підказка 3</span>
        </v-tooltip>
        
      </v-btn-group>
    </v-container>
    `
  }),
  name: '3 Buttons',
  parameters: {
    docs: { source: { code: VBottomNavigationHorizontal, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}





