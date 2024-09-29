import LanguageSwitch from "@/components/LanguageSwitch.vue"

export default {
  title: 'SLON/CONTROLS/LanguageSwitch',
  component: LanguageSwitch,
}

export const Default = {
  render: (args) => ({
    components: { LanguageSwitch },
    setup() {
      return { ua: args.ua, ru: args.ru, color: args.color }
    },
    template: `
        <LanguageSwitch :ua="ua" :ru="ru" :color="color" />
      `
  }),
  name: 'По замовчуванню',
  args: {
    ua: "Повідомлення українською мовою",
    ru: "Сообщение на русском языке",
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