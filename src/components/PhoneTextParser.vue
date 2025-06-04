<script setup>
import PhoneContextMenu from './PhoneContextMenu.vue'
import { computed } from 'vue'

const props = defineProps({
  text: {
    type: String,
    default: ''
  },
  stopPropagation: {
    type: Boolean,
    default: false
  }
})

const textParts = computed(() => {
  // Регулярний вираз для пошуку телефонних номерів
  const regex = /(\+?\d[\d\s\-\(\)]{8,}\d)/g
  return props.text.split(regex).map((part) => ({
    text: part,
    isPhone: regex.test(part)
  }))
})

function phoneToFormat(phoneText) {
  const clearPhone = phoneText.replace(/\D/g, '')
  if (clearPhone.startsWith('38')) {
    return `+${clearPhone}`
  }
  if (clearPhone.startsWith('80')) {
    return `+3${clearPhone}`
  }
  if (clearPhone.startsWith('0')) {
    return `+38${clearPhone}`
  }
  return phoneText
}
</script>

<template>
  <span v-for="(part, index) in textParts" :key="index">
    <phone-context-menu :phone="phoneToFormat(part.text)" :stopPropagation="props.stopPropagation" v-if="part.isPhone">
      <template #activator="{ props }">
        <span v-bind="props">
          {{ part.text }}
        </span>
      </template>
      <template #top-items="{props: {phone} }" >
        <slot name="phone-top-items" :props="{ phone }"></slot>
      </template>
      <template #top-items-mobile="{props: {phone} }" >
        <slot name="phone-top-items-mobile" :props="{phone}"></slot>
      </template>
    </phone-context-menu>

    <template v-else>
      <span v-html="part.text"></span>
    </template>
  </span>
</template>
