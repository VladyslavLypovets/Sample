import ClientProfile from './examples/ClientProfile.vue'
import ClientProfileExample from './examples/ClientProfile.vue?raw'

export default {
    title: 'SLON/EXAMPLES/clientProfile',
    component: ClientProfile,
}

export const Example = {render: (args) => ({
        components: { ClientProfile},
        setup() {
            return { args }
        },
        template:
            `
              <client-profile />
            `,
    }),
    name: 'Example',
    parameters: {
        docs: { source: { code: ClientProfileExample, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}