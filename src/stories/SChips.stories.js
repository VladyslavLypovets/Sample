import SChips from "@/components/SChips.vue";

export default {
  title: 'SLON/DISPLAY/s-chips',
  component: SChips,
}

export const Default = {
  render: (args) => ({
    components: { SChips },
    setup() {
      return { args }
    },
    template: `
      <s-chips v-bind="args" />
    `
  }),
  name: 'По замовчуванню',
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
    //docs: { source: { code: AudioPlayerExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Default,
  name: 'По замовчування мобільний',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}