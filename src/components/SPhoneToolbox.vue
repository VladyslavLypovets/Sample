<script setup>
import SPhoneField from './SPhoneField.vue'
import PhoneFieldMenu from './PhoneFieldMenu.vue'

const model = defineModel()
</script>

<template>
  <s-phone-field v-model="model" max-width="23ch">
    <template #prepend-inner>
      <phone-field-menu :phone="model">
        <template #activator="{ props }">
          <v-icon v-bind="props">mdi-phone</v-icon>
        </template>
      </phone-field-menu>
    </template>
  </s-phone-field>
</template>
