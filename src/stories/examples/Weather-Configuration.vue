<!-- змініть назву, координати, граничні температури та швидкість оновлення-->
<v-container fluid>
    <weather
        mode="block"
        placeName="Київ"
        :latitude="49.842957"
        :longitude="24.031111"
        :hotThreshold="28"
        :coldThreshold="-7"
        :precipitationThreshold="70"
        :refreshRate="60 * 60 * 1000"
    />
</v-container>