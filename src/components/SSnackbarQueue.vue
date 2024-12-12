<script setup>
import { useDisplay } from 'vuetify'
import LanguageSwitch from '@/components/LanguageSwitch.vue'

const model = defineModel()
const { mobile } = useDisplay()
</script>

<template>
  <v-snackbar-queue
    v-model="model"
    :content-class="{ 's-snackbar': mobile }"
    :vertical="mobile"
    rounded="0"
    multi-line
    closable
  >
    <template #text="{ item }">
      <template v-if="item.ua && item.ru">
        <language-switch
          :class="{
            'text-lowercase': item.lowercase
          }"
          :ua="item.ua"
          :ru="item.ru"
          color="rgb(255,255,254)"
        />
      </template>
      <template v-else>
        <div
          :class="{
            'text-lowercase': item.lowercase
          }"
        >
          {{ item.text }}
        </div>
      </template>
    </template>
    <template #actions="{ item, props: { onClick: closeMessage } }">
      <v-btn
        class="snackbar-btn"
        icon="mdi-close"
        @click="closeMessage()"
        :color="item.color"
        rounded="0"
        size="32"
      />
    </template>
  </v-snackbar-queue>
</template>

<style lang="scss">
.s-snackbar {
  .v-snackbar__content {
    width: inherit;
  }
  .v-snackbar__actions {
    align-self: center !important;
  }
}

.s-snackbar {
  width: 100vw !important;
}

.snackbar-btn {
  .v-icon {
    font-size: 32px;
    color: #fff;
    opacity: unset !important;
  }
}
</style>
