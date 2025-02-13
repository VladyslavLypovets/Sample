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
        return item.temperature;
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

const options = ref({
    chart: {
        type: 'line',
        toolbar: {
            show: false
        },
        zoom: {
            enabled: false
        },
    },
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
    stroke: {
        curve: 'smooth',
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
})
const series = ref([{
    data: chartsYValues,
}])

const optionsTemperature = shallowRef({
    grid: {
        top: 10,
        bottom: 30,
        left: mobile.value ? 35 : 50,
        right: mobile.value ? 10 : 0
    },
    xAxis: {
        data: chartsValues.value.map(function (item) {
            return item.time;
        })
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            formatter: value => {
                if (Number.isInteger(value)) {
                    return (value > 0 ? '+' : '') + value + '°C'
                }
            }
        }
    },
    tooltip: {
        trigger: 'axis',
        formatter: function (params) {
            let result = `${params[0].axisValue} `; // Відображення значення осі
            params.forEach(item => {
                result += ' <b  class="ml-1">' + (item.value > 0 ? '+' : '') + item.value.toFixed(1) + '°C</b>';
            });
            return result;
        }
    },
    visualMap: {
        show: false,
        pieces: [
            {
                lte: -7,
                color: '#0097FF'
            },
            {
                gt: -7,
                lte: 0,
                color: '#48D7E7'
            },
            {
                gt: 0,
                lte: 24,
                color: '#99CC33'
            },
            {
                gt: 24,
                lte: 28,
                color: '#FCC204'
            },
            {
                gt: 28,
                color: '#FF6633'
            }
        ],
    },
    series: {
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: {
            width: 4 // Збільшення товщини лінії
        },
        data: chartsValues.value.map(function (item) {
            return item.temperature;
        }),
    }
});

const optionsPrecipitation = shallowRef({
    grid: {
        top: 10,
        bottom: 30,
        left: 50,
        right: 0
    },
    xAxis: {
        data: chartsValues.value.map(function (item) {
            return item.time;
        })
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            formatter: value => {
                if (Number.isInteger(value)) {
                    return value + '%'
                }
            }
        }
    },
    tooltip: {
        trigger: 'axis',
        formatter: function (params) {
            let result = params[0].axisValue; // Відображення значення осі
            params.forEach(item => {
                result += ' <b class="ml-1">' + item.value.toFixed(0) + '%</b>';
            });
            return result;
        }
    },
    visualMap: {
        show: false,
        pieces: [
            {
                lte: 60,
                color: '#6587C1'
            },
            {
                gt: 60,
                lte: 70,
                color: '#B2339D'
            },
            {
                gt: 70,
                color: '#FF00D4'
            }
        ],
    },
    series: {
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: {
            width: 4 // Збільшення товщини лінії
        },
        data: chartsValues.value.map(function (item) {
            return item.precipitationProbability;
        }),
    }
});

const optionsWind = shallowRef({
    grid: {
        top: 10,
        bottom: 30,
        left: 50,
        right: 0
    },
    xAxis: {
        data: chartsValues.value.map(function (item) {
            return item.time;
        })
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            formatter: value => {
                if (Number.isInteger(value)) {
                    return value + 'м/с'
                }
            }
        }
    },
    tooltip: {
        trigger: 'axis',
        formatter: function (params) {
            let result = params[0].axisValue // Відображення значення осі
            params.forEach(item => {
                result += ' <b class="ml-1">' + item.value.toFixed(0) + 'м/с</b>'
            });
            return result;
        }
    },
    visualMap: {
        show: false,
        pieces: [
            {
                lte: 7,
                color: '#A9A9A9 '
            },
            {
                gt: 7,
                lte: 10,
                color: '#6AD1DD'
            },
            {
                gt: 10,
                color: '#00E5FF'
            }
        ],
    },
    series: {
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: {
            width: 4 // Збільшення товщини лінії
        },
        data: chartsValues.value.map(function (item) {
            return item.windSpeed;
        }),
    }
});

</script>

<template>
    <VueApexCharts v-if="activeChart === 'weather'" type="line" :options="options" :series="series" />
    <VContainer height="200" class="py-1">
        <v-chart v-if="activeChart === 'weather'" height="200px" :option="optionsTemperature" autoresize />
        <v-chart v-if="activeChart === 'precipitation'" :option="optionsPrecipitation" autoresize />
        <v-chart v-if="activeChart === 'wind'" :option="optionsWind" autoresize />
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

.apexcharts-xaxis .apexcharts-text:nth-child(even) {
    display: none;
}
</style>