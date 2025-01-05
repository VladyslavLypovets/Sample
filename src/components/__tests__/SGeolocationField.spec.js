import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import Vuetify from '@/plugins/vuetify'


import SGeolocationField from '../SGeolocationField.vue'

describe('SGeolocationField', () => {
  it('рендериться належним чином', () => {
    const wrapper = mount(SGeolocationField, {
      global: {
        plugins: [Vuetify]
      }
    })

    expect(wrapper.text()).toContain('Геолокація')
  })

  it('перевірка: парсинг координат', async ()=> {
    const wrapper = mount({
      template: `<s-geolocation-field v-model="geo" />`,
      components: { SGeolocationField },
      setup() {
        const geo = ref()

        return { geo }
      }
    }, {
      global: {
        plugins: [Vuetify]
      }
    })

    wrapper.vm.geo = '50.412889, 30.644694'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    wrapper.vm.geo = '50.41288, 30.64469'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41288,30.64469')

    wrapper.vm.geo = '50.4128, 30.6446'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.4128,30.6446')

    wrapper.vm.geo = '50.412, 30.644'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.412,30.644')

    // wrapper.vm.geo = '50.412889 N, 30.644694 E'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.412889,30.644694')

    // wrapper.vm.geo = '50.412889°, 30.644694°'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.412889,30.644694')

    // wrapper.vm.geo = '50°24′46.4″ пн. ш. 30°38′40.9″ сх. д.'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.412889,30.644694')

    // wrapper.vm.geo = "50°24.773'N, 30°38.681'E"
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289292437081,30.644693837374902')

    wrapper.vm.geo = '36U 332661 5587191'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289292437081,30.644693837374902')

    wrapper.vm.geo = '+50.412889, +30.644694'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    wrapper.vm.geo = ' 50.412889, 30.644694'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    wrapper.vm.geo = ' 50.412889, 30.644694 '
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = 'https://google.com/maps?q=50.412889, 30.644694'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    wrapper.vm.geo = 'www.google.com/maps?q=50.412889, 30.644694'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = 'https://www.google.com/maps?q=50.412889, 30.644694'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = ' https://google.com/maps?q=50.412889, 30.644694'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = ' https://google.com/maps?q=50.412889, 30.644694 '
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = ' www.google.com/maps?q=50.412889, 30.644694'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    // wrapper.vm.geo = 'https://GOOGLE.com/maps?q=50.412889, 30.644694'
    // await wrapper.findComponent(SGeolocationField).trigger('focus')
    // await wrapper.findComponent(SGeolocationField).trigger('blur')
    // expect(wrapper.vm.geo).toBe('https://google.com/maps?q=50.41289,30.64469')

    wrapper.vm.geo = 'вулиця Ахматової 21'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/search?q=%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%20%D0%90%D1%85%D0%BC%D0%B0%D1%82%D0%BE%D0%B2%D0%BE%D1%97%2021')

    wrapper.vm.geo = 'вулиця Ахматової 21, Київ'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/search?q=%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%20%D0%90%D1%85%D0%BC%D0%B0%D1%82%D0%BE%D0%B2%D0%BE%D1%97%2021%2C%20%D0%9A%D0%B8%D1%97%D0%B2')

    wrapper.vm.geo = '     вулиця Ахматової 21'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/search?q=%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%20%D0%90%D1%85%D0%BC%D0%B0%D1%82%D0%BE%D0%B2%D0%BE%D1%97%2021')

    wrapper.vm.geo = 'вулиця Ахматової 21'
    await wrapper.findComponent(SGeolocationField).trigger('focus')
    await wrapper.findComponent(SGeolocationField).trigger('blur')
    expect(wrapper.vm.geo).toBe('https://google.com/search?q=%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%20%D0%90%D1%85%D0%BC%D0%B0%D1%82%D0%BE%D0%B2%D0%BE%D1%97%2021')
  })
})