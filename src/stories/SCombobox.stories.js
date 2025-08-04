import SCombobox from '@/components/SCombobox.vue'
import SComboboxMaxFeatures from './examples/SCombobox-maxFeatures.vue?raw'
import SComboboxDraggable from './examples/SCombobox-draggable.vue?raw'
import SComboboxKeywords from './examples/SCombobox-keywords.vue?raw'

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
    appendIcon: 'mdi-elephant',
    optionField: 'text',
    keywords: false,
    menuMaxWidth: '70ch',
    draggable: true,
    selectable: true,
    items: [
      { title: 'Морква', text: 'Солодка морква', tags: ['овочі', 'помаранчевий'], id: 1 },
      { title: 'Морква', text: 'Солодка морква Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias beatae deleniti cumque distinctio mollitia odit, aut ratione atque enim voluptates.', tags: ['овочі', 'помаранчевий'], id: 42 },
      { title: 'Картопля', text: 'Ніжна картопля', tags: ['овочі', 'коричневий'], selected: true, id: 2 },
      { title: 'Огірок', text: 'Свіжий огірок', tags: ['овочі', 'зелений'], id: 4 },
      { title: 'Помідор', text: 'Соковитий помідор', tags: ['овочі', 'червоний'], id: 5 },
      { title: 'Кабачок', text: 'Ніжний кабачок', tags: ['овочі', 'зелений'], selected: true, id: 6 },
      { title: 'Цибуля', text: 'Пікантна цибуля', tags: ['овочі', 'білий'], warning: 'Обережно пікантна', id: 7 },
      { title: 'Перець', text: 'Солодкий перець', tags: ['овочі', 'червоний'], id: 8 },
      { title: 'Баклажан', text: 'Ніжний баклажан', tags: ['овочі', 'фіолетовий'], id: 9 },
      { title: 'Буряк', text: 'Солодкий буряк', tags: ['овочі', 'червоний'], selected: true, id: 10 },
      { title: 'Капуста', text: 'Свіжа капуста', tags: ['овочі', 'зелений'], id: 11 },
      { title: 'Яблуко', text: 'Соковите яблуко', tags: ['фрукти', 'червоний'], warning: 'Обережно терпке', id: 12 },
      { title: 'Банан', text: 'Солодкий банан', tags: ['фрукти', 'жовтий'], id: 13 },
      { title: 'Апельсин', text: 'Соковитий апельсин', tags: ['фрукти', 'оранжевий'], warning: 'Обережно кислий', id: 14 },
      { title: 'Груша', text: 'Солодка груша', tags: ['фрукти', 'зелений'], selected: true, id: 15 },
      { title: 'Виноград', text: 'Солодкий виноград', tags: ['фрукти', 'фіолетовий'], id: 16 },
      { title: 'Лимон', text: 'Кислий лимон', tags: ['фрукти', 'жовтий'], warning: 'Обережно кислий', id: 17 },
      { title: 'Ківі', text: 'Ніжний ківі', tags: ['фрукти', 'коричневий'], id: 18 },
      { title: 'Ананас', text: 'Солодкий ананас', tags: ['фрукти', 'жовтий'], selected: true, id: 19 },
      { title: 'Полуниця', text: 'Ароматна полуниця', tags: ['фрукти', 'червоний'], id: 20 },
      { title: 'Манго', text: 'Екзотичне манго', tags: ['фрукти', 'зелений'], warning: 'Обережно калорійне', id: 21 },
      { title: 'Шоколад', text: 'Солодкий шоколад', tags: ['солодощі', 'коричневий'], id: 22 },
      { title: 'Зефір', text: 'Повітряний зефір', tags: ['солодощі', 'білий'], id: 23 },
      { title: 'Торт', text: 'Солодкий торт', tags: ['солодощі', 'білий'], id: 24 },
      { title: 'Льодяник', text: 'Солодкий льодяник', tags: ['солодощі', 'червоний'], selected: true, id: 25 },
      { title: 'Печиво', text: 'Хрустке печиво', tags: ['солодощі', 'золотистий'], id: 26 },
      { title: 'Маршмеллоу', text: 'Ніжний маршмеллоу', tags: ['солодощі', 'рожевий'], id: 27 },
      { title: 'Вафлі', text: 'Хрусткі вафлі', tags: ['солодощі', 'бежевий'], id: 28 },
      { title: 'Карамель', text: 'Солодка карамель', tags: ['солодощі', 'бурштиновий'], id: 29 },
      { title: 'Пастила', text: 'Солодка пастила', tags: ['солодощі', 'білий'], id: 30 },
      { title: 'Пряник', text: 'Ароматний пряник', tags: ['солодощі', 'коричневий'], id: 31 },
      { title: 'Креветки', text: 'Соковиті креветки', tags: ['морепродукти', 'рожевий'], id: 32 },
      { title: 'Мідії', text: 'Соковиті мідії', tags: ['морепродукти', 'чорний'], id: 33 },
      { title: 'Кальмари', text: 'Соковиті кальмари', tags: ['морепродукти', 'білий'], id: 34 },
      { title: 'Омар', text: 'Соковитий омар', tags: ['морепродукти', 'червоний'], id: 35 },
      { title: 'Гребінці', text: 'Соковиті гребінці', tags: ['морепродукти', 'білий'], id: 36 },
      { title: 'Краб', text: 'Соковитий краб', tags: ['морепродукти', 'червоний'], id: 37 },
      { title: 'Лосось', text: 'Ніжний лосось', tags: ['морепродукти', 'помаранчевий'], id: 38 },
      { title: 'Тунець', text: 'Ніжний тунець', tags: ['морепродукти', 'рожевий'], id: 39 },
      { title: 'Скумбрія', text: 'Соковита скумбрія', tags: ['морепродукти', 'сріблястий'], id: 40 },
      { title: 'Оселедець', text: 'Солоний оселедець', tags: ['морепродукти', 'сірий'], warning: 'Обережно солоний', id: 41 },
    ],
    closable: true,
    rows: 2,
    filters: ['овочі', 'фрукти', 'солодощі', 'морепродукти', 'помаранчевий', 'червоний',],
    maxWidth: '60ch'
  },
  parameters: {
    docs: { source: { code: SComboboxMaxFeatures, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const Draggable = {
  render: (args) => ({
    components: { SCombobox },
    setup() {
      return { args }
    },
    template: `
      <s-combobox v-bind="args"></s-combobox>
    `
  }),
  name: 'Draggable',
  args: {
    modelValue: null,
    label: 'Комбобокс',
    appendIcon: 'mdi-elephant',
    optionField: 'text',
    keywords: false,
    draggable: true,
    selectable: false,
    items: [
      { title: 'Морква', text: 'Солодка морква', tags: ['овочі', 'помаранчевий'], id: 1 },
      { title: 'Картопля', text: 'Ніжна картопля', tags: ['овочі', 'коричневий'], id: 2 },
      { title: 'Огірок', text: 'Свіжий огірок', tags: ['овочі', 'зелений'], id: 4 },
      { title: 'Помідор', text: 'Соковитий помідор', tags: ['овочі', 'червоний'], id: 5 },
      { title: 'Кабачок', text: 'Ніжний кабачок', tags: ['овочі', 'зелений'], id: 6 },
      { title: 'Цибуля', text: 'Пікантна цибуля', tags: ['овочі', 'білий'], id: 7 },
      { title: 'Перець', text: 'Солодкий перець', tags: ['овочі', 'червоний'], id: 8 },
      { title: 'Баклажан', text: 'Ніжний баклажан', tags: ['овочі', 'фіолетовий'], id: 9 },
      { title: 'Буряк', text: 'Солодкий буряк', tags: ['овочі', 'червоний'], id: 10 },
      { title: 'Капуста', text: 'Свіжа капуста', tags: ['овочі', 'зелений'], id: 11 },
      { title: 'Яблуко', text: 'Соковите яблуко', tags: ['фрукти', 'червоний'], id: 12 },
      { title: 'Банан', text: 'Солодкий банан', tags: ['фрукти', 'жовтий'], id: 13 },
      { title: 'Апельсин', text: 'Соковитий апельсин', tags: ['фрукти', 'оранжевий'], id: 14 },
      { title: 'Груша', text: 'Солодка груша', tags: ['фрукти', 'зелений'], id: 15 },
      { title: 'Виноград', text: 'Солодкий виноград', tags: ['фрукти', 'фіолетовий'], id: 16 },
      { title: 'Лимон', text: 'Кислий лимон', tags: ['фрукти', 'жовтий'], id: 17 },
      { title: 'Ківі', text: 'Ніжний ківі', tags: ['фрукти', 'коричневий'], id: 18 },
      { title: 'Ананас', text: 'Солодкий ананас', tags: ['фрукти', 'жовтий'], id: 19 },
      { title: 'Полуниця', text: 'Ароматна полуниця', tags: ['фрукти', 'червоний'], id: 20 },
      { title: 'Манго', text: 'Екзотичне манго', tags: ['фрукти', 'зелений'], id: 21 },
      { title: 'Шоколад', text: 'Солодкий шоколад', tags: ['солодощі', 'коричневий'], id: 22 },
      { title: 'Зефір', text: 'Повітряний зефір', tags: ['солодощі', 'білий'], id: 23 },
      { title: 'Торт', text: 'Солодкий торт', tags: ['солодощі', 'білий'], id: 24 },
      { title: 'Льодяник', text: 'Солодкий льодяник', tags: ['солодощі', 'червоний'], id: 25 },
      { title: 'Печиво', text: 'Хрустке печиво', tags: ['солодощі', 'золотистий'], id: 26 },
      { title: 'Маршмеллоу', text: 'Ніжний маршмеллоу', tags: ['солодощі', 'рожевий'], id: 27 },
      { title: 'Вафлі', text: 'Хрусткі вафлі', tags: ['солодощі', 'бежевий'], id: 28 },
      { title: 'Карамель', text: 'Солодка карамель', tags: ['солодощі', 'бурштиновий'], id: 29 },
      { title: 'Пастила', text: 'Солодка пастила', tags: ['солодощі', 'білий'], id: 30 },
      { title: 'Пряник', text: 'Ароматний пряник', tags: ['солодощі', 'коричневий'], id: 31 },
      { title: 'Креветки', text: 'Соковиті креветки', tags: ['морепродукти', 'рожевий'], id: 32 },
      { title: 'Мідії', text: 'Соковиті мідії', tags: ['морепродукти', 'чорний'], id: 33 },
      { title: 'Кальмари', text: 'Соковиті кальмари', tags: ['морепродукти', 'білий'], id: 34 },
      { title: 'Омар', text: 'Соковитий омар', tags: ['морепродукти', 'червоний'], id: 35 },
      { title: 'Гребінці', text: 'Соковиті гребінці', tags: ['морепродукти', 'білий'], id: 36 },
      { title: 'Краб', text: 'Соковитий краб', tags: ['морепродукти', 'червоний'], id: 37 },
      { title: 'Лосось', text: 'Ніжний лосось', tags: ['морепродукти', 'помаранчевий'], id: 38 },
      { title: 'Тунець', text: 'Ніжний тунець', tags: ['морепродукти', 'рожевий'], id: 39 },
      { title: 'Скумбрія', text: 'Соковита скумбрія', tags: ['морепродукти', 'сріблястий'], id: 40 },
      { title: 'Оселедець', text: 'Солоний оселедець', tags: ['морепродукти', 'сірий'], id: 41 },
    ],
    closable: true,
    rows: 2,
    filters: ['овочі', 'фрукти', 'солодощі', 'морепродукти', 'помаранчевий', 'червоний'],
    maxWidth: '60ch'
  },
  parameters: {
    docs: { source: { code: SComboboxDraggable, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Keywords = {
  render: (args) => ({
    components: { SCombobox },
    setup() {
      return { args }
    },
    template: `
      <s-combobox v-bind="args"></s-combobox>
    `
  }),
  name: 'Keywords',
  args: {
    modelValue: null,
    label: 'Ключові слова',
    optionField: 'title',
    keywords: true,
    draggable: true,
    selectable: false,
    items: [
      { title: 'Морква', id: 1 },
      { title: 'Картопля', id: 2 },
      { title: 'Огірок', id: 4 },
      { title: 'Помідор', id: 5 },
      { title: 'Кабачок', id: 6 },
      { title: 'Цибуля', id: 7 },
      { title: 'Перець', id: 8 },
      { title: 'Баклажан', id: 9 },
      { title: 'Буряк', id: 10 },
      { title: 'Капуста', id: 11 },
      { title: 'Яблуко', id: 12 },
      { title: 'Банан', id: 13 },
      { title: 'Апельсин', id: 14 },
      { title: 'Груша', id: 15 },
      { title: 'Виноград', id: 16 },
      { title: 'Лимон', id: 17 },
      { title: 'Ківі', id: 18 },
      { title: 'Ананас', id: 19 },
      { title: 'Полуниця', id: 20 },
      { title: 'Манго', id: 21 },
      { title: 'Шоколад', id: 22 },
      { title: 'Зефір', id: 23 },
      { title: 'Торт', id: 24 },
      { title: 'Льодяник', id: 25 },
      { title: 'Печиво', id: 26 },
      { title: 'Маршмеллоу', id: 27 },
      { title: 'Вафлі', id: 28 },
      { title: 'Карамель', id: 29 },
      { title: 'Пастила', id: 30 },
      { title: 'Пряник', id: 31 },
      { title: 'Креветки', id: 32 },
      { title: 'Мідії', id: 33 },
      { title: 'Кальмари', id: 34 },
      { title: 'Омар', id: 35 },
      { title: 'Гребінці', id: 36 },
      { title: 'Краб', id: 37 },
      { title: 'Лосось', id: 38 },
      { title: 'Тунець', id: 39 },
      { title: 'Скумбрія', id: 40 },
      { title: 'Оселедець', id: 41 },
    ],
    closable: true,
    rows: 4,
    maxWidth: '60ch'
  },
  parameters: {
    docs: { source: { code: SComboboxKeywords, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}