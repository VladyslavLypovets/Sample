import VCardOrder from './examples/VCardOrder.vue'
import VCardOrderCode from './examples/VCardOrder.vue?raw'
import { VContainer } from 'vuetify/lib/components/index.mjs'



export default {
  title: 'SLON/DISPLAY/v-card',
  component: VCardOrder,
  subcomponents: {VContainer}
}

export const OrderExample = {
    render: (args) => ({
        components: { VCardOrder, VContainer },
        setup() {
            return {}
        },
        template: `
            <v-container width="500">
                <v-card-order />
            </v-container>
        `
    }),
    name: 'Order',
    parameters: {
        docs: { source: { code: VCardOrderCode, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}