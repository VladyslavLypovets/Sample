<template>
  <div class="d-flex">

    <!-- список світч + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-list-item>
          <template #prepend>
            <v-switch density="compact" />
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch density="compact" />
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch density="compact" />
          </template>
          Тайтл 3
        </v-list-item>
      </v-list>
    </v-card>

    <!-- список радіо + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="text-uppercase s-list">
        <v-radio-group>
          <v-list-item>
            <template #prepend>
              <v-radio value="1"></v-radio>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="2"></v-radio>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-radio value="3"></v-radio>
            </template>
            Тайтл 3
          </v-list-item>
        </v-radio-group>
      </v-list>
    </v-card>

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

  </div>
</template>
