<template>

<v-speed-dial location="top center" transition="slide-y-reverse-transition">
        <template v-slot:activator="{ props: activatorProps }">
          <v-fab v-bind="activatorProps" size="large" icon="mdi-cog"></v-fab>
        </template>

        <v-btn key="1" icon="mdi-numeric-1-box-outline"></v-btn>
        <v-btn key="2" icon="mdi-numeric-2-box-outline"></v-btn>
        <v-btn key="3" icon="mdi-numeric-3-box-outline"></v-btn>
        <v-btn key="4" icon="mdi-numeric-4-box-outline"></v-btn>
</v-speed-dial>

</template>