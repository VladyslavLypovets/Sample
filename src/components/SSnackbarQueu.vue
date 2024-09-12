<script setup>
import { useDisplay } from 'vuetify'
import MultiLanguage from '@/components/MultiLanguage.vue'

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
        <MultiLanguage
          :class="{
            'text-lowercase': item.lovercase
          }"
          :ua="item.ua"
          :ru="item.ru"
          color="white"
        />
      </template>
      <template v-else>
        <div
          :class="{
            'text-lowercase': item.lovercase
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
        flat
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
    color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
    opacity: unset !important;
  }
}
</style>
