<!-- горизонтальна група кнопок (висота регулюється у контейнері) -->
<v-container height="300">
    <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
    <v-btn-group divided class="fill-height">

        <v-tooltip>
        <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-1-circle-outline" class="fill-height"></s-btn>
        </template>
        <span>Підказка 1</span>
        </v-tooltip>

        <v-tooltip>
        <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-2-circle-outline" class="fill-height"></s-btn>
        </template>
        <span>Підказка 2</span>
        </v-tooltip>

        <v-tooltip>
        <template #activator="{ props }">
            <s-btn v-bind="props" icon="mdi-numeric-3-circle-outline" class="fill-height"></s-btn>
        </template>
        <span>Підказка 3</span>
        </v-tooltip>
        
    </v-btn-group>
</v-container>