<script setup>
import PhoneContextMenu from './PhoneContextMenu.vue'
import { computed, inject } from 'vue'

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

const notify = inject('notify')
const textParts = computed(() => {
  // Регулярний вираз для пошуку телефонних номерів
  const phoneRegex = /(\+?\d[\d\s\-\(\)]{8,}\d)/g;
  const urlRegex = /((?:(?:https?:\/\/)?(?:www\.)?)?(?:[\w-]+\.)+[\w-]+(?:\:\d+)?(?:\/[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?(?:\?[\w\-._~:/?#[\]@!$&'()*+,;=%]*)?(?:#[\w\-]*)?)/gi;

  // return props.text.split(phoneRegex)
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

function share(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const url = text.startsWith('http') ? text : `https://${text}`
  if (navigator.share) {
    navigator.share({
      url
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}
function copy(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const message = "url скопійовано до буферу обміну"
  navigator.clipboard.writeText(text).then(() => {
    notify({
        text: message,
        color: 'primary',
        timeout: 1500,
        lowercase: true,
        width: 300
    })
  })
}

function open(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const url = text.startsWith('http') ? text : `https://${text}`
  try {
    window.open(url, '_blank')
  } catch {}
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
      <span v-html="part.text" :id="part.id"></span>
      <v-menu :activator="'#' + part.id" location="end">
        <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="180">
          <v-list-item @click="open($event, part.text)">
            <template #prepend>
              <v-icon> mdi-open-in-new </v-icon>
            </template>
            ВІДКРИТИ
          </v-list-item>
          <v-list-item @click="share($event, part.text)">
            <template #prepend>
              <v-icon> mdi-share-variant-outline </v-icon>
            </template>
            ПОШИРИТИ
          </v-list-item>
          <v-list-item @click="copy($event, part.text)">
            <template #prepend>
              <v-icon> mdi-content-copy </v-icon>
            </template>
            СКОПІЮВАТИ
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
    <template v-else>
      <span v-html="part.text"></span>
    </template>
  </span>
</template>
