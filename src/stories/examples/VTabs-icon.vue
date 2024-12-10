<v-tabs class="add-slider">
    <v-tab id="tab-1" value="1">
      <v-icon>mdi-numeric-1-circle-outline</v-icon>
    </v-tab>
    <v-tab id="tab-2" value="2">
      <v-icon>mdi-numeric-2-circle-outline</v-icon>
    </v-tab>
    <v-tab id="tab-3" value="3">
      <v-icon>mdi-numeric-3-circle-outline</v-icon>
    </v-tab>
    
    <!-- підказки до табів (subling активатор) -->
    <v-tooltip activator="#tab-1">
        <span>Перша підказка</span>
    </v-tooltip>
    <v-tooltip activator="#tab-2">
        <span>Друга підказка</span>
    </v-tooltip>
    <v-tooltip activator="#tab-3">
        <span>Третя підказка</span>
    </v-tooltip>
</v-tabs>