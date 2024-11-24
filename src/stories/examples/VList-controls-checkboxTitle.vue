<template>

    <!-- список чекбокс + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-list-item>
          <template #prepend>
            <v-checkbox density="compact" />
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-checkbox density="compact" />
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-checkbox density="compact" />
          </template>
          Тайтл 3
        </v-list-item>
      </v-list>
    </v-card>

</template>
