<template>

    <!-- список драг + світч + тайтл + 3 крапки -->
    <v-card class="ma-2" width="240" height="fit-content">
      <v-list class="text-uppercase s-list" max-height="144">
        <v-list-item>
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
          Тайтл 1
          <template #append>
            <v-icon size="32">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
          Тайтл 2
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
          Тайтл 3
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
          Тайтл 4
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

</template>
