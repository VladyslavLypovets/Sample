<v-tabs class="add-slider">
    <v-tab id="tab-1" prepend-icon="mdi-numeric-1-circle-outline" value="1">Перша</v-tab>
    <v-tab id="tab-2" prepend-icon="mdi-numeric-2-circle-outline" value="2">Друга</v-tab>
    <v-tab id="tab-3" prepend-icon="mdi-numeric-3-circle-outline" value="3">Третя</v-tab>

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