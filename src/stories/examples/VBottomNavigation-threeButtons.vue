<script setup>

import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

</script>


<v-bottom-navigation v-if="mobile">

    <v-btn value="first" :active="false">
      <v-icon>mdi-numeric-1-circle-outline</v-icon>
    </v-btn>

    <v-divider vertical/>

    <v-btn value="second" :active="false">
      <v-icon>mdi-numeric-2-circle-outline</v-icon>
    </v-btn>

    <v-divider vertical/>

    <v-btn value="third" :active="false">
      <v-icon>mdi-numeric-3-circle-outline</v-icon>
    </v-btn>
    
</v-bottom-navigation>