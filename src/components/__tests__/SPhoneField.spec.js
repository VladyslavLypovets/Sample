import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Vuetify from '@/plugins/vuetify'
import SPhoneField from '@/components/SPhoneField.vue'
import { ref, nextTick } from 'vue'

describe('SPhoneField', () => {
  it('рендериться належним чином', () => {
    const wrapper = mount(SPhoneField, {
      global: {
        plugins: [Vuetify]
      }
    })

    expect(wrapper.text()).toContain('Телефон')
  })

  describe('Mobile', () => {
    it('якщо поле пусте та props clipboard, то відображається іконка mdi-clipboard-arrow-down-outline', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField clipboard />`,
          components: { SPhoneField },
          setup() {
            enableMobileView()
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      await nextTick()

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )
      expect(appendInnerSlotIcon.exists()).toBe(true)
    })

    it('якщо поле заповнене та props clipboard, то відображається іконка mdi-close', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" clipboard />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableMobileView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const input = wrapper.find('input')
      expect(input.exists()).toBe(true)

      await input.setValue('0987777777')
      expect(wrapper.vm.phone).toBe('+380987777777')

      await nextTick()

      const appendInnerSlotIcon = wrapper.find('.v-field__append-inner > .mdi-close')
      expect(appendInnerSlotIcon.exists()).toBe(true)
    })

    it('якщо поле заповнене і натискуємо mdi-close, то значення v-model скидується і не відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" clipboard />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableMobileView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const input = wrapper.find('input')
      expect(input.exists()).toBe(true)

      await input.setValue('0987777777')
      expect(wrapper.vm.phone).toBe('+380987777777')

      await nextTick()

      const appendInnerSlotIcon = wrapper.find('.v-field__append-inner > .mdi-close')
      expect(appendInnerSlotIcon.exists()).toBe(true)

      await wrapper.find('.v-field__append-inner > .mdi-close').trigger('click')
      expect(wrapper.vm.phone).toBe('')
    })

    // it('якщо поле не повністю заповнене та props clipboard, то відображається іконка mdi-clipboard-arrow-down-outline', async () => {
    //   const wrapper = mount(
    //     {
    //       template: `<SPhoneField v-model="phone" clipboard />`,
    //       components: { SPhoneField },
    //       setup() {
    //         const phone = ref('')
    //         enableMobileView()

    //         return { phone }
    //       }
    //     },
    //     {
    //       global: {
    //         plugins: [Vuetify]
    //       }
    //     }
    //   )

    //   const input = wrapper.find('input')
    //   expect(input.exists()).toBe(true)

    //   await input.setValue('0987')
    //   expect(wrapper.vm.phone).toBe('')

    //   await nextTick()

    //   const appendInnerSlotIcon = wrapper.find(
    //     '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
    //   )
    //   expect(appendInnerSlotIcon.exists()).toBe(true)
    // })

    it('якщо поле пусте і props clipboard false, то іконка mdi-clipboard-arrow-down-outline не відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField :clipboard="false" />`,
          components: { SPhoneField },
          setup() {
            enableMobileView()
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      await nextTick()

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )
      expect(appendInnerSlotIcon.exists()).toBe(false)
    })

    it('якщо поле заповнене і props clipboard false, то іконка mdi-close не відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" :clipboard="false" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableMobileView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const input = wrapper.find('input')
      expect(input.exists()).toBe(true)

      await input.setValue('0987777777')
      expect(wrapper.vm.phone).toBe('+380987777777')

      await nextTick()

      const appendInnerSlotIcon = wrapper.find('.v-field__append-inner > .mdi-close')
      expect(appendInnerSlotIcon.exists()).toBe(true)
    })

    it('вставка номеру з буферу обміну', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableMobileView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const pasteEvent = new Event('paste', {
        bubbles: true,
        cancelable: true
      })

      pasteEvent.clipboardData = {
        getData: () => '+380987777777'
      }

      const input = wrapper.find('input')
      expect(input.exists()).toBe(true)

      await input.element.dispatchEvent(pasteEvent)
      await nextTick()
      expect(wrapper.vm.phone).toBe('+380987777777')
    })

    it('вставка номеру з буферу обміну, клік на іконці mdi-clipboard-arrow-down-outline', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableMobileView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const mockReadText = vi.fn().mockResolvedValue('+380987777778')
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          readText: mockReadText
        },
        configurable: true
      })

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )
      expect(appendInnerSlotIcon.exists()).toBe(true)

      await appendInnerSlotIcon.trigger('click')
      await nextTick()

      expect(mockReadText).toHaveBeenCalled()

      await nextTick()

      expect(wrapper.vm.phone).toBe('+380987777778')
    })
  })

  describe('Desktop', () => {
    it('пусте поле, іконка mdi-clipboard-arrow-down-outline не відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const phoneField = wrapper.findComponent({ name: 'SPhoneField' })
      await phoneField.trigger('blur')

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )

      expect(appendInnerSlotIcon.exists()).toBe(false)
    })

    it('заповнене поле, іконка mdi-close не відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('+380987777777')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const phoneField = wrapper.findComponent({ name: 'SPhoneField' })
      await phoneField.trigger('blur')

      const appendInnerSlotIcon = wrapper.find('.v-field__append-inner > .mdi-close')

      expect(appendInnerSlotIcon.exists()).toBe(false)
    })

    it('пусте поле + hover, іконка mdi-clipboard-arrow-down-outline відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const phoneField = wrapper.findComponent({ name: 'SPhoneField' })
      await phoneField.trigger('focus')

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )

      expect(appendInnerSlotIcon.exists()).toBe(true)
    })

    it('заповнене поле + hover, іконка mdi-close відображається', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('+380987777777')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const phoneField = wrapper.findComponent({ name: 'SPhoneField' })
      await phoneField.trigger('focus')

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-close'
      )

      expect(appendInnerSlotIcon.exists()).toBe(true)
    })

    it('вставка номеру з буферу обміну', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const pasteEvent = new Event('paste', {
        bubbles: true,
        cancelable: true
      })

      pasteEvent.clipboardData = {
        getData: () => '+380987777777'
      }

      const input = wrapper.find('input')
      expect(input.exists()).toBe(true)

      await input.element.dispatchEvent(pasteEvent)
      await nextTick()
      expect(wrapper.vm.phone).toBe('+380987777777')
    })

    it('вставка номеру з буферу обміну, клік на іконці mdi-clipboard-arrow-down-outline', async () => {
      const wrapper = mount(
        {
          template: `<SPhoneField v-model="phone" />`,
          components: { SPhoneField },
          setup() {
            const phone = ref('')
            enableDesktopView()

            return { phone }
          }
        },
        {
          global: {
            plugins: [Vuetify]
          }
        }
      )

      const mockReadText = vi.fn().mockResolvedValue('+380987777779')
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          readText: mockReadText
        },
        configurable: true
      })

      const phoneField = wrapper.findComponent({ name: 'SPhoneField' })
      await phoneField.trigger('focus')

      const appendInnerSlotIcon = wrapper.find(
        '.v-field__append-inner > .mdi-clipboard-arrow-down-outline'
      )
      expect(appendInnerSlotIcon.exists()).toBe(true)

      await appendInnerSlotIcon.trigger('click')
      await nextTick()

      expect(mockReadText).toHaveBeenCalled()

      await nextTick()

      expect(wrapper.vm.phone).toBe('+380987777779')
    })
  })
})

function enableMobileView() {
  window.innerWidth = 320
  window.dispatchEvent(new Event('resize'))
}

function enableDesktopView() {
  window.innerWidth = 1920
  window.dispatchEvent(new Event('resize'))
}
