<v-card class="ma-2" width="180" height="fit-content">

  <!-- список іконка + тайтл + шеврон 1 -->
  <v-list class="text-uppercase s-list" max-height="144">
    <v-list-item>
      <template #prepend>
        <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
      </template>
      Тайтл 1
      <template #append>
        <v-icon size="24">mdi-chevron-right</v-icon>
      </template>
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
      </template>
      Тайтл 2
      <template #append>
        <v-icon size="24">mdi-chevron-right</v-icon>
      </template>
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon class="opacity-100" color="error" size="32">mdi-numeric-3-box-outline</v-icon>
      </template>
      Тайтл 3
      <template #append>
        <v-icon size="24">mdi-chevron-right</v-icon>
      </template>
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon class="opacity-100" color="warning" size="32">mdi-numeric-4-box-outline</v-icon>
      </template>
      Тайтл 4
      <template #append>
        <v-icon size="24">mdi-chevron-right</v-icon>
      </template>
    </v-list-item>
  </v-list>

</v-card>