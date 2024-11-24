<template>

    <!-- список світч + іконка + тайтл -->
    <v-card class="ma-2" width="200" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
          </template>
          Тайтл 3
        </v-list-item>
      </v-list>
    </v-card>

</template>
