<script setup>
import { useTheme } from 'vuetify'
import {ref, computed} from 'vue'
import {getFormattedDate} from '@/utils/date'
import {getDayHintHelper} from '@/utils/getDateHint'
import Weather from '@/components/Weather.vue'
import ExchangeRates from '@/components/ExchangeRates.vue'
import SlonLogo from '@/components/SlonLogo.vue'

const theme = useTheme()
const searchDate = ref(getFormattedDate(new Date(), 'DD.MM.yyyy'));
const message = computed(() => {
  if (searchDate.value) {
    return getDayHintHelper(searchDate.value)
  }
  return { color: '', text: '' }
})

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}
</script>
<template>
    <v-app-bar name="app-bar" app>
      <template #prepend>
        <slon-logo class="pr-1 pr-md-4"/>
      </template>

      <v-container fluid class="pa-0 h-100">
        <div class="d-flex justify-space-between align-center h-100">
          <!-- все що зліва -->
          <div class="pa-0 d-flex align-center">
            <v-btn-group divided class="d-none d-md-block border-s border-e h-auto">
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn
                    v-bind="props"
                    class="page-action-btn"
                    icon="mdi-autorenew"
                  />
                </template>
                <span>Оновити</span>
              </v-tooltip>
            </v-btn-group>
            <div class="d-flex d-md-none flex-column">
              <span>{{searchDate}}</span>
              <span :class="'text-' + message.color">
                {{message.text}}
              </span>
            </div>
          </div>

          <!-- все що зправа -->
          <div class="pa-0 h-100 d-flex align-center">
            <weather />
            <exchange-rates />
            <v-btn-group divided class="d-none d-md-block border-s border-e h-auto ml-2">
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn v-bind="props" class="page-action-btn" icon="mdi-cog"></s-btn>
                </template>
                <span>Налаштування</span>
              </v-tooltip>
            </v-btn-group>
          </div>
        </div>

      </v-container>

      <template #append>
        <v-avatar class="mx-4" color="grey-darken-1" size="32" @click="toggleTheme">
          <v-img src="https://randomuser.me/api/portraits/men/81.jpg"></v-img>
        </v-avatar>
      </template>
    </v-app-bar>
    
</template>