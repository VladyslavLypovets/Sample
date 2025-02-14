<script setup>
import { onMounted, ref, defineProps, computed, shallowRef } from 'vue'
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import {
  TooltipComponent,
} from 'echarts/components';
import VChart from 'vue-echarts';
import * as echarts from 'echarts';
import { useDisplay } from 'vuetify'
import VueApexCharts from 'vue3-apexcharts'

const optionTemplate = {
    chart: {
        type: 'line',
        toolbar: {
            show: false
        },
        zoom: {
            enabled: false
        },
    },
    stroke: {
        curve: 'smooth',
    },
}

const hour = 1000 * 60 * 60
const { mobile } = useDisplay()
const props = defineProps({
    data: Object,
    defaultActiveChart: {
        type: String,
        default: 'weather'
    }
})

use([
  CanvasRenderer,
  TooltipComponent,
]);

const activeChart = ref(props.defaultActiveChart)


const chartsValues = computed(() => {
    if(props.data) {
        const now = +new Date() - hour
        const filteredData = props.data
            // фільтруєм дані прибираємо минулі данні і ті що більше ніж на 12 годин в перед
            .filter(item => item.timestamp - now <= 13 * hour && item.timestamp >= now)
            
        return filteredData.map(item => ({
            ...item,
            time: new Date(item.timestamp).getHours() + ':00'
        }))
    }
})

const chartsYValues = computed(() => {
    return chartsValues.value.map(function (item) {
        if (activeChart.value === 'weather') {
            return item.temperature;
        }
        if  (activeChart.value === 'wind') {
            return item.windSpeed;
        }
        return item.precipitationProbability
    })
})

const getColorOffsets = function (temperatures, pointMin, pointMax) {
    let minTemp = Math.min(...temperatures);
    let maxTemp = Math.max(...temperatures);
    let totalRange = maxTemp - minTemp;
    
    if (totalRange === 0) {
        return [];
    }
    
    let rangeStart = Math.max(pointMin, minTemp);
    let rangeEnd = Math.min(pointMax, maxTemp);
    
    let startPercentage = ((rangeStart - minTemp) / totalRange) * 100;
    let endPercentage = ((rangeEnd - minTemp) / totalRange) * 100;

    startPercentage = startPercentage < 0 ? 0 : startPercentage > 100 ? 100 : startPercentage
    endPercentage = endPercentage < 0 ? 0 : endPercentage > 100 ? 100 : endPercentage

    let start = 100 - endPercentage
    let end = 100 - startPercentage

    if (start === end) {
        return []
    }

    // smartGradient
    start = start !== 0 ? start + 6 : start
    end = end !== 100 ? end - 6 : end
    
    return [start, end]
}

const series = ref([{
    data: chartsYValues,
}])

const optionsTemperature = computed(() => ({
    ...optionTemplate,
    tooltip: {
        y: {
            formatter: (value) => {
                return (value > 0 ? '+' : '') + value.toFixed(1) + '°C'
            },
            title: {
                formatter: (seriesName) => '',
            }
        },
    },
    yaxis: {
        labels: {
            formatter: (value) => {
                if (Number.isInteger(+value.toFixed(1))) {
                    return (value > 0 ? '+' : '') + value.toFixed(0) + '°C'
                }
            }
        }
    },
    xaxis: {
        categories: chartsValues.value.map(function (item) {
            return item.time;
        }),
    },

    fill: {
        type: "gradient",
        gradient: {
            type: "vertical",
            colorStops: [
                ...getColorOffsets(chartsYValues.value, 28, 100).map(offset => ({
                    offset,
                    color: "#FF6633",
                    opacity: 1
                })),

                ...getColorOffsets(chartsYValues.value, 24, 27.9).map(offset => ({
                    offset,
                    color: "#FCC204",
                    opacity: 1
                })),

                ...getColorOffsets(chartsYValues.value, 23.9, 0).map(offset => ({
                    offset,
                    color: "#99CC33",
                    opacity: 1
                })),

                ...getColorOffsets(chartsYValues.value, -7, -0.1).map(offset => ({
                    offset,
                    color: "#48D7E7",
                    opacity: 1
                })),

                ...getColorOffsets(chartsYValues.value, -100, -7.1).map(offset => ({
                    offset,
                    color: "#0097FF",
                    opacity: 1
                }))
            ]
        }
    }
}))


const optionsPrecipitation = computed(() => ({
    ...optionTemplate,
    tooltip: {
        y: {
            formatter: (value) => {
                return value.toFixed(0) + '%'
            },
            title: {
                formatter: (seriesName) => '',
            }
        },
    },
    yaxis: {
        labels: {
            formatter: (value) => {
                if (Number.isInteger(+value.toFixed(1))) {
                    return value.toFixed(0) + '%'
                }
            }
        }
    },
    xaxis: {
        categories: chartsValues.value.map(function (item) {
            return item.time;
        }),
    },
    fill: {
        type: "gradient",
        gradient: {
            type: "vertical",
            colorStops: [
                ...getColorOffsets(chartsYValues.value, 70.1, 100).map(offset => ({
                    offset,
                    color: "#FF00D4",
                    opacity: 1
                })),
                ...getColorOffsets(chartsYValues.value, 60, 70).map(offset => ({
                    offset,
                    color: "#B2339D",
                    opacity: 1
                })),
                ...getColorOffsets(chartsYValues.value, 0, 59.9).map(offset => ({
                    offset,
                    color: "#6587C1",
                    opacity: 1
                })),
            ]
        }
    }
}))



const optionsWind = computed(() => ({
    ...optionTemplate,
    tooltip: {
        y: {
            formatter: (value) => {
                return value.toFixed(0) + 'м/с'
            },
            title: {
                formatter: (seriesName) => '',
            }
        },
    },
    yaxis: {
        labels: {
            formatter: (value) => {
                if (Number.isInteger(+value.toFixed(1))) {
                    return value.toFixed(0) + 'м/с'
                }
            }
        }
    },
    xaxis: {
        categories: chartsValues.value.map(function (item) {
            return item.time;
        }),
    },
    fill: {
        type: "gradient",
        gradient: {
            type: "vertical",
            colorStops: [
                ...getColorOffsets(chartsYValues.value, 10, 100).map(offset => ({
                    offset,
                    color: "#00E5FF",
                    opacity: 1
                })),
                ...getColorOffsets(chartsYValues.value, 7, 9.9).map(offset => ({
                    offset,
                    color: "#6AD1DD",
                    opacity: 1
                })),
                ...getColorOffsets(chartsYValues.value, 0, 6.9).map(offset => ({
                    offset,
                    color: "#A9A9A9",
                    opacity: 1
                })),
            ]
        }
    }
}))

</script>

<template>
    
    <VContainer height="250" class="py-1 px-0">
        <VueApexCharts v-if="activeChart === 'weather'" height="250px" type="line" :options="optionsTemperature" :series="series" />
        <VueApexCharts v-if="activeChart === 'precipitation'" height="250px" type="line" :options="optionsPrecipitation" :series="series" />
        <VueApexCharts v-if="activeChart === 'wind'" height="250px" type="line" :options="optionsWind" :series="series" />
    </VContainer>
    <div class="d-flex justify-space-around flex-wrap">
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'weather'">
            <span class="indicator indicator-temperature mr-2"></span>
            температура
        </div>
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'precipitation'">
            <span class="indicator indicator-precipitation mr-2"></span>
            опади
        </div>
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'wind'">
            <span class="indicator indicator-wind mr-2"></span>
            вітер
        </div>
    </div>
</template>

<style lang="scss">

.indicator {
    margin-top: 2px;
    width: 34px;
    height: 3px;
    display: block;
    @media (max-width: 767px) {
        width: 24px;
    }

    &.indicator-temperature {
        background: #99CC33;
    }

    &.indicator-precipitation {
        background: #FF00D4 ;
    }
    
    &.indicator-wind {
        background: #00E5FF;
    }
}

.apexcharts-xaxis .apexcharts-text:nth-child(even), 
span.apexcharts-tooltip-marker {
    display: none;
}

@media(max-width: 450px) {
    .apexcharts-xaxis .apexcharts-text:nth-child(even) {
        display: block;
    }

    .apexcharts-xaxis .apexcharts-text:nth-child(3n),
    .apexcharts-xaxis .apexcharts-text:nth-child(3n - 1) {
        display: none;
    }
}

span.apexcharts-tooltip-text-y-value {
    margin-left: 0;
}
</style>