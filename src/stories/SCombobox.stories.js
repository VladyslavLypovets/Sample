import SCombobox from '@/components/SCombobox.vue'

export default {
  title: 'SLON/INPUTS/s-combobox',
  component: SCombobox
}

export const Desktop = {
  render: (args) => ({
    components: { SCombobox },
    setup() {
      return { args }
    },
    template: `
      <s-combobox v-bind="args"></s-combobox>
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: null,
    label: 'Комбобокс',
    prependIcon: 'mdi-elephant',
    items: [
      { title: 'Морква', tags: ['овочі', 'помаранчевий'], selected: false, id: 1 },
      { title: 'Картопля', tags: ['овочі', 'коричневий'], selected: true, id: 2 },
      { title: 'Огірок', tags: ['овочі', 'зелений'], selected: false, id: 4 },
      { title: 'Помідор', tags: ['овочі', 'червоний'], selected: false, id: 5 },
      { title: 'Кабачок', tags: ['овочі', 'зелений'], selected: false, id: 6 },
      { title: 'Цибуля', tags: ['овочі', 'білий'], selected: false, id: 7 },
      { title: 'Перець', tags: ['овочі', 'червоний'], selected: false, id: 8 },
      { title: 'Баклажан', tags: ['овочі', 'фіолетовий'], selected: false, id: 9 },
      { title: 'Буряк', tags: ['овочі', 'червоний'], selected: false, id: 10 },
      { title: 'Капуста', tags: ['овочі', 'зелений'], selected: false, id: 11 },
      { title: 'Яблуко', tags: ['фрукти', 'червоний'], selected: false, id: 12 },
      { title: 'Банан', tags: ['фрукти', 'жовтий'], selected: false, id: 13 },
      { title: 'Апельсин', tags: ['фрукти', 'оранжевий'], selected: false, id: 14 },
      { title: 'Груша', tags: ['фрукти', 'зелений'], selected: false, id: 15 },
      { title: 'Виноград', tags: ['фрукти', 'фіолетовий'], selected: false, id: 16 },
      { title: 'Лимон', tags: ['фрукти', 'жовтий'], selected: true, id: 17 },
      { title: 'Ківі', tags: ['фрукти', 'коричневий'], selected: false, id: 18 },
      { title: 'Ананас', tags: ['фрукти', 'жовтий'], selected: false, id: 19 },
      { title: 'Полуниця', tags: ['фрукти', 'червоний'], selected: false, id: 20 },
      { title: 'Манго', tags: ['фрукти', 'зелений'], selected: false, id: 21 },
      { title: 'Шоколад', tags: ['солодощі', 'коричневий'], selected: false, id: 22 },
      { title: 'Зефір', tags: ['солодощі', 'білий'], selected: false, id: 23 },
      { title: 'Торт', tags: ['солодощі', 'білий'], selected: true, id: 24 },
      { title: 'Льодяник', tags: ['солодощі', 'червоний'], selected: false, id: 25 },
      { title: 'Печиво', tags: ['солодощі', 'золотистий'], selected: false, id: 26 },
      { title: 'Маршмеллоу', tags: ['солодощі', 'рожевий'], selected: true, id: 27 },
      { title: 'Вафлі', tags: ['солодощі', 'бежевий'], selected: false, id: 28 },
      { title: 'Карамель', tags: ['солодощі', 'бурштиновий'], selected: false, id: 29 },
      { title: 'Пастила', tags: ['солодощі', 'білий'], selected: false, id: 30 },
      { title: 'Пряник', tags: ['солодощі', 'коричневий'], selected: false, id: 31 },
      { title: 'Лосось', tags: ['морепродукти', 'рожевий'], selected: false, id: 32 },
      { title: 'Креветки', tags: ['морепродукти', 'помаранчевий'], selected: false, id: 33 },
      { title: 'Кальмари', tags: ['морепродукти', 'білий'], selected: false, id: 34 },
      { title: 'Ікра', tags: ['морепродукти', 'червоний'], selected: false, id: 35 },
      { title: 'Тунець', tags: ['морепродукти', 'рожевий'], selected: false, id: 36 },
      { title: 'Мідії', tags: ['морепродукти', 'чорний'], selected: false, id: 37 },
      { title: 'Гребінці', tags: ['морепродукти', 'білий'], selected: false, id: 38 },
      { title: 'Краб', tags: ['морепродукти', 'червоний'], selected: false, id: 39 },
      { title: 'Омар', tags: ['морепродукти', 'червоний'], selected: false, id: 40 },
      { title: 'Раки', tags: ['морепродукти', 'червоний'], selected: false, id: 41 },
      { title: 'Оселедець', tags: ['морепродукти', 'сірий'], selected: false, id: 42 },
      { title: 'Камбала', tags: ['морепродукти', 'білий'], selected: false, id: 43 },
      { title: 'Хек', tags: ['морепродукти', 'білий'], selected: false, id: 44 }
    ],
    closable: true,
    rows: 2,
    filtersMenu: ['овочі', 'фрукти', 'солодощі', 'морепродукти'],
    maxWidth: '60ch'
  },
  parameters: {
    //docs: { source: { code: SDateFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
