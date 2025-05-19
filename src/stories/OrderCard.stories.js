import OrderCard from './examples/OrderCard.vue'
import OrderCardCode from './examples/OrderCard.vue?raw'
import { VContainer } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/EXAMPLES/order-card',
  component: OrderCard,
  subcomponents: {VContainer}
}

export const OrderExample = {
    render: (args) => ({
        components: { OrderCard, VContainer },
        setup() {
            return {}
        },
        template: `
            <v-container width="500">
                <order-card />
            </v-container>
        `
    }),
    name: 'OrderCard',
    parameters: {
        docs: { source: { code: OrderCardCode, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}