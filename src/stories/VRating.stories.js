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
    clearable: false,
    disabled: false,
    readonly: false,
    'half-increments': false
  },
}

export const Clearable = {
  name: 'Clearable',
  args: {
    clearable: true,
  },
  tags: ['autodocs'],
}

export const Disabled = {
  name: 'Disabled',
  args: {
    disabled: true,
  },
  tags: ['autodocs'],
}

export const Readonly = {
  name: 'Readonly',
  args: {
    readonly: true,
  },
  tags: ['autodocs'],
}

export const HalfIcrements = {
  name: 'Half-Icrements',
  args: {
    'half-increments': true
  },
  tags: ['autodocs'],
}
