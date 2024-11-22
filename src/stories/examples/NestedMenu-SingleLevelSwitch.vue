<template>

  <s-btn id="SingleLevelSwitchMenu" width="260">Однорівневе світч меню</s-btn>

  <v-menu activator="#SingleLevelSwitchMenu" location="end">
    <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="200">
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
          <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
        </template>
        Тайтл 1
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
          <v-icon class="opacity-100" size="32" color="error">mdi-numeric-2-box-outline</v-icon>
        </template>
        Тайтл 2
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
          <v-icon class="opacity-100" size="32" color="purple">mdi-numeric-3-box-outline</v-icon>
        </template>
        Тайтл 3
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
          <v-icon class="opacity-100" size="32" color="green">mdi-numeric-4-box-outline</v-icon>
        </template>
        Тайтл 4
      </v-list-item>
    </v-list>
  </v-menu>

</template>
