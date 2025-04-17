import LeadProfile from './examples/LeadProfile.vue'
import LeadProfileExample from './examples/LeadProfile.vue?raw'

export default {
  title: 'SLON/EXAMPLES/leadProfile',
  component: LeadProfile
}

export const Example = {
  render: (args) => ({
    components: { LeadProfile },
    setup() {
      return { args }
    },
    template: `
      <lead-profile />
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: LeadProfileExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
