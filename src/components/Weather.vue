<script setup>
import { onMounted, ref, computed } from 'vue'
import { fetchWeatherApi } from 'openmeteo';
import { useTheme } from 'vuetify'

const hour = 1000 * 60 * 60
const theme = useTheme()
const model = defineModel()
const props = defineProps({
    // частота оновлення даних, дефолт 8 годин
    refreshRate: {
        type: Number,
        default: hour * 8
    },
    latitude: {
        type: Number,
        default: 50.45
    },
    longitude: {
        type: Number,
        default: 30.52
    },
    timezone: {
        type: String,
        default: "Europe/Kiev"
    }
})
const temperatureNow = ref();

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
	"daily": ["weather_code", "temperature_2m_max", "temperature_2m_min", "sunrise", "sunset", "rain_sum"],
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

    console.log('daily - ', daily)
    // console.log('daily.variables(4) - ', daily.variables(4).time())
    console.log('daily.variables(4) - ', daily.variables(4))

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
            sunrise: daily.variables(3).valuesArray(),
		    sunset: daily.variables(4).valuesArray(),
            rainSum: daily.variables(5).valuesArray(),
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
            sunrise: weatherData.daily.sunrise?.[i],
            sunset: weatherData.daily.sunset?.[i],
            rainSum: weatherData.daily.rainSum?.[i]
        })),
    }
    setCurrentTemperature()
}

function setCurrentTemperature() {
    if(model.value?.hourly) {
        temperatureNow.value = model.value.hourly.find(item => +(new Date()) - item.timestamp <= hour)
        console.log(temperatureNow.value)
    }
}

const textColor = computed(() => {
  if (props.color) {
    return props.color;
  }
  return theme.global.current.value.dark ? 'text-white' : 'text-grey-darken-1'
})

const fakeChartData = [
   40, 33, 25, 17, 3, -5, -20, -25, -15, -4, 0, 12
]

const chartsValues = computed(() => {
    // temperature: fakeChartData
    if(model.value?.hourly) {
        const now = +new Date() - hour 
        const data = model.value?.hourly
            // фільтруєм дані прибираємо минулі данні і ті що більше ніж на 12 годин в перед
            .filter(item => item.timestamp - now <= 12 * hour && item.timestamp >= now)
            
        return {
            temperature: data.map(item => item.temperature),
            windSpeed: data.map(item => item.windSpeed),
            rainSum: data.map(item => item.rainSum),
            temperature: fakeChartData
        }
    }
})

function getColorForTemperature(temperature) {
    if (temperature > 25) {
        return '#FF6633'
    }
    if(temperature > 20) {
        return '#FCC204'
    }
    if (temperature > -5 ) {
        return '#99CC33'
    }
    if (temperature > -10) {
        return '#00e6ff'
    }
    return '#00b2ff'

}

const temperatureGradients = computed(() => {
    if(chartsValues.value.temperature) {
        const colors = [...chartsValues.value.temperature]
            .sort((a,b) => b - a)
            .map(item => getColorForTemperature(item))
        return colors
    }
})

function getHour(index) {
    const now = +new Date()
    return new Date(now + hour * index * 3).getHours()
}

const test = ref(true)
</script>
<template>
    <!-- :open-on-hover="true" -->
    <v-menu
        v-if="temperatureNow"
        location="bottom"
        v-model="test"
    >
        <template v-slot:activator="{ props }">
            <div class="position-relative pt-2 pl-2 weather-wrap" v-bind="props">
                <div
                    :class="`position-absolute top-0 left-0 text-body-2 ${textColor}`"
                >
                    {{ temperatureNow.temperature.toFixed(0) }} °C
                </div>
                <div class="icon-placeholder"></div>
            </div>
        </template>
        <v-card
            width="620"
            height="400"
            class="bg-white"
        >
            
            <div class="d-flex justify-space-between mb-4 px-4">
                <template
                    v-for="(value, index) in chartsValues.temperature"
                    :key="index"
                >  
                    <span class="text-subtitle-2" v-if="index === 0 || (index + 1) % 3 === 0">
                        {{value > 0 ? '+' : ''}}{{ value.toFixed(0) }}°C
                    </span>
                </template>
            </div>
            <v-sparkline
                v-if="chartsValues.temperature"
                :gradient="temperatureGradients"
                :line-width="2"
                :model-value="chartsValues.temperature"
                :smooth="true"
                auto-draw
            >
            </v-sparkline>
            <div class="d-flex justify-space-between mt-4 px-4">
                <span v-for="(n, index) in new Array(5)" class="text-subtitle-2" :key="index">
                    {{ getHour(index) }}:00
                </span>
            </div>
            <div class="d-flex justify-space-around mt-4">
                <div class="d-flex align-center text-subtitle-2 cursor-pointer">
                    <span class="indicator bg-light-green-darken-1 mr-2"></span>
                    температура
                </div>
                <div class="d-flex align-center text-subtitle-2 cursor-pointer">
                    <span class="indicator bg-pink-darken-1 mr-2"></span>
                    опади
                </div>
                <div class="d-flex align-center text-subtitle-2 cursor-pointer">
                    <span class="indicator bg-blue-lighten-2 mr-2"></span>
                    вітер
                </div>
            </div>
        </v-card>
    </v-menu>
    
    
</template>
<style lang="scss">
.icon-placeholder {
    width: 80px;
    height: 50px;
    border-radius: 100px;
    background: grey;
}

.indicator {
    margin-top: 2px;
    width: 34px;
    height: 3px;
    display: block;
}
</style>