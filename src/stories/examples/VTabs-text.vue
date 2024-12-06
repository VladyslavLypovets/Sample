<v-tabs class="add-slider">
    <v-tab id="tab-1" value="1">Перший</v-tab>
    <v-tab id="tab-2" value="2">Другий</v-tab>
    <v-tab id="tab-3" value="3">Третій</v-tab>
    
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