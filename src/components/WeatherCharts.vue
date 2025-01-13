<script setup>
import { onMounted, ref, defineProps, computed } from 'vue'
import { use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
} from 'echarts/components';
import VChart from 'vue-echarts';
import * as echarts from 'echarts';

const hour = 1000 * 60 * 60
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


// const fakeData = [
//     {
//         temperature: 29,
//         date: "11:00"
//     },
//     {
//         temperature: 28,
//         date: "12:00"
//     },
//     {
//         temperature: 25,
//         date: "13:00"
//     },
//     {
//         temperature: 17,
//         date: "14:00"
//     },
//     {
//         temperature: 3,
//         date: "15:00"
//     },
//     {
//         temperature: -5,
//         date: "16:00"
//     },
//     {
//         temperature: -20,
//         date: "17:00"
//     },
//     {
//         temperature: -25,
//         date: "18:00"
//     },
//     {
//         temperature: -15,
//         date: "19:00"
//     },
//     {
//         temperature: -4,
//         date: "20:00"
//     },
//     {
//         temperature: 0,
//         date: "21:00"
//     },
//     {
//         temperature: 12,
//         date: "22:00"
//     },
// ]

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

const optionsTemperature = ref({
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
                    return (value > 0 ? '+' : '') + value + '°C'
                }
            }
        }
    },
    tooltip: {
        trigger: 'axis',
        formatter: function (params) {
            let result = `<b>${params[0].axisValue}</b><br/>`; // Відображення значення осі
            params.forEach(item => {
                result += (item.value > 0 ? '+' : '') + item.value.toFixed(1) + '°C';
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

const optionsPrecipitation = ref({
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
            let result = `<b>${params[0].axisValue}</b><br/>`; // Відображення значення осі
            params.forEach(item => {
                result += item.value.toFixed(0) + '%';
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

const optionsWind = ref({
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
            let result = `<b>${params[0].axisValue}</b><br/>`; // Відображення значення осі
            params.forEach(item => {
                result += item.value.toFixed(0) + 'м/с'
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
    <VContainer height="200">
        <VChart v-if="activeChart === 'weather'" :option="optionsTemperature" autoresize />
        <VChart v-if="activeChart === 'precipitation'" :option="optionsPrecipitation" autoresize />
        <VChart v-if="activeChart === 'wind'" :option="optionsWind" autoresize />
    </VContainer>
    <VContainer>
    <div class="d-flex justify-space-around mt-4">
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'weather'">
            <span class="indicator bg-light-green-darken-1 mr-2"></span>
            температура
        </div>
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'precipitation'">
            <span class="indicator bg-pink-darken-1 mr-2"></span>
            опади
        </div>
        <div class="d-flex align-center text-subtitle-2 cursor-pointer" @click="activeChart = 'wind'">
            <span class="indicator bg-blue-lighten-2 mr-2"></span>
            вітер
        </div>
    </div>
    </VContainer>
</template>

<style lang="scss">

.indicator {
    margin-top: 2px;
    width: 34px;
    height: 3px;
    display: block;
}
</style>