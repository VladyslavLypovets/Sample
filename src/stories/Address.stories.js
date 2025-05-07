import {ref} from 'vue'
import {VTextarea} from 'vuetify/lib/components/index.mjs'
import {
    resolveMSLetterAmbiguity,
    resolveVULetterAmbiguity,
    formatBuildingLetters,
    normalizeBuildingLetter,
    removePrepositions,
    abbreviateAddress,
    normalizeAddressTypes,
    normalizeSTAddressTypes,
    normalizeHyphenatedPlaceNames,
    normalizeUnclearPlaceNames,
    normalizeDistrictNames,
    normalizeRegionNames,
    normalizeCityNames,
    normalizeCountryName,
    normalizePostalCode,
    convertMultiLetterUpperCaseToLower,
    capitalizeLongWords
} from '@/utils/address'

export default {
  title: 'SLON/FUNCTIONS/address',
  subcomponents: [VTextarea]
}

export const resolveMSLetterAmbiguityExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => resolveMSLetterAmbiguity(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція resolveMSLetterAmbiguityInAddress"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `Україна, 04075, м Київ, вул Хрещатик, 24 М кв 99\nУкраїна, 04075, М Київ, вул Хрещатик, 24 М, кв 99\nс Петропавлівське, вул Центральна, 10 с\nс Кородянка, вул Шевченка, 15 м\nм Київ\nбуд. 10 м\nМ Київ\nбуд. 10 М`
    },
    name: 'resolveMSLetterAmbiguity',
    parameters: {
      docs: { source: { code: `resolveMSLetterAmbiguity(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const resolveVULetterAmbiguityExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => resolveVULetterAmbiguity(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція resolveVULetterAmbiguity"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `вул. Центральна, 334 В в смт Бородянка\nвул. Затишна в с. Некраші\nвул. Перемоги, буд. 75 У у м. Запоріжжя`
    },
    name: 'resolveVULetterAmbiguity',
    parameters: {
      docs: { source: { code: `resolveVULetterAmbiguity(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const formatBuildingLettersExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => formatBuildingLetters(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція нормалізації літер у номерах будинків (адреса)"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `вул. Перемоги, 24 А\nбуд. 10 У\nвул. Г Закревського, 85 Т`
    },
    name: 'formatBuildingLetters',
    parameters: {
      docs: { source: { code: `formatBuildingLetters(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeBuildingLetterExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeBuildingLetter(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція нормалізації адресної літери будівлі"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `24-В\n24В\n24-У\n24- Ґ\n24АП`
    },
    name: 'normalizeBuildingLetter',
    parameters: {
      docs: { source: { code: `normalizeBuildingLetter(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const removePrepositionsExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => removePrepositions(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція видалення прийменників з адреси"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `під'їзд №2 на вул. Кравчука у м. Луцьку\nбілябуд. 5, вул. Центральна\nчерез 5 км від села до міста`
    },
    name: 'removePrepositions',
    parameters: {
      docs: { source: { code: `removePrepositions(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const abbreviateAddressExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text) 
            const func = () => {
                text.value = text.value.split('\n').map(str => abbreviateAddress(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція abbreviateAddress"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        text: `вулиця Шевченка, 10, місто Львів\nУкраїна, Київська область, селище міського типу Коцюбинське\nПРОСПЕКТ ПЕРЕМОГИ, 50\n ПРОСПЕКТ ПЕРЕМОГИ, 50 ;ПРОСПЕКТ!`
    },
    name: 'abbreviateAddress',
    parameters: {
      docs: { source: { code: `abbreviateAddress(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeAddressTypesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeAddressTypes(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeAddressTypes"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Вул.Шевченка, буд 5, м Київ, обл Київська, с Петрівка, жк. Заріччя, просп Перемоги, р-н. Шевченківський, смт. Коцюбинське, авт ст Львівська\nМ Кременчук, С.Новоселиця, Полтавський Р-Н, Бульв Лесі Українки, ТЦ.Епіцентр, Дит Сад Сонечко\nОбл Львівська, смт Винники, кв.123, км.12, с-ще.Зелене, авт.ст.Київська\nБуд 7А, просп Гагаріна, м.Львів, жк Сонячний, с.Марія, р-н.Галицький\nАвтСт Харківська, дитСад Ромашка, с.Яблунівка, бульв.Тараса Шевченка\nКМ.5, ТЦ Ocean Plaza, С-ЩЕ Лісове, м.Одеса, Одеська обл.\nПросп Науки, буд.12, жк.Зоряний, смт Козин, Києво-Святошинський р-н`
    },
    name: 'normalizeAddressTypes',
    parameters: {
      docs: { source: { code: `normalizeAddressTypes(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeSTAddressTypesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeSTAddressTypes(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeSTAddressTypes"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `СТ Весна, ділянка 12\nСТ Сонячне, 5-а лінія, буд. 3\nст. Київ-Пасажирський\nСТ Славутич, поблизу ст. Фастів\nСТ. Дарниця, СТ Надія, ділянка 8\nзупинний пункт ст.Боярка\nст. Одеса-Головна\nСТ.Харків\nмісто Одеса`
    },
    name: 'normalizeSTAddressTypes',
    parameters: {
      docs: { source: { code: `normalizeSTAddressTypes(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeHyphenatedPlaceNamesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeHyphenatedPlaceNames(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeHyphenatedPlaceNames"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
        //  text: `Хмельницька обл., кам'янця-подільського, просп. Грушевського, 2/7\nХмельницька обл., могилева-подільського р-н, с. Смотрич\nвул. Шевченка, 5 білгорода-дністровського\nкаменя-каширського р-н, вул. Центральна, 10\nновограда-волинського, площа Ринок, 3\nвул. Татарська, 8, Кам'янець-Подільський р-н хмельницької області\nпросп. Миру, Білгород-Дністровський р-н, м. Білгород-Дністровський\nКамінь-Каширський р-н, буд. 30, м. Камінь-Каширський\nвул. Татарська, 8 кам'янця-подільського кам’янець-подільського хмельницької області\nновограда-волинського РАЙОН вул. Шевченка\nкамянець-подільський, Хмельницька обл., вул. Гагаріна\nОдеська обл., БІЛГОРОД-ДНІСТРОВСЬКОГО, вул. Пушкіна\nМогилів-Подільський, Вінницька обл., МОГИЛЕВА-ПОДІЛЬСЬКОГО Р-Н`
         text: `вул. Татарська, 8, кам'янець-подільського, хмельницької області, кам'янця-подільського`
    },
    name: 'normalizeHyphenatedPlaceNames',
    parameters: {
      docs: { source: { code: `normalizeHyphenatedPlaceNames(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeUnclearPlaceNamesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeUnclearPlaceNames(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeUnclearPlaceNames"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Хмельницька обл., м. хмельницького, вул. Шевченка, 5\nвул. Центральна, 10, кропивницького р-н, Хмельницька обл.`
    },
    name: 'normalizeUnclearPlaceNames',
    parameters: {
      docs: { source: { code: `normalizeUnclearPlaceNames(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeDistrictNamesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeDistrictNames(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeDistrictNames"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Київський р-н, просп. Донецький, 45, м. Київ, донецького`
    },
    name: 'normalizeDistrictNames',
    parameters: {
      docs: { source: { code: `normalizeDistrictNames(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeRegionNamesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeRegionNames(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeRegionNames"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Україна, 37300, полтавської, Миргородський р-н, м. Гадяч, вул. полтавської битви, будинок 2`
    },
    name: 'normalizeRegionNames',
    parameters: {
      docs: { source: { code: `normalizeRegionNames(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeCityNamesExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeCityNames(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeCityNames"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Україна, 37300, криворізька обл., м. кривого рогу, Лесі Українки, будинок 2, с. кривого рогу`
    },
    name: 'normalizeCityNames',
    parameters: {
      docs: { source: { code: `normalizeCityNames(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizeCountryNameExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizeCountryName(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizeCountryName"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Україна, 37300, криворізька обл., м. кривого рогу, Лесі Українки, будинок 2, с. кривого рогу`
    },
    name: 'normalizeCountryName',
    parameters: {
      docs: { source: { code: `normalizeCountryName(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const normalizePostalCodeExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => normalizePostalCode(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція normalizePostalCode"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `Україна, 37300, криворізька обл., м. кривого рогу, Лесі Українки, будинок 2, с. кривого рогу`
    },
    name: 'normalizePostalCode',
    parameters: {
      docs: { source: { code: `normalizePostalCode(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const convertMultiLetterUpperCaseToLowerExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => convertMultiLetterUpperCaseToLower(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція convertMultiLetterUpperCaseToLower"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `УКРАЇНА, 37300, Криворізька оБл., м. кривого рогу, Лесі Українки, БУДИНОК 2, с. кривого рогу`
    },
    name: 'convertMultiLetterUpperCaseToLower',
    parameters: {
      docs: { source: { code: `convertMultiLetterUpperCaseToLower(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}

export const capitalizeLongWordsExample = {
    render: (args) => ({
        components: {VTextarea},
        setup() {
            const text = ref(args.text)
            const func = () => {
                text.value = text.value.split('\n').map(str => capitalizeLongWords(str)).join('\n')
            }
            return { args, func, text }
        },
        template: `
            <div class="d-flex align-center">
                <s-btn icon="mdi-pencil-outline" @click="func" />
                <v-textarea
                    label="Функція capitalizeLongWords"
                    v-model="text"
                ></v-textarea>
            </div>
        `
    }),
    args: {
         text: `україна, 37300, Криворізька обл., м. кривого рогу, Лесі Українки, будинок 2, с. кривого рогу`
    },
    name: 'capitalizeLongWords',
    parameters: {
      docs: { source: { code: `capitalizeLongWords(address)`, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
    }
}
