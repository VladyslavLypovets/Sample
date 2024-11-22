<template>
  <!-- список зі світчами у формі -->
  <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="266" variant="close">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="220"> Світч список у формі</s-btn>
    </template>

    <v-list class="s-list text-uppercase text-truncate">
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" @click.stop="" />
        </template>
        Тайтл 1
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" @click.stop="" />
        </template>
        Тайтл 2
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" @click.stop="" />
        </template>
        Тайтл 3
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-1 mr-1" density="compact" @click.stop="" />
        </template>
        Тайтл 4
      </v-list-item>
    </v-list>
    
  </s-form>

  <!-- список з радіогрупою у формі -->
  <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="262" variant="edit">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="220"> Радіо список у формі</s-btn>
    </template>

    <v-list class="s-list text-uppercase text-truncate">
      <v-radio-group>
        <v-list-item>
          <template #prepend>
            <v-radio value="1" />
          </template>
          Тайтл 1
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-radio value="2" />
          </template>
          Тайтл 2
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-radio value="3" />
          </template>
          Тайтл 3
        </v-list-item>
        <v-list-item>
          <template #prepend>
            <v-radio value="4" />
          </template>
          Тайтл 4
        </v-list-item>
      </v-radio-group>
    </v-list>

  </s-form>
</template>