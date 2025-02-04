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

const options = ref({
    chart: {
        type: 'line',
        toolbar: {
            show: false
        },
        zoom: {
            enabled: false
        }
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
    plotOptions: {
        line: {
            colors: {
                threshold: 0,
                colorAboveThreshold: '#99CC33',
                colorBelowThreshold: '#48D7E7',
            },
        },
    },
    colors: ['#99CC33', '#48D7E7']
    // colors: chartsValues.value.map((item) => {
    //     const value = item.temperature;
    //     if (value < -7) return '#0097FF';
    //     if (value < 0) return '#48D7E7';
    //     if (value < 24) return '#99CC33';
    //     if (value < 28) return '#FCC204';
    //     return '#FF6633';
    // }).map(value => {console.log(value); return value}),
    // fill: {
    //     type: 'gradient',
    //     gradient: {
    //         shadeIntensity: 1,
    //         colors: undefined,
    //         type: "vertical",
    //         gradientToColors: chartsValues.value.map((item) => {
    //             const value = item.temperature;
    //             if (value < -7) return '#0097FF';
    //             if (value < 0) return '#48D7E7';
    //             if (value < 24) return '#99CC33';
    //             if (value < 28) return '#FCC204';
    //             return '#FF6633';
    //         }).map(value => {console.log(value); return value}),
    //         stops: [0, 25, 50, 75, 100]
    //     }
    // }
})
const series = ref([{
            name: 'Sales',
            data: [4, 3, 10, 9, 29, 19, 22, 9, 12, 7, 19, 5, 13, 9, 17, 2, 7, 5]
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