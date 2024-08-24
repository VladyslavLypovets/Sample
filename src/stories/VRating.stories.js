import { VRating } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Feedback/VRating',
  component: VRating
}

export const Default = {
  render: (args) => ({
    components: { VRating },
    setup() {
      return { args }
    },
    template: `
        <v-rating v-bind="args">
        </v-rating>
      `
  }),
  name: 'По замовчуванню',
  args: {
    'model-value': 3,
    clearable: false,
    disabled: false,
    readonly: false,
    'half-increments': false
  },
}

export const Clearable = {
  name: 'Clearable',
  args: {
    'model-value': 3,
    clearable: true,
  },
  tags: ['autodocs'],
}

export const Disabled = {
  name: 'Disabled',
  args: {
    'model-value': 3,
    disabled: true,
  },
  tags: ['autodocs'],
}

export const Readonly = {
  name: 'Readonly',
  args: {
    'model-value': 3,
    readonly: true,
  },
  tags: ['autodocs'],
}

export const HalfIcrements = {
  name: 'Half-Icrements',
  args: {
    'model-value': 3.5,
    'half-increments': true
  },
  tags: ['autodocs'],
}
