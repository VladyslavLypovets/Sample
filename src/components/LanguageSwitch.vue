<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

defineProps({
  ua: {
    type: String,
    required: true
  },
  ru: {
    type: String,
    required: true
  },
  color: {
    type: String
  }
})

const toggle = ref(false)
const { mobile } = useDisplay()
</script>

<template>
  <div class="s-multilang d-flex flex-column">
    <v-switch
      v-model="toggle"
      :class="{
        'align-self-center': mobile
      }"
      :color="color"
    >
      <template v-slot:label>
        <div class="text-uppercase">
          <template v-if="toggle">
            <div class="d-flex align-center">
              <span>RU</span>
              <img class="ml-1 mt-n1" src="@/assets/icon/ru.svg" height="20" />
            </div>
          </template>
          <template v-else>
            <div class="d-flex align-center">
              <span>UA</span>
              <img class="ml-1 mt-n1" src="@/assets/icon/ua.svg" height="22" />
            </div>
          </template>
        </div>
      </template>
    </v-switch>

    <div v-if="toggle" v-html="ru" />
    <div v-else v-html="ua" />
  </div>
</template>

<style lang="scss">
.s-multilang {
  .v-label {
    opacity: 1;
  }
}
</style>
