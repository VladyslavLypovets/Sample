import SBuildingField from '@/components/SBuildingField.vue'

export default {
  title: 'SLON/INPUTS/s-building-field',
  component: SBuildingField
}

export const Desktop = {
  render: (args) => ({
    components: { SBuildingField },
    setup() {
      return { args }
    },
    template: `
      <s-building-field v-bind="args"></s-building-field>
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: null,
    label: 'Споруда',
    maxWidth: '60ch'
  },
  parameters: {
    docs: { source: { code: `<s-building-field :max-width="mobile ? '100%' : '60ch'" />`, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}