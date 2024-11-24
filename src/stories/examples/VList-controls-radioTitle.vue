<template>

    <!-- список радіо + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-radio-group>
          <v-list-item>
            <template #prepend>
              <v-radio value="1"></v-radio>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="2"></v-radio>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="3"></v-radio>
            </template>
            Тайтл 3
          </v-list-item>
        </v-radio-group>
      </v-list>
    </v-card>

</template>
