<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>
  
  <!-- розгортаємий список без cardTitle (без назви віджета) 1 -->
  <v-card class="mx-4" width="320" height="fit-content">
    <v-card-text class="pa-0">
      <v-list class="s-list" v-model="selected">
        <v-list-group value="group1">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" title="ГРУПА 1">
              <template #prepend>
                <v-icon size="32">mdi-numeric-1-circle</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item title="ТАЙТЛ 1">
            <template #prepend>
              <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item title="ТАЙТЛ 2">
            <template #prepend>
              <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item class="border-b" title="ТАЙТЛ 3">
            <template #prepend>
              <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
            </template>
          </v-list-item>
        </v-list-group>
        <v-list-group value="group2">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" title="ГРУПА 2">
              <template #prepend>
                <v-icon size="32">mdi-numeric-2-circle</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item title="ТАЙТЛ 1">
            <template #prepend>
              <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item title="ТАЙТЛ 2">
            <template #prepend>
              <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item class="border-b" title="ТАЙТЛ 3">
            <template #prepend>
              <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
            </template>
          </v-list-item>
        </v-list-group>
        <v-list-group value="group3">
          <template v-slot:activator="{ props }">
            <v-list-item v-bind="props" title="ГРУПА 3">
              <template #prepend>
                <v-icon size="32">mdi-numeric-3-circle</v-icon>
              </template>
            </v-list-item>
          </template>
          <v-list-item title="ТАЙТЛ 1">
            <template #prepend>
              <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item title="ТАЙТЛ 2">
            <template #prepend>
              <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item class="border-b" title="ТАЙТЛ 3">
            <template #prepend>
              <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
            </template>
          </v-list-item>
        </v-list-group>
      </v-list>
    </v-card-text>
  </v-card>

</template>
