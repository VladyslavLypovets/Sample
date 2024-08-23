import { VRadio } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/VRadio',
  component: VRadio
}

export const Default = {
  render: (args) => ({
    components: { VRadio },
    setup() {
      return { args }
    },
    template: `
        <v-radio v-bind="args">
        </v-radio>
      `
  }),
  name: 'Необраний',
  args: {
    'model-value': false,
    label: 'Необраний'
  },
}

export const Checked = {
  name: 'Обраний',
  args: {
    'model-value': true,
    label: 'Обраний'
  },
  tags: ['autodocs'],
}

export const DisabledChecked = {
  name: 'Тільки читання',
  args: {
    'model-value': true,
    label: 'Тільки читання',
    disabled: true
  },
  tags: ['autodocs'],
}

export const Disabled = {
  name: 'Неактивний',
  args: {
    'model-value': undefined,
    label: 'Неактивний',
    disabled: true
  },
  tags: ['autodocs'],
}