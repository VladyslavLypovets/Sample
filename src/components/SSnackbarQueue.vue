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
    attach
  >
    <template #text="{ item }">
      <template v-if="item.ua && item.ru">
        <language-switch
          :class="{
            'text-lowercase': item.lowercase
          }"
          :ua="item.ua"
          :ru="item.ru"
          color="rgb(255,255,255)"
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
  max-width: 100vw;
  .v-snackbar__content {
    width: 100%;
  }
  .v-snackbar__actions {
    align-self: center !important;
  }
}

.snackbar-btn {
  .v-icon {
    font-size: 32px;
    color: #fff;
    opacity: unset !important;
  }
}

@media (max-width: 960px) {
  .v-snackbar--bottom {
    --v-layout-bottom: 60px !important;
  }

  .v-overlay__content.v-snackbar__wrapper {
    min-width: 100vw !important;
  }
}
</style>
