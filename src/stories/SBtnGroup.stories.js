import SBtnGroup from '@/components/SBtnGroup.vue'
import SBtn from '@/components/SBtn.vue'

export default {
  title: 'SLON/BUTTONS/s-btn-group',
  component: SBtnGroup,
  subcomponents: { SBtn }
}

export const Default = {
  render: (args) => ({
    components: { SBtnGroup, SBtn },
    setup() {
      return { args }
    },
    template: `
      <s-btn-group class="ma-2" v-bind="args"> 
        <s-btn icon="mdi-calculator" />
        <s-btn icon="mdi-submarine" />
        <s-btn icon="mdi-cog" />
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

export const Border = {
  render: (args) => ({
    components: { SBtnGroup, SBtn },
    setup() {
      return { args }
    },
    template: `
      <s-btn-group v-bind="args"> 
        <s-btn icon="mdi-calculator" />
        <s-btn icon="mdi-submarine" />
        <s-btn icon="mdi-cog" />
      </s-btn-group>
    `
  }),
  name: 'Border',
  args: {
    class: 'border-s border-e border-t border-b ma-2',
    vertical: false,
    verticalDivided: true,
    horizontalDivided: true
  }
}

