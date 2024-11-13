<template>
  // список зі світчами у формі
  <s-form title="ТАЙТЛ" cardTextClass="pa-0" width="220" height="266" variant="close">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="220"> Світч список у формі</s-btn>
    </template>

    <v-list class="s-list cursor-pointer">
      <v-list-item title="ТАЙТЛ 1">
        <template #prepend>
          <v-switch class="mr-3" density="compact" @click.stop="" />
        </template>
      </v-list-item>
      <v-list-item title="ТАЙТЛ 2">
        <template #prepend>
          <v-switch class="mr-3" density="compact" @click.stop="" />
        </template>
      </v-list-item>
      <v-list-item title="ТАЙТЛ 3">
        <template #prepend>
          <v-switch class="mr-3" density="compact" @click.stop="" />
        </template>
      </v-list-item>
      <v-list-item title="ТАЙТЛ 4">
        <template #prepend>
          <v-switch class="mr-3" density="compact" @click.stop="" />
        </template>
      </v-list-item>
    </v-list>
  </s-form>

  // список з радіогрупою у формі
  <s-form title="ТАЙТЛ" cardTextClass="pa-0" width="220" height="262" variant="edit">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="220"> Радіо список у формі</s-btn>
    </template>

    <v-list class="s-list cursor-pointer">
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