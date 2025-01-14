<script setup>
import WeatherCharts from './WeatherCharts.vue'
import {precipitationText, hotDayText, coldDayText} from '@/utils/weatherTexts.js'
import { useTheme } from 'vuetify'
import { computed, inject } from 'vue'
const props = defineProps({
    data: Object,
    temperatureNow: Object,
    textColor: String,
    daysNames: Array,
    precipitationThreshold: Number,
    hotThreshold: Number,
    coldThreshold: Number,
    width: String,
    defaultActiveChart: String,
    getImage: Function
})

const notify = inject('notify')

const theme = useTheme()

function temperatureFormat(temperature) {
    return temperature > 0 ? `+${+temperature.toFixed(0)}` : +temperature.toFixed(0)
}

function getTimeInFormat(timestamp) {
    const date = new Date(timestamp);
    return `${date.getHours()}:${date.getMinutes()}`
}

function getColorForPrecipitationProbability(rainSum) {
    if (rainSum >= props.precipitationThreshold) {
        return 'heavy-precipitation'
    }
    return props.textColor
}


function getColor(temperature) {
    if (temperature >= props.hotThreshold) {
        return 'hot'
    }
    if(temperature <= props.coldThreshold) {
        return 'cold'
    }
    return props.textColor
}

function clickOnWeatherDay(data) {
    let text = ''
    if (data.precipitationProbabilityMax >= props.precipitationThreshold) {
        text = precipitationText
    }
    if (data.temperatureMax >= props.hotThreshold) {
        text += hotDayText
    }
    if (data.temperatureMin <= props.coldThreshold) {
        text += coldDayText
    }
    if (!text) {
        return
    }
    navigator.clipboard
        .writeText(text)
        .then(() => {
            notify({
                text: 'текст скопійовано до буферу обміну',
                color: 'primary',
                timeout: 1500,
                lowercase: true,
                width: 300
            })
        })
}

</script>


<template>
    <VCard :width="width" max-width="100%" class="py-4" v-if="data">
        <VRow class="mb-3">
            <VCol
                xs="3"
                class="d-flex justify-center align-center"
            >   
                <img :src="getImage('sunrise')" alt="sunrise" class="sunrise-sunset-icon">
                <span :class="`text-h6 ${textColor}`">
                    {{ getTimeInFormat(data.sunrise) }}
                </span>
            </VCol>
            <VCol
                xs="6"
                class="d-flex justify-center align-center"
            >
                <img :src="getImage(temperatureNow.weatherCode, true)" alt="weather-icon" class="weather-icon">
                <span :class="`text-h4 ${getColor(temperatureNow.temperature)}`">
                    {{ temperatureFormat(temperatureNow.temperature) }}°C
                </span>
                
            </VCol>
            <VCol
                xs="3"
                class="d-flex justify-center align-center"
            >
                <img :src="getImage('sunset')" alt="sunset" class="sunrise-sunset-icon">
                <span :class="`text-h6 ${textColor}`">
                    {{ getTimeInFormat(data.sunset) }}
                </span>
            </VCol>
        </VRow>
        <div class="d-flex mb-3">
            <div
                class="w-100 d-flex flex-column align-center cursor-pointer"
                v-for="(day, index) in daysNames"
                :key="index"
                @click="clickOnWeatherDay(data.daily[index])"
            >
                <span :class="`text-caption text-uppercase ${textColor}`">{{ day }}</span>
                <div class="icon">
                    <img :src="getImage(data.daily[index].weatherCode)" alt="weather-icon" class="weather-icon">
                </div>
                <p>
                    <span :class="`text-h6 ${getColor(data.daily[index].temperatureMax)}`">
                        {{ temperatureFormat(data.daily[index].temperatureMax) + ' ' }}
                    </span>
                    <span :class="`text-h6 ${getColor(data.daily[index].temperatureMax)}`">
                        {{temperatureFormat(data.daily[index].temperatureMin)}}
                    </span>
                </p>
                <p :class="`d-flex align-center ${getColorForPrecipitationProbability(data.daily[index].precipitationProbabilityMax)}`">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 2.82715L8.4375 3.45715C8.4375 3.45715 7.4775 4.54465 6.51 5.95465C5.5425 7.36465 4.5 9.05215 4.5 10.6721C4.5 11.8656 4.97411 13.0102 5.81802 13.8541C6.66193 14.698 7.80653 15.1721 9 15.1721C10.1935 15.1721 11.3381 14.698 12.182 13.8541C13.0259 13.0102 13.5 11.8656 13.5 10.6721C13.5 9.05215 12.4575 7.36465 11.49 5.95465C10.5225 4.54465 9.5625 3.45715 9.5625 3.45715L9 2.82715ZM9 5.17465C9.33 5.56465 9.63 5.88715 10.26 6.80215C11.1675 8.12215 12 9.80215 12 10.6721C12 12.3371 10.665 13.6721 9 13.6721C7.335 13.6721 6 12.3371 6 10.6721C6 9.80215 6.8325 8.12215 7.74 6.80215C8.37 5.88715 8.67 5.56465 9 5.17465Z" fill="currentColor"/>
                    </svg>
                    {{ data.daily[index].precipitationProbabilityMax.toFixed(0) }}%
                </p>
            </div>
        </div>
        <WeatherCharts :data="data.hourly" :defaultActiveChart="defaultActiveChart"/>
    </VCard>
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
.sunrise-sunset-icon {
    width: 64px;
    @media(max-width: 767px) {
        width: 48px;
    }
}
.weather-icon {
    width: 100px;
    @media(max-width: 767px) {
        width: 75px;
    }
}
</style>