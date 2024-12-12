<template>

  <v-card width="600" height="500" class="position-relative">

    <v-speed-dial location="top center" transition="fade-transition">
      <template v-slot:activator="{ props: activatorProps }">
        <div class="position-absolute" style="bottom: 20px; right: 20px;">
          <v-btn color="primary" v-bind="activatorProps" :icon="activatorProps['aria-expanded'] === 'false' ? 'mdi-menu' : 'mdi-close'"></v-btn>
        </div>
      </template>
      <v-btn key="1" color="primary" icon="mdi-numeric-1-box-outline"></v-btn>
      <v-btn key="2" color="primary" icon="mdi-numeric-2-box-outline"></v-btn>
      <v-btn key="3" color="primary" icon="mdi-numeric-3-box-outline"></v-btn>
      <v-btn key="4" color="primary" icon="mdi-numeric-4-box-outline"></v-btn>
    </v-speed-dial>

  </v-card>

</template>