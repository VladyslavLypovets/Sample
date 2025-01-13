<script setup>
import { onMounted, ref, computed } from 'vue'
import { fetchWeatherApi } from 'openmeteo';
import { useTheme } from 'vuetify'
import WeatherCharts from './WeatherCharts.vue'

const hour = 1000 * 60 * 60
const day = 1000 * 60 * 60 * 24
const theme = useTheme()
const model = defineModel()
const props = defineProps({
    // частота оновлення даних, дефолт 8 годин
    refreshRate: {
        type: Number,
        default: hour
    },
    latitude: {
        type: Number,
        default: 50.412889
    },
    longitude: {
        type: Number,
        default: 30.644694
    },
    timezone: {
        type: String,
        default: "Europe/Kiev"
    }
})
const temperatureNow = ref();

const daysNames = ref([
    `сьогодні, ${new Date().toLocaleDateString('ua', {weekday: 'short'})}`,
    `завтра, ${new Date(+new Date() + day).toLocaleDateString('ua', {weekday: 'short'})}`,
    `${new Date(+new Date() + day * 2).toLocaleDateString('ua', {weekday: 'long'})}`,
    `${new Date(+new Date() + day * 3).toLocaleDateString('ua', {weekday: 'long'})}`,
    `${new Date(+new Date() + day * 4).toLocaleDateString('ua', {weekday: 'long'})}`,
]);

onMounted(updateDataIfNeeded)

function updateDataIfNeeded() {
    const lastUpdateTimeAgo = +(new Date()) - (model.value?.timestamp || 0)
    const isDataShouldBeUpdated = lastUpdateTimeAgo >= props.refreshRate
    let nextUpdateTime = 0
    // перевіряємо чи дані не застаріли
    if(isDataShouldBeUpdated) {
        fetchNewData()
        nextUpdateTime = props.refreshRate
    } else {
        nextUpdateTime = props.refreshRate - lastUpdateTimeAgo
        setCurrentTemperature()
    }
    setTimeout(updateDataIfNeeded, nextUpdateTime)
}

async function fetchNewData() {
    const params = {
	"latitude": props.latitude,
	"longitude": props.longitude,
	"hourly": ["temperature_2m", "precipitation_probability", "wind_speed_10m", "weather_code"],
	"daily": ["weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset", "precipitation_probability_max"],
    "timezone": props.timezone,
	"forecast_days": 5,
    "daily_units": {
        "sunrise": "iso8601",
        "sunset": "iso8601"
    }
    };
    const url = "https://api.open-meteo.com/v1/forecast";
    const responses = await fetchWeatherApi(url, params);

    // Helper function to form time ranges
    const range = (start, stop, step) =>
        Array.from({ length: (stop - start) / step }, (_, i) => start + i * step);

    // Process first location. Add a for-loop for multiple locations or weather models
    const response = responses[0];

    // Attributes for timezone and location
    const utcOffsetSeconds = response.utcOffsetSeconds();

    const hourly = response.hourly();
    const daily = response.daily();

    // Note: The order of weather variables in the URL query and the indices below need to match!
    const weatherData = {
        hourly: {
            time: range(Number(hourly.time()), Number(hourly.timeEnd()), hourly.interval()).map(
                (t) => new Date((t + utcOffsetSeconds) * 1000)
            ),
            temperature2m: hourly.variables(0).valuesArray(),
            precipitationProbability: hourly.variables(1).valuesArray(),
            windSpeed10m: hourly.variables(2).valuesArray(),
            weatherCode: hourly.variables(3).valuesArray(),
        },
        daily: {
            time: range(Number(daily.time()), Number(daily.timeEnd()), daily.interval()).map(
                (t) => new Date((t + utcOffsetSeconds) * 1000)
            ),
            weatherCode: daily.variables(0).valuesArray(),
            temperature2mMax: daily.variables(1).valuesArray(),
            temperature2mMin: daily.variables(2).valuesArray(),
            sunrise: daily.variables(3).valuesInt64(0),
		    sunset: daily.variables(4).valuesInt64(0),
            rainSum: daily.variables(5).valuesArray(),
            precipitationProbabilityMax: daily.variables(5).valuesArray(),
        }
    };
    model.value = {
        timestamp: +(new Date()),
        hourly: weatherData.hourly.time.map((item, i) => ({
            timestamp: +weatherData.hourly.time?.[i],
            temperature: weatherData.hourly.temperature2m?.[i],
            precipitationProbability: weatherData.hourly.precipitationProbability?.[i],
            windSpeed: weatherData.hourly.windSpeed10m?.[i],
            weatherCode: weatherData.daily.weatherCode?.[i],
        })),
        daily: weatherData.daily.time.map((item, i) => ({
            timestamp: +weatherData.daily.time?.[i],
            weatherCode: weatherData.daily.weatherCode?.[i],
            temperatureMax: weatherData.daily.temperature2mMax?.[i],
            temperatureMin: weatherData.daily.temperature2mMin?.[i],
            precipitationProbabilityMax: weatherData.daily.precipitationProbabilityMax?.[i],
        })),
        sunrise: Number(weatherData.daily.sunrise) * 1000,
        sunset: Number(weatherData.daily.sunset) * 1000,
    }
    setCurrentTemperature()
}

function setCurrentTemperature() {
    if(model.value?.hourly) {
        temperatureNow.value = model.value.hourly.find(item => +(new Date()) - item.timestamp <= hour)
    }
}

function getTimeInFormat(timestamp) {
    const date = new Date(timestamp);
    return `${date.getHours()}:${date.getMinutes()}`
}

function temperatureFormat(temperature) {
    return temperature > 0 ? `+${+temperature.toFixed(0)}` : +temperature.toFixed(0)
}

const textColor = computed(() => {
  if (props.color) {
    return props.color;
  }
  return theme.global.current.value.dark ? 'text-white' : 'text-grey-darken-1'
})

function getColor(temperature) {
    if (temperature >= 28) {
        return 'hot'
    }
    if(temperature <= -7) {
        return 'cold'
    }
    return textColor.value
}

function getColorForPrecipitationProbability(rainSum) {
    if (rainSum >= 70) {
        return 'heavy-precipitation'
    }
    return textColor.value
}


const test = ref(true)
</script>
<template>
        <!-- :open-on-hover="true" -->
    <v-menu
        v-if="temperatureNow"
        location="bottom"
        v-model="test"
        :close-on-content-click="false"
    >
        <template v-slot:activator="{ props }">
            <div class="position-relative pt-2 pl-2 weather-wrap" v-bind="props">
                <div
                    :class="`position-absolute top-0 left-0 text-body-2 ${textColor}`"
                >
                    {{ temperatureFormat(temperatureNow.temperature) }} °C
                </div>
                <div class="icon-placeholder"></div>
            </div>
        </template>
        <VCard width="620" max-width="100%" class="py-4" v-if="model">
            <VRow class="mb-3">
                <VCol
                    sm="3"
                    class="d-flex justify-center align-center"
                >
                    <span :class="`text-h6 ${textColor}`">
                        {{ getTimeInFormat(model.sunrise) }}
                    </span>
                </VCol>
                <VCol
                    sm="6"
                    class="d-flex justify-center align-center"
                >
                    <span :class="`text-h4 ${textColor}`">
                        {{ temperatureNow.temperature.toFixed(0) }}°C
                    </span>
                    
                </VCol>
                <VCol
                    sm="3"
                    class="d-flex justify-center align-center"
                >
                    <span :class="`text-h6 ${textColor}`">
                        {{ getTimeInFormat(model.sunset) }}
                    </span>
                </VCol>
            </VRow>
            <div class="d-flex mb-3">
                <div class="w-100 d-flex flex-column align-center" v-for="(day, index) in daysNames" :key="index">
                    <span :class="`text-caption text-uppercase ${textColor}`">{{ day }}</span>
                    <div class="icon my-2"></div>
                    <p>
                        <span :class="`text-h6 ${getColor(model.daily[index].temperatureMax)}`">
                            {{ temperatureFormat(model.daily[index].temperatureMax) + ' ' }}
                        </span>
                        <span :class="`text-h6 ${getColor(model.daily[index].temperatureMax)}`">
                            {{temperatureFormat(model.daily[index].temperatureMin)}}
                        </span>
                    </p>
                    <!-- <p :class="`d-flex align-center ${getColorForPrecipitationProbability(model.daily[index].rainSum)}`"> -->
                    <p :class="`d-flex align-center ${getColorForPrecipitationProbability(model.daily[index].precipitationProbabilityMax)}`">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 2.82715L8.4375 3.45715C8.4375 3.45715 7.4775 4.54465 6.51 5.95465C5.5425 7.36465 4.5 9.05215 4.5 10.6721C4.5 11.8656 4.97411 13.0102 5.81802 13.8541C6.66193 14.698 7.80653 15.1721 9 15.1721C10.1935 15.1721 11.3381 14.698 12.182 13.8541C13.0259 13.0102 13.5 11.8656 13.5 10.6721C13.5 9.05215 12.4575 7.36465 11.49 5.95465C10.5225 4.54465 9.5625 3.45715 9.5625 3.45715L9 2.82715ZM9 5.17465C9.33 5.56465 9.63 5.88715 10.26 6.80215C11.1675 8.12215 12 9.80215 12 10.6721C12 12.3371 10.665 13.6721 9 13.6721C7.335 13.6721 6 12.3371 6 10.6721C6 9.80215 6.8325 8.12215 7.74 6.80215C8.37 5.88715 8.67 5.56465 9 5.17465Z" fill="currentColor"/>
                        </svg>
                        {{ model.daily[index].precipitationProbabilityMax.toFixed(0) }}%
                    </p>
                </div>
            </div>
            <WeatherCharts :data="model.hourly"/>
        </VCard>
    </v-menu>
    
    
</template>
<style lang="scss">
.icon-placeholder {
    width: 80px;
    height: 50px;
    border-radius: 100px;
    background: grey;
}

.hot {
    color: #FFA800;
}
.cold {
    color: #36B9FF;
}
.heavy-precipitation {
    color: #EB2DCB;
}
</style>