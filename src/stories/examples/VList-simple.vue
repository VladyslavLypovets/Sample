<template>
  <div class="d-flex">

    <!-- однорядний список (тайтл) -->
    <v-card class="ma-2" width="120" height="fit-content">
      <v-list class="s-list text-uppercase">
        <v-list-item>Тайтл 1</v-list-item>
        <v-list-item>Тайтл 2</v-list-item>
        <v-list-item>Тайтл 3</v-list-item>
      </v-list>
    </v-card>

    <!-- дворядний список (тайтл + сабтайтл) -->
    <v-card class="ma-2" width="120" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <v-list-item-title>Тайтл 1</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <v-list-item-title>Тайтл 2</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <v-list-item-title>Тайтл 3</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
        </v-list-item>            
      </v-list>
    </v-card>

    <!-- трирядний список (тайтл + сабтайтл + сабтайтл) -->
    <v-card class="ma-2" width="160" height="fit-content">
      <v-list class="s-list">
        <v-list-item title="Тайтл 1">
          <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
          <v-list-item-subtitle>Сабсабтайтл 1</v-list-item-subtitle>
        </v-list-item>
        <v-list-item title="Тайтл 2">
          <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
          <v-list-item-subtitle>Сабсабтайтл 2</v-list-item-subtitle>
        </v-list-item>
        <v-list-item title="Тайтл 3">
          <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
          <v-list-item-subtitle>Сабсабтайтл 3</v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-card>
        
  </div>
</template>
