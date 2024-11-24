<v-card class="mx-2" width="180" height="fit-content">

  <!-- список іконка + тайтл 1 -->
  <v-list class="text-uppercase s-list" max-height="144">
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
      </template>
      Тайтл 1
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
      </template>
      Тайтл 2
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
      </template>
      Тайтл 3
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
      </template>
      Тайтл 4
    </v-list-item>
  </v-list>
  
</v-card>