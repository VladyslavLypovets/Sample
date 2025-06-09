<script setup>
import PhoneContextMenu from './PhoneContextMenu.vue'
import TextParserLink from './TextParserLink.vue'
import { computed } from 'vue'

const props = defineProps({
  text: {
    type: String,
    default: ''
  },
  stopPropagation: {
    type: Boolean,
    default: false
  },
  phones: {
    type: Boolean,
    default: true
  },
  links: {
    type: Boolean,
    default: true
  }
})

const textParts = computed(() => {
  // Регулярний вираз для пошуку телефонних номерів
  const phoneRegex = /(\+?\d[\d\s\-\(\)]{8,}\d)/g;
  const urlRegex = /((?:(?:https?:\/\/)?(?:www\.)?)?(?:[\w-]+\.)+[\w-]+(?:\:\d+)?(?:\/[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?(?:\?[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?(?:#[\w\-]*)?)/gi;

  const test = props.text.split(phoneRegex)
    .map((part) => ({
      text: part,
      type: phoneRegex.test(part) && props.phones ? 'phone' : 'text',
    }))
    .map(part => {
      if (part.type === 'text') {
        const parts = part.text.split(urlRegex)
        return parts.map(item => {
          return {
            text: item,
            type: urlRegex.test(item) && props.links ? 'url' : 'text'
          }
        })
      }
      return part
    })
    .flatMap(item => Array.isArray(item) ? item : [item])
    .map(item => ({
      ...item,
      id: `item_${Math.random().toString(36).substr(2, 9)}`
    }))
  return test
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
    <phone-context-menu
      :phone="phoneToFormat(part.text)"
      :stopPropagation="props.stopPropagation"
      v-if="part.type === 'phone'">
      <template #activator="{ props }">
        <span v-bind="props" class="cursor-pointer">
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

    <template v-else-if="part.type === 'url'">
      <text-parser-link :text="part.text" :id="part.id" :stopPropagation="props.stopPropagation"></text-parser-link>
    </template>
    <template v-else>
      <span v-html="part.text"></span>
    </template>
  </span>
</template>
