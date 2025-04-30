<script setup>

import { useTheme, useDisplay } from 'vuetify'
import {ref, computed} from 'vue'
import Weather from '@/components/Weather.vue'
import ExchangeRates from '@/components/ExchangeRates.vue'
import SlonLogo from '@/components/SlonLogo.vue'

const theme = useTheme()
const { mobile } = useDisplay()

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

</script>


<template>

    <v-app-bar name="app-bar" app>
      <template #prepend>
        <slon-logo class="pr-2 pr-md-4"/>
      </template>

      <v-container fluid class="pa-0 h-100">
        <div class="d-flex justify-space-between align-center h-100">
          <!-- все що зліва -->
          <div class="pa-0 d-flex align-center">
            <v-btn-group v-if="!mobile" divided class="border-s border-e h-auto">
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn
                    v-bind="props"
                    class="page-action-btn"
                    icon="mdi-numeric-1-box-outline"
                  />
                </template>
                <span>Підказка 1</span>
              </v-tooltip>
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn
                    v-bind="props"
                    class="page-action-btn"
                    icon="mdi-numeric-2-box-outline"
                  />
                </template>
                <span>Підказка 2</span>
              </v-tooltip>
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn
                    v-bind="props"
                    class="page-action-btn"
                    icon="mdi-numeric-3-box-outline"
                  />
                </template>
                <span>Підказка 3</span>
              </v-tooltip>
            </v-btn-group>
            <div class="d-flex d-md-none flex-column">
              <span class="text-med-emphasis">01.01.2022</span>
            </div>
          </div>

          <!-- все що зправа -->
          <div class="pa-0 h-100 d-flex align-center">
            <weather />
            <exchange-rates />
            <v-btn-group divided class="d-none d-md-block border-s border-e h-auto ml-2">
              <v-tooltip>
                <template #activator="{ props }">
                  <s-btn v-bind="props" class="page-action-btn" icon="mdi-numeric-4-box-outline"></s-btn>
                </template>
                <span>Підказка 4</span>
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