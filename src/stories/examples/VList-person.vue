<template>
  <div class="d-flex">

    // список аватар + тайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list text-uppercase">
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

    // список світч + аватар + тайтл
    <v-card class="mx-2" width="200" height="fit-content">
      <v-list class="s-list text-uppercase">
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

    // список аватар + тайтл + сабтайтл
    <v-card class="mx-2" width="180" height="fit-content">
      <v-list class="s-list">
        <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
          <template #prepend>
            <v-avatar>
              <v-img alt="Lena" src="/avatars/ava-lena.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
          <template #prepend>
            <v-avatar>
              <v-img alt="Vika" src="/avatars/ava-vika.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
          <template #prepend>
            <v-avatar>
              <v-img alt="Alena" src="/avatars/ava-alena.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    // список світч + аватар + тайтл + сабтайтл
    <v-card class="mx-2" width="200" height="fit-content">
      <v-list class="s-list">
        <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Lena" src="/avatars/ava-lena.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Vika" src="/avatars/ava-vika.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
        <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
          <template #prepend>
            <v-switch class="mr-3" density="compact" />
            <v-avatar>
              <v-img alt="Alena" src="/avatars/ava-alena.jpg"></v-img>
            </v-avatar>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

  </div>
</template>
