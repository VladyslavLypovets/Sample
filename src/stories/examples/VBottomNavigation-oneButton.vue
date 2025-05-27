<script setup>

import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

</script>


<v-bottom-navigation v-if="mobile">
  <v-btn value="single" :active="false" class="max-width-100">
    <v-icon>mdi-numeric-1-circle-outline</v-icon>
  </v-btn>
</v-bottom-navigation>