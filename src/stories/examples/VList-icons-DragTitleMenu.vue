<v-card class="ma-2" width="200" height="fit-content">

  <!-- список драг + іконка + тайтл + меню -->
  <v-list class="s-list">
    <v-list-item>
      <template #prepend>
        <v-icon> mdi-drag-vertical </v-icon>
        <v-icon> mdi-numeric-1-box-outline </v-icon>
      </template>
      Тайтл 1
      <template #append>
        <v-icon size="24">mdi-dots-vertical</v-icon>
      </template>
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon> mdi-drag-vertical </v-icon>
        <v-icon> mdi-numeric-2-box-outline </v-icon>
      </template>
      Тайтл 2
      <template #append>
        <v-icon size="24">mdi-dots-vertical</v-icon>
      </template>
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon> mdi-drag-vertical </v-icon>
        <v-icon class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
      </template>
      Тайтл 3
      <template #append>
        <v-icon size="24">mdi-dots-vertical</v-icon>
      </template>
    </v-list-item>
  </v-list>

</v-card>