import ClientProfile from '@/components/examples/ClientProfile.vue'
import ClientProfileExample from '@/components/examples/ClientProfile.vue?raw'

export default {
    title: 'SLON/EXAMPLES/client-profile',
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