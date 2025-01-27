<script setup>

import { ref } from 'vue'
import SSearchField from 'shared/SSearchField'

const search = ref('')

</script>

<template>

  <s-search-field v-model="search" max-width="24ch"/>
  
</template>
