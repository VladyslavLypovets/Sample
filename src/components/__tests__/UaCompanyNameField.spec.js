import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref, nextTick } from 'vue'
import Vuetify from '@/plugins/vuetify'

import { VTextField } from 'vuetify/lib/components/index.mjs'
import UaCompanyNameField from '../UaCompanyNameField.vue'

describe('UaCompanyNameField', () => {
  it('рендериться належним чином', () => {
    const wrapper = mount(UaCompanyNameField, {
      global: {
        plugins: [Vuetify]
      }
    })

    expect(wrapper.text()).toContain('Назва компанії')
  })

  it('Перевірка: торгова фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('торгова фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('торгова фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('ТФ ВАНТАЖБУД')
  })

  it('Перевірка: Торгова-Фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('Торгова-Фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('Торгова-Фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('ТОРГОВА-ФІРМА ВАНТАЖБУД')
  })

  it('Перевірка: агроторгова фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('агроторгова фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('агроторгова фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('АФ ВАНТАЖБУД')
  })

  it('Перевірка: агро-виробничо-торгова фірма ВантажБуд', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('агро-виробничо-торгова фірма ВантажБуд')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('агро-виробничо-торгова фірма ВантажБуд')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('АВТФ ВАНТАЖБУД')
  })

  it('Перевірка: Будівельно-Торгова Фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('Будівельно-Торгова Фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('Будівельно-Торгова Фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('БТФ ВАНТАЖБУД')
  })

  it('Перевірка: сервісно-торгова фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('сервісно-торгова фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('сервісно-торгова фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('СТФ ВАНТАЖБУД')
  })

  it('Перевірка: Приватна Будівельно-Торгова Фірма ВАНТАЖБУД', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('Приватна Будівельно-Торгова Фірма ВАНТАЖБУД')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('Приватна Будівельно-Торгова Фірма ВАНТАЖБУД')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('ПРИВАТНА БТФ ВАНТАЖБУД')
  })

  it('Перевірка: Вантаж Буд агро-торгова фірма', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('Вантаж Буд агро-торгова фірма')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('Вантаж Буд агро-торгова фірма')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('ВАНТАЖ БУД АТФ')
  })

  it('Перевірка: КОМУНАЛЬНЕ НП "КОМУНАЛЬНЕ НП "ВОСКРЕСЕНСЬКИЙ ЦЕНТР ПЕРВИННОЇ МЕДИЧНОЇ ДОПОМОГИ" ВОСКРЕСЕНСЬКОЇ СІЛЬСЬКОЇ РАДИ ПОЛОГІВСЬКОГО РАЙОНУ ЗАПОРІЗЬКОЇ ОБЛАСТІ', async () => {
    const wrapper = mount(
      {
        template: `<ua-company-name-field v-model="company" />`,
        components: { UaCompanyNameField },
        setup() {
          const company = ref('КОМУНАЛЬНЕ НП "ВОСКРЕСЕНСЬКИЙ ЦЕНТР ПЕРВИННОЇ МЕДИЧНОЇ ДОПОМОГИ" ВОСКРЕСЕНСЬКОЇ СІЛЬСЬКОЇ РАДИ ПОЛОГІВСЬКОГО РАЙОНУ ЗАПОРІЗЬКОЇ ОБЛАСТІ')

          return { company }
        }
      },
      {
        global: {
          plugins: [Vuetify]
        }
      }
    )

    expect(wrapper.vm.company).toBe('КОМУНАЛЬНЕ НП "ВОСКРЕСЕНСЬКИЙ ЦЕНТР ПЕРВИННОЇ МЕДИЧНОЇ ДОПОМОГИ" ВОСКРЕСЕНСЬКОЇ СІЛЬСЬКОЇ РАДИ ПОЛОГІВСЬКОГО РАЙОНУ ЗАПОРІЗЬКОЇ ОБЛАСТІ')

    await wrapper.findComponent(UaCompanyNameField).trigger('focus')
    await wrapper.findComponent(UaCompanyNameField).trigger('blur')
    expect(wrapper.vm.company).toBe('КОМУНАЛЬНЕ НП ВОСКРЕСЕНСЬКИЙ ЦЕНТР ПЕРВИННОЇ МЕДИЧНОЇ ДОПОМОГИ ВОСКРЕСЕНСЬКОЇ СІЛЬ. РАДИ ПОЛОГІВСЬКОГО Р-НУ ЗАПОРІЗЬКОЇ ОБЛ.')
  })
})
