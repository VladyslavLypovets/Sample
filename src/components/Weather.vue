<script setup>
import { onMounted, ref, computed } from 'vue'
import { fetchWeatherApi } from 'openmeteo'
import { useTheme, useDisplay } from 'vuetify'
import WeatherContent from './WeatherContent.vue'
import { parse, isWithinInterval } from 'date-fns'

const timezone = 'Europe/Kiev'
const hour = 1000 * 60 * 60
const day = 1000 * 60 * 60 * 24
const theme = useTheme()
const model = defineModel()
const props = defineProps({
  mode: {
    type: String,
    default: 'menu'
  },
  // частота оновлення даних, дефолт 1 година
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
  hotThreshold: {
    type: Number,
    default: 28
  },
  coldThreshold: {
    type: Number,
    default: -7
  },
  precipitationThreshold: {
    type: Number,
    default: 70
  },
  defaultTextColorClass: String,
  placeName: String
})
const { mobile } = useDisplay()
const temperatureNow = ref()
const defaultActiveChart = ref('weather')

const daysNames = ref()

onMounted(updateDataIfNeeded)

function updateDataIfNeeded() {
  const lastUpdateTimeAgo = +new Date() - (model.value?.timestamp || 0)
  const isDataShouldBeUpdated = lastUpdateTimeAgo >= props.refreshRate
  let nextUpdateTime = 0
  setDaysNames()
  // перевіряємо чи дані не застаріли
  if (isDataShouldBeUpdated) {
    fetchNewData()
    nextUpdateTime = props.refreshRate
  } else {
    nextUpdateTime = props.refreshRate - lastUpdateTimeAgo
    setCurrentTemperatureAndActiveChart()
  }
  setTimeout(updateDataIfNeeded, nextUpdateTime)
}

function setDaysNames() {
  const weekDays = {
    Mon: {
      short: 'пн',
      long: 'понеділок'
    },
    Tue: {
      short: 'вт',
      long: 'вівторок'
    },
    Wed: {
      short: 'ср',
      long: 'середа'
    },
    Thu: {
      short: 'чт',
      long: 'четвер'
    },
    Fri: {
      short: 'пт',
      long: 'пʼятниця'
    },
    Sat: {
      short: 'сб',
      long: 'субота'
    },
    Sun: {
      short: 'нд',
      long: 'неділя'
    }
  }
  const nextFiveDaysEnShort = [
      new Date().toLocaleDateString('en', { weekday: 'short' }),
      new Date(+new Date() + day).toLocaleDateString('en', { weekday: 'short' }),
      new Date(+new Date() + day * 2).toLocaleDateString('en', { weekday: 'short' }),
      new Date(+new Date() + day * 3).toLocaleDateString('en', { weekday: 'short' }),
      new Date(+new Date() + day * 4).toLocaleDateString('en', { weekday: 'short' }),
  ]

  daysNames.value = nextFiveDaysEnShort.map((name, index) => {
    if (index === 0) {
      return `сьогодні, ${weekDays[name].short}`
    }
    if (index === 1) {
      return `завтра, ${weekDays[name].short}`
    }
    return weekDays[name].long
  })
}

async function fetchNewData() {
  const params = {
    latitude: props.latitude,
    longitude: props.longitude,
    hourly: ['temperature_2m', 'precipitation_probability', 'wind_speed_10m', 'weather_code'],
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'precipitation_probability_max'
    ],
    timezone,
    forecast_days: 5,
    daily_units: {
      sunrise: 'iso8601',
      sunset: 'iso8601'
    }
  }
  const url = 'https://api.open-meteo.com/v1/forecast'
  const responses = await fetchWeatherApi(url, params)

  // Helper function to form time ranges
  const range = (start, stop, step) =>
    Array.from({ length: (stop - start) / step }, (_, i) => start + i * step)

  // Process first location. Add a for-loop for multiple locations or weather models
  const response = responses[0]

  // Attributes for timezone and location
  const utcOffsetSeconds = response.utcOffsetSeconds()

  const hourly = response.hourly()
  const daily = response.daily()

  // Note: The order of weather variables in the URL query and the indices below need to match!
  const weatherData = {
    hourly: {
      time: range(Number(hourly.time()), Number(hourly.timeEnd()), hourly.interval()).map(
        (t) => new Date((t + utcOffsetSeconds) * 1000)
      ),
      temperature2m: hourly.variables(0).valuesArray(),
      precipitationProbability: hourly.variables(1).valuesArray(),
      windSpeed10m: hourly.variables(2).valuesArray(),
      weatherCode: hourly.variables(3).valuesArray()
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
      precipitationProbabilityMax: daily.variables(5).valuesArray()
    }
  }
  model.value = {
    timestamp: +new Date(),
    hourly: weatherData.hourly.time.map((item, i) => ({
      timestamp: +weatherData.hourly.time?.[i],
      temperature: weatherData.hourly.temperature2m?.[i],
      precipitationProbability: weatherData.hourly.precipitationProbability?.[i],
      windSpeed: weatherData.hourly.windSpeed10m?.[i],
      weatherCode: weatherData.daily.weatherCode?.[i]
    })),
    daily: weatherData.daily.time.map((item, i) => ({
      timestamp: +weatherData.daily.time?.[i],
      weatherCode: weatherData.daily.weatherCode?.[i],
      temperatureMax: weatherData.daily.temperature2mMax?.[i],
      temperatureMin: weatherData.daily.temperature2mMin?.[i],
      precipitationProbabilityMax: weatherData.daily.precipitationProbabilityMax?.[i]
    })),
    sunrise: Number(weatherData.daily.sunrise) * 1000,
    sunset: Number(weatherData.daily.sunset) * 1000
  }
  setCurrentTemperatureAndActiveChart()
}

function setCurrentTemperatureAndActiveChart() {
  if (model.value?.hourly) {
    const tempNow = model.value.hourly.find((item) => +new Date() - item.timestamp <= hour)
    temperatureNow.value = {
      ...tempNow,
      weatherCode:
        tempNow.weatherCode !== undefined ? tempNow.weatherCode : model.value.daily[0].weatherCode
    }
  }
  if (model.value?.daily[0].precipitationProbabilityMax >= props.precipitationThreshold) {
    defaultActiveChart.value = 'precipitation'
  }
}

function temperatureFormat(temperature) {
  return temperature > 0 ? `+${+temperature.toFixed(0)}` : +temperature.toFixed(0)
}

const textColor = computed(() => {
  if (props.defaultTextColorClass) {
    return props.defaultTextColorClass
  }
  return theme.global.current.value.dark ? 'text-white' : 'text-grey-darken-1'
})

function isNight() {
  const now = new Date()
  const sunrise = model.value.sunrise
  const sunset = model.value.sunset
  return !isWithinInterval(now, {
    start: sunrise,
    end: sunset
  })
}

// const weatherIconUrl = '/icons/weather-icon/'
// function getImage(img, isCurrentWeatherIcon = false) {
//     const imgWithNightTheme = [0, 1, 2];
//     if (imgWithNightTheme.includes(img) && isNight() && isCurrentWeatherIcon) {
//         return new URL(`${weatherIconUrl}${img}-moon-${theme.name.value}.svg`, import.meta.url).href;
//     }
//     return new URL(`${weatherIconUrl}${img}-${theme.name.value}.svg`, import.meta.url).href;
// }
const weatherIconUrl = './icons/weather-icon/'

function getImage(img, isCurrentWeatherIcon = false) {
  const imgWithNightTheme = [0, 1, 2]
  const themeName = theme.name.value
  let iconName = `${img}-${themeName}.svg`

  if (imgWithNightTheme.includes(img) && isNight() && isCurrentWeatherIcon) {
    iconName = `${img}-moon-${themeName}.svg`
  }

  return weatherIconUrl + iconName
}
const menu = ref(false)
</script>
<template>
  <template v-if="temperatureNow && mode === 'menu'">
    <v-menu
      :open-on-hover="!mobile"
      v-model="menu"
      location="bottom"
      :attach="mobile ? 'div.fullscreen-menu-content' : undefined"
      :close-on-content-click="false"
    >
      <template v-slot:activator="{ props }">
        <div class="position-relative pt-xs-2 pl-xs-2 weather-wrap" v-bind="props">
          <img
            :src="getImage(temperatureNow.weatherCode, true)"
            alt="weather-icon"
            class="weather-icon"
          />
          <div :class="`temperature left-0 text-body-1 ${textColor}`">
            {{ temperatureFormat(temperatureNow.temperature) }} °C
          </div>
        </div>
      </template>
      <WeatherContent
        :data="model"
        width="460"
        height="100%"
        :daysNames="daysNames"
        :temperatureNow="temperatureNow"
        :textColor="textColor"
        :precipitationThreshold="props.precipitationThreshold"
        :hotThreshold="props.hotThreshold"
        :coldThreshold="props.coldThreshold"
        :defaultActiveChart="defaultActiveChart"
        :getImage="getImage"
        :placeName="placeName"
      />
    </v-menu>
    <div class="fullscreen-menu" v-show="menu && mode === 'menu'">
      <div class="fullscreen-menu-content"></div>
      <f-btn
        icon="mdi-close"
        block
        style="font-size: 20px"
      />
    </div>
  </template>

  <WeatherContent
    v-if="model && mode === 'block'"
    :data="model"
    width="100%"
    :daysNames="daysNames"
    :temperatureNow="temperatureNow"
    :textColor="textColor"
    :precipitationThreshold="props.precipitationThreshold"
    :hotThreshold="props.hotThreshold"
    :coldThreshold="props.coldThreshold"
    :defaultActiveChart="defaultActiveChart"
    :getImage="getImage"
    :placeName="placeName"
  />
</template>
<style lang="scss">
.temperature {
  position: absolute;
  top: 0px;
  @media (max-width: 767px) {
    position: static;
    text-align: center;
    margin-top: -12px;
  }
}
.weather-icon {
  width: 70px;
  @media (max-width: 767px) {
    width: 48px;
  }
}

.fullscreen-menu {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: white;
  z-index: 1000;
  overflow: auto;
  display: none;
  flex-direction: column;
  
  @media (max-width: 767px) {
    display: flex;
  }

  .fullscreen-menu-content {
    .v-card {
      box-shadow: none;
    }
  }
  
  .v-overlay__content,
  .v-overlay-container,
  .v-overlay {
    position: static;
    max-width: 100% !important;
    max-height: calc(100vh - 48px);
    height: calc(100vh - 48px);
  }
}
.v-theme--dark .fullscreen-menu{
  background: #212121;
  
}
</style>
