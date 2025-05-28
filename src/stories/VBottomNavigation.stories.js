import { VBtn, VBtnGroup, VBottomNavigation, VTooltip, VContainer, VIcon, VDivider } from 'vuetify/lib/components/index.mjs'
import VBottomNavigationOneButton from './examples/VBottomNavigation-oneButton.vue?raw'
import VBottomNavigationTwoButtons from './examples/VBottomNavigation-twoButtons.vue?raw'
import VBottomNavigationThreeButtons from './examples/VBottomNavigation-threeButtons.vue?raw'

export default {
  title: 'SLON/NAVIGATION/v-bottom-navigation',
  component: VBottomNavigation,
  subcomponents: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VDivider }
}

export const OneButton = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VBottomNavigation, VDivider },
    setup() {
      return { args }
    },
    template: `
      <v-bottom-navigation>

          <v-btn value="first" :active="false" class="max-width-100">
            <v-icon>mdi-numeric-1-circle-outline</v-icon>
          </v-btn>
           
      </v-bottom-navigation>
      
    `
  }),
  name: '1 Button',
  parameters: {
    docs: { source: { code: VBottomNavigationOneButton, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const TwoButtons = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VBottomNavigation, VDivider },
    setup() {
      return { args }
    },
    template: `
      <v-bottom-navigation>

          <v-btn value="first" :active="false">
            <v-icon>mdi-numeric-1-circle-outline</v-icon>
          </v-btn>

          <v-divider vertical/>

          <v-btn value="second" :active="false">
            <v-icon>mdi-numeric-2-circle-outline</v-icon>
          </v-btn>
          
      </v-bottom-navigation>
      
    `
  }),
  name: '2 Buttons',
  parameters: {
    docs: { source: { code: VBottomNavigationTwoButtons, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const ThreeButtons = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VBottomNavigation, VDivider },
    setup() {
      return { args }
    },
    template: `
      <v-bottom-navigation>

          <v-btn value="first" :active="false">
            <v-icon>mdi-numeric-1-circle-outline</v-icon>
          </v-btn>

          <v-divider vertical/>

          <v-btn value="second" :active="false">
            <v-icon>mdi-numeric-2-circle-outline</v-icon>
          </v-btn>

          <v-divider vertical/>

          <v-btn value="third" :active="false">
            <v-icon>mdi-numeric-3-circle-outline</v-icon>
          </v-btn>

      </v-bottom-navigation>
      
    `
  }),
  name: '3 Buttons',
  parameters: {
    docs: { source: { code: VBottomNavigationThreeButtons, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}





