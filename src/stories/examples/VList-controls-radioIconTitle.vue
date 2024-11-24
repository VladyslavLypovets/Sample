<template>

    <!-- список радіо + іконка + тайтл --> 
    <v-card class="ma-2" width="200" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-radio-group>
          <v-list-item>
            <template #prepend>
              <v-radio value="1"></v-radio>
              <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="2"></v-radio>
              <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="3"></v-radio>
              <v-icon class="opacity-100" color="error" size="32">mdi-numeric-3-box-outline</v-icon>
            </template>
            Тайтл 3
          </v-list-item>
        </v-radio-group>
      </v-list>
    </v-card>
    
</template>
