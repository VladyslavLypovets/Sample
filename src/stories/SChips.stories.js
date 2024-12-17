import SChips from "@/components/SChips.vue";
import { VContainer } from "vuetify/lib/components/index.mjs";
import SChipsDefaultCode from './examples/SChips-default.vue?raw'
import SChipsSmallCode from './examples/SChips-small.vue?raw'

export default {
  title: 'SLON/DISPLAY/s-chips',
  component: SChips,
}

export const DefaultDesktop = {
  render: (args) => ({
    components: { SChips, VContainer },
    setup() {
      return { args }
    },
    template: `
    <v-container max-width="600">
      <s-chips v-bind="args" />
    </v-container>
    `
  }),
  name: 'Default Desktop',
  args: {
    modelValue: [
      {
        id: 0,
        title: 'Тест 0',
        selected: false
      },
      {
        id: 1,
        title: 'Тест 1',
        selected: false
      },
      {
        id: 2,
        title: 'Тест 2',
        selected: false
      },
      {
        id: 3,
        title: 'Тест 3',
        selected: false
      },
      {
        id: 4,
        title: 'Тестовий чіп з довгим дуже описом 4',
        selected: false
      },
      {
        id: 5,
        title: 'Тест 5',
        selected: false
      },
      {
        id: 6,
        title: 'Тест 6',
        selected: false
      },
      {
        id: 7,
        title: 'Тестовий чіп з довгим дуже описом 7',
        selected: true
      },
    ],
    size: 'default',
    closable: true,
    draggable: true,
    readonly: false,
    filter: true
  },
  argTypes: {
    size: {
      control: 'select',
      options: [
        'default',
        'x-small'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SChipsDefaultCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...DefaultDesktop,
  name: 'Default Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const SmallDesktop = {
  render: (args) => ({
    components: { SChips, VContainer },
    setup() {
      return { args }
    },
    template: `
    <v-container max-width="600">
      <s-chips v-bind="args" />
    </v-container>
    `
  }),
  name: 'Small Desktop',
  args: {
    modelValue: [
      {
        id: 0,
        title: 'Тест 0',
        selected: false
      },
      {
        id: 1,
        title: 'Тест 1',
        selected: false
      },
      {
        id: 2,
        title: 'Тест 2',
        selected: false
      },
      {
        id: 3,
        title: 'Тест 3',
        selected: false
      },
      {
        id: 4,
        title: 'Тестовий чіп з довгим дуже описом 4',
        selected: false
      },
      {
        id: 5,
        title: 'Тест 5',
        selected: false
      },
      {
        id: 6,
        title: 'Тест 6',
        selected: false
      },
      {
        id: 7,
        title: 'Тестовий чіп з довгим дуже описом 7',
        selected: true
      },
    ],
    size: 'x-small',
    closable: false,
    draggable: false,
    readonly: true,
    filter: true
  },
  argTypes: {
    size: {
      control: 'select',
      options: [
        'default',
        'x-small'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SChipsSmallCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const SmallMobile = {
  ...SmallDesktop,
  name: 'Small Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}