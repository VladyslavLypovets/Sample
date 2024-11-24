<v-card class="ma-2" width="180" height="fit-content">
  
  <!-- список іконка + тайтл + сабтайтл 1 -->
  <v-list class="s-list">
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
      </template>
      <v-list-item-title>Тайтл 1</v-list-item-title>
      <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
    </v-list-item>       
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
      </template>
      <v-list-item-title>Тайтл 2</v-list-item-title>
      <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
    </v-list-item>       
    <v-list-item>
      <template #prepend>
        <v-icon class="opacity-100" color="error" size="32"> mdi-numeric-3-box-outline </v-icon>
      </template>
      <v-list-item-title>Тайтл 3</v-list-item-title>
      <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
    </v-list-item>                   
  </v-list>

</v-card>