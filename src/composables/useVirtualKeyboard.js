import { ref, computed, onMounted, onUnmounted } from 'vue'

export function useVirtualKeyboard() {
  // Перевірка підтримки virtualKeyboard
  if (!('virtualKeyboard' in navigator)) {
    const x = ref(0)
    const y = ref(0)
    const width = ref(window.innerWidth)
    const height = ref(window.innerHeight)
    const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream
    const visible = ref(false)

    if (isIos) {
      const handleResize = () => {
        // Визначаємо, що клавіатура активна, якщо висота вікна змінилася
        visible.value = window.innerHeight < height.value
        height.value = window.innerHeight
        width.value = window.innerWidth
      }

      onMounted(() => {
        window.addEventListener('resize', handleResize)
        handleResize()
      })

      onUnmounted(() => {
        window.removeEventListener('resize', handleResize)
      })

      return {
        x,
        y,
        width,
        height,
        visible
      }
    }

    return {}
  }

  const virtualKeyboard = navigator.virtualKeyboard
  virtualKeyboard.overlaysContent = true

  const x = ref(0)
  const y = ref(0)
  const width = ref(0)
  const height = ref(0)

  const visible = computed(() => Boolean(height.value))

  const show = () => virtualKeyboard.show()
  const hide = () => virtualKeyboard.hide()

  const geometryChange = ({ target: { boundingRect } }) => {
    const { x: newX, y: newY, width: newWidth, height: newHeight } = boundingRect
    x.value = newX
    y.value = newY
    width.value = newWidth
    height.value = newHeight
  }

  onMounted(() => virtualKeyboard.addEventListener('geometrychange', geometryChange))
  onUnmounted(() => virtualKeyboard.removeEventListener('geometrychange', geometryChange))

  return {
    x,
    y,
    width,
    height,
    visible,
    show,
    hide
  }
}
