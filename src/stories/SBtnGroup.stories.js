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
        <s-btn icon="mdi-calculator" action />
        <s-btn icon="mdi-submarine" action />
        <s-btn icon="mdi-cog" action />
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
  name: 'Горизонтально',
  args: {
    vertical: false,
    verticalDivided: false,
    horizontalDivided: true
  }
}

export const Vertical = {
  ...Default,
  name: 'Вертикально',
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
        <s-btn-group v-bind="args"> 
          <s-btn icon="mdi-calculator" action>
            <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
          </s-btn>
          <s-btn icon="mdi-submarine" action>
            <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
          </s-btn>
          <s-btn icon="mdi-cog" action>
            <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
          </s-btn>
        </s-btn-group>

        <div class="d-flex flex-column">
          <div class="mt-4 text-h5">Приклади горизонтальні border</div>

          <s-btn-group class="border-thin ma-2" horizontal-divided> 
            <s-btn icon="mdi-calculator" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-submarine" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-cog" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-s ma-2" horizontal-divided> 
            <s-btn icon="mdi-calculator" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-submarine" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-cog" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-e ma-2" horizontal-divided> 
            <s-btn icon="mdi-calculator" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-submarine" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-cog" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-t ma-2" horizontal-divided> 
            <s-btn icon="mdi-calculator" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-submarine" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-cog" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>

          <s-btn-group class="border-b ma-2" horizontal-divided> 
            <s-btn icon="mdi-calculator" action>
              <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-submarine" action>
              <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
            </s-btn>
            <s-btn icon="mdi-cog" action>
              <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
            </s-btn>
          </s-btn-group>
        </div>
      </div>
    `
  }),
  name: 'Горизонтальний Border',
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
      <div class="d-flex flex-column">
        <s-btn-group v-bind="args"> 
          <s-btn icon="mdi-calculator" action>
            <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
          </s-btn>
          <s-btn icon="mdi-submarine" action>
            <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
          </s-btn>
          <s-btn icon="mdi-cog" action>
            <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
          </s-btn>
        </s-btn-group>

        <div>
          <div class="mt-4 text-h5">Приклади вертикальні border</div>

          <div class="d-flex">
            <s-btn-group class="border-thin ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-calculator" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-submarine" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-cog" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-s ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-calculator" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-submarine" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-cog" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-e ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-calculator" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-submarine" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-cog" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-t ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-calculator" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-submarine" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-cog" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>

            <s-btn-group class="border-b ma-2" vertical vertical-divided> 
              <s-btn icon="mdi-calculator" action>
                <v-tooltip activator="parent">ПІДКАЗКА 1</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-submarine" action>
                <v-tooltip activator="parent">ПІДКАЗКА 2</v-tooltip>
              </s-btn>
              <s-btn icon="mdi-cog" action>
                <v-tooltip activator="parent">ПІДКАЗКА 3</v-tooltip>
              </s-btn>
            </s-btn-group>
          </div>  
        </div>
      </div>
    `
  }),
  name: 'Вертикальний Border',
  args: {
    class: 'border-s border-e border-t border-b ma-2',
    vertical: true,
    verticalDivided: true,
    horizontalDivided: false
  }
}

