<template>
  <div class="d-flex">

    <!-- список іконка + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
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

    <!-- список іконка + тайтл + сабтайтл -->
    <v-card class="ma-2" width="180" height="fit-content">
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

    <!-- список іконка + тайтл + шеврон -->
    <v-card class="ma-2" width="180" height="fit-content">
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

    <!-- список драг + іконка + тайтл + 3 крапки -->
    <v-card class="ma-2" width="200" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <template #prepend>
            <v-icon size="32"> mdi-drag-vertical </v-icon>
            <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
          </template>
          Тайтл 1
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-icon size="32"> mdi-drag-vertical </v-icon>
            <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
          </template>
          Тайтл 2
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-icon size="32"> mdi-drag-vertical </v-icon>
            <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
          </template>
          Тайтл 3
          <template #append>
            <v-icon size="24">mdi-dots-vertical</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

  </div>
</template>
