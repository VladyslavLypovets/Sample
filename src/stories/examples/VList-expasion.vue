<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>
  <div class="d-flex">
    <v-card class="mx-4" width="300" height="fit-content">
      <v-card-title class="ma-0 pa-0">
        <v-list-item class="border-b">
          <template #prepend>
            <v-icon>mdi-numeric-0-box-multiple-outline</v-icon>
          </template>
          <span class="text-uppercase">Віджет назва</span>
          <template #append>
            <s-btn icon="mdi-cog" @click.stop="toggle = !toggle" />
          </template>
        </v-list-item>
      </v-card-title>
      <template v-if="toggle">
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
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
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
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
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
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                </template>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-card-text>
      </template>
    </v-card>

    <v-card class="mx-4" width="300" height="fit-content">
      <v-card-title class="ma-0 pa-0">
        <v-list-item class="border-b">
          <template #prepend>
            <v-icon>mdi-numeric-0-box-multiple-outline</v-icon>
          </template>
          <span class="text-uppercase">Віджет назва</span>
          <template #append>
            <s-btn icon="mdi-cog" @click.stop="toggle = !toggle" />
          </template>
        </v-list-item>
      </v-card-title>
      <template v-if="toggle">
        <v-card-text class="pa-0">
          <v-list class="s-list" v-model="selected">
            <v-list-group value="group1">
              <template v-slot:activator="{ props }">
                <v-list-item v-bind="props" title="ГРУПА 1"> </v-list-item>
              </template>
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                </template>
              </v-list-item>
            </v-list-group>
            <v-list-group value="group2">
              <template v-slot:activator="{ props }">
                <v-list-item v-bind="props" title="ГРУПА 2"> </v-list-item>
              </template>
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                </template>
              </v-list-item>
            </v-list-group>
            <v-list-group value="group3">
              <template v-slot:activator="{ props }">
                <v-list-item v-bind="props" title="ГРУПА 3"> </v-list-item>
              </template>
              <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                </template>
              </v-list-item>
              <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                </template>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-card-text>
      </template>
    </v-card>

    <v-card class="mx-4" width="300" height="fit-content">
      <v-card-title class="ma-0 pa-0">
        <v-list-item class="border-b">
          <template #prepend>
            <v-icon>mdi-numeric-0-box-multiple-outline</v-icon>
          </template>
          <span class="text-uppercase">Віджет назва</span>
          <template #append>
            <s-btn icon="mdi-cog" @click.stop="toggle = !toggle" />
          </template>
        </v-list-item>
      </v-card-title>
      <template v-if="toggle">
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
      </template>
    </v-card>
  </div>
</template>
