<template>
  <div class="d-flex">

    <!-- список аватар + тайтл -->
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Lena" src="/avatars/ava-lena.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Vika" src="/avatars/ava-vika.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Alena" src="/avatars/ava-alena.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 3
        </v-list-item>
      </v-list>
    </v-card>

    <!-- список світч + аватар + тайтл -->
    <v-card class="mx-2" width="200" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Lena" src="/avatars/ava-lena.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Vika" src="/avatars/ava-vika.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Alena" src="/avatars/ava-alena.jpg"></v-img>
            </v-avatar>
          </template>
          Тайтл 3
        </v-list-item>
      </v-list>
    </v-card>

    <!-- список аватар + тайтл + сабтайтл -->
    <v-card class="ma-2" width="180" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 1</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 2</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 3</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-card>

    <!-- список світч + аватар + тайтл + сабтайтл -->
    <v-card class="ma-2" width="220" height="fit-content">
      <v-list class="s-list">
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 1</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 2</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
            </v-avatar>
          </template>
          <v-list-item-title>Тайтл 3</v-list-item-title>
          <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-card>

  </div>
</template>
