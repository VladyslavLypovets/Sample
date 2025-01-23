<script setup>
import { ref, reactive } from 'vue'
import { useTitle } from '@vueuse/core'

useTitle('Shared сторінка')

const labels = ref({ 0: 'SU', 1: 'MO', 2: 'TU', 3: 'WED', 4: 'TH', 5: 'FR', 6: 'SA' })
const expand = ref(false)
const time = ref(0)
const forecast = reactive([
  { day: 'Tuesday', icon: 'mdi-white-balance-sunny', temp: '24\xB0/12\xB0' },
  { day: 'Wednesday', icon: 'mdi-white-balance-sunny', temp: '22\xB0/14\xB0' },
  { day: 'Thursday', icon: 'mdi-cloud', temp: '25\xB0/15\xB0' }
])

function exampleHandler() {
  console.log("Hello")
}
</script>

<template>
  <!-- Код фрагменту, який має відобразитись в menu-toolbar основного шаблону -->
  <Teleport to="#slon-menu-toolbar">
    <v-btn @click="exampleHandler">Magic</v-btn>
  </Teleport>

  <v-container class="d-flex" fluid>
    <v-card class="mx-auto" max-width="368" title="REMOTE SHAREDCARD">
      <v-card-item title="Сан Франциско">
        <template v-slot:subtitle>
          <v-icon class="me-1 pb-1" color="error" icon="mdi-alert" size="18"></v-icon>

          Попередження про екстремальні погодні умови
        </template>
      </v-card-item>

      <v-card-text class="py-0">
        <v-row align="center" no-gutters>
          <v-col class="text-h2" cols="6"> 64&deg;F </v-col>

          <v-col class="text-right" cols="6">
            <v-icon color="error" icon="mdi-weather-hurricane" size="88"></v-icon>
          </v-col>
        </v-row>
      </v-card-text>

      <div class="d-flex py-3 justify-space-between">
        <v-list-item density="compact" prepend-icon="mdi-weather-windy">
          <v-list-item-subtitle>90 km/h</v-list-item-subtitle>
        </v-list-item>

        <v-list-item density="compact" prepend-icon="mdi-weather-pouring">
          <v-list-item-subtitle>48%</v-list-item-subtitle>
        </v-list-item>
      </div>

      <v-expand-transition>
        <div v-if="expand">
          <div class="py-2">
            <v-slider
              v-model="time"
              :max="6"
              :step="1"
              :ticks="labels"
              class="mx-4"
              color="primary"
              density="compact"
              show-ticks="always"
              thumb-size="10"
              hide-details
            ></v-slider>
          </div>

          <v-list class="bg-transparent">
            <v-list-item
              v-for="item in forecast"
              :key="item.day"
              :append-icon="item.icon"
              :subtitle="item.temp"
              :title="item.day"
            >
            </v-list-item>
          </v-list>
        </div>
      </v-expand-transition>

      <v-divider></v-divider>

      <v-card-actions>
        <v-btn :text="!expand ? 'Full Report' : 'Hide Report'" @click="expand = !expand"></v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
