import MultiLanguage from "@/components/MultiLanguage.vue"

export default {
  title: 'SLON/MultiLanguage',
  component: MultiLanguage,
  tags: ['autodocs']
}

export const Default = {
  render: (args) => ({
    components: { MultiLanguage },
    setup() {
      return { ua: args.ua, ru: args.ru, color: args.color }
    },
    template: `
        <MultiLanguage :ua="ua" :ru="ru" :color="color" />
      `
  }),
  name: 'По замовчуванню',
  args: {
    ua: "Тестове повідомлення для перевірки роботи компоненту",
    ru: "Тестовое сообщение для проверки работы компонента",
    color: "primary"
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  },
}

export const DefaultMobile = {
  ...Default,
  name: 'По замовчування мобільний',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  },
  tags: ['!autodocs'],
}