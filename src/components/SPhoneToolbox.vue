<script setup>
import { computed } from 'vue'
import SPhoneField from './SPhoneField.vue'
import { useDisplay } from 'vuetify'
import PhoneContextMenu from './PhoneContextMenu.vue'


const props = defineProps({
  maxWidth: {
    type: [String, Number]
  },
})

const model = defineModel()
const { mobile } = useDisplay()
const maxWidth = computed(() => props.maxWidth || (mobile.value ? '100%' : '23ch'))
</script>

<template>
  <s-phone-field v-model="model" :max-width="maxWidth">
    <template #prepend-inner>
      <phone-context-menu :phone="model">
        <template #activator="{ props }">
          <v-icon v-bind="props">mdi-phone</v-icon>
        </template>
      </phone-context-menu>
    </template>
  </s-phone-field>
</template>
