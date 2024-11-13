<template>
  <div class="d-flex">

    // список світч + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list text-uppercase">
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

    // список радіо + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list text-uppercase">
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

    // список чекбокс + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list text-uppercase">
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

    // список світч + іконка + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list">
        <v-list-item title="Тайтл 1">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 2">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 3">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    // список радіо + іконка + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list">
        <v-radio-group>
          <v-list-item title="Тайтл 1">
            <template #prepend>
              <v-radio value="1"></v-radio>
              <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item title="Тайтл 2">
            <template #prepend>
              <v-radio value="2"></v-radio>
              <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
            </template>
          </v-list-item>
          <v-list-item title="Тайтл 3">
            <template #prepend>
              <v-radio value="3"></v-radio>
              <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
            </template>
          </v-list-item>
        </v-radio-group>
      </v-list>
    </v-card>

    // список драг + світч + тайтл + 3 крапки
    <v-card class="mx-2" width="210" height="fit-content">
      <v-list class="s-list" max-height="144">
        <v-list-item title="Тайтл 1" append-icon="mdi-dots-vertical">
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 2" append-icon="mdi-dots-vertical">
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 3" append-icon="mdi-dots-vertical">
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 4" append-icon="mdi-dots-vertical">
          <template #prepend>
            <v-icon size="32">mdi-drag-vertical</v-icon>
            <v-switch class="ml-3" density="compact" />
          </template>
        </v-list-item>
      </v-list>
    </v-card>

  </div>
</template>
