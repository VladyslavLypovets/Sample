<template>

  <!-- список зі світчами у формі -->
  <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="266" variant="edit">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="220"> Світч-список у формі</s-btn>
    </template>

    <v-list class="text-uppercase text-truncate s-list">
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" />
        </template>
        Тайтл 1
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" />
        </template>
        Тайтл 2
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" />
        </template>
        Тайтл 3
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" />
        </template>
        Тайтл 4
      </v-list-item>
    </v-list>
    
  </s-form>

</template>