import SBtnGroup from '@/components/SBtnGroup.vue'
import SBtn from '@/components/SBtn.vue'
import { VTooltip } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/BUTTONS/s-btn-group',
  component: SBtnGroup,
  subcomponents: { SBtn, VTooltip }
}

export const Default = {
  render: (args) => ({
    components: { SBtnGroup, SBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <s-btn-group class="ma-2" v-bind="args"> 
        <s-btn icon="mdi-numeric-1-circle-outline" action />
        <s-btn icon="mdi-numeric-2-circle-outline" action />
        <s-btn icon="mdi-numeric-3-circle-outline" action />
      </s-btn-group>
    `
  }),
  name: 'Default',
  args: {
    vertical: false,
    verticalDivided: false,
    horizontalDivided: false
  }
}

export const Horizontal = {
  ...Default,
  name: 'Horizontal',
  args: {
    vertical: false,
    verticalDivided: false,
    horizontalDivided: true
  }
}

export const Vertical = {
  ...Default,
  name: 'Vertical',
  args: {
    vertical: true,
    verticalDivided: true,
    horizontalDivided: false
  }
}

export const BorderHorizontal = {
  render: (args) => ({
    components: { SBtnGroup, SBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex flex-column">
      
          <s-btn-group class="border-thin ma-2" horizontal-divided> 
            <s-btn icon="mdi-numeric-1-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-2-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-3-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-s ma-2" horizontal-divided> 
            <s-btn icon="mdi-numeric-1-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-2-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-3-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-e ma-2" horizontal-divided> 
            <s-btn icon="mdi-numeric-1-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-2-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-3-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-t ma-2" horizontal-divided> 
            <s-btn icon="mdi-numeric-1-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-2-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-3-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-b ma-2" horizontal-divided> 
            <s-btn icon="mdi-numeric-1-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-2-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-numeric-3-circle-outline" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>
        </div>
      </div>
    `
  }),
  name: 'Horizontal Border',
  args: {
    class: 'border-s border-e border-t border-b ma-2',
    vertical: false,
    verticalDivided: true,
    horizontalDivided: true
  }
}

export const BorderVertical = {
  render: (args) => ({
    components: { SBtnGroup, SBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
    
        <div>
          <div class="d-flex">
            <s-btn-group class="border-thin ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-numeric-1-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-2-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-3-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-s ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-numeric-1-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-2-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-3-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-e ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-numeric-1-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-2-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-3-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-t ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-numeric-1-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-2-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-3-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-b ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-numeric-1-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-2-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-numeric-3-circle-outline" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>
          </div>  
        </div>
      </div>
    `
  }),
  name: 'Vertical Border',
  args: {
    class: 'border-s border-e border-t border-b ma-2',
    vertical: true,
    verticalDivided: true,
    horizontalDivided: false
  }
}

