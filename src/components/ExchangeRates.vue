<script setup>
import { ref, onMounted, inject } from 'vue'
const apiUrl = 'https://api.privatbank.ua/p24api/pubinfo?exchange&coursid=5';
const symbols = {
    'EUR': '€',
    'USD': '$'
}

const rates = ref();
const notify = inject('notify')

async function fetchRates() {
    try {
        const response = await fetch(apiUrl)
        rates.value = (await response.json())?.map(rate => ({
            ...rate,
            optimal: (+rate.buy - 0.3).toFixed(1).replace('.', ','),
            buy: (+rate.buy).toFixed(1).replace('.', ','),
            sale: (+rate.sale).toFixed(1).replace('.', ',')
        }))
        .sort((a, b) => (b.ccy === 'USD') - (a.ccy === 'USD'));
    } catch(e) {
    }
}

function copyToClipboard(rate) {
    
    const text = `Актуальний курс ${rate.ccy === 'USD' ? 'долара' : 'євро'} – ${rate.optimal} грн/${rate.ccy === 'USD' ? 'дол' : 'євро'}. Розрахунок можна здійснити з водієм безпосередньо на об'єкті.`

    navigator.clipboard
    .writeText(text)
    .then(() => {
        notify({
            text: 'курс скопійовано до буферу обміну',
            color: 'primary',
            timeout: 1500,
            lowercase: true,
            width: 300
        })
    })
}

onMounted(fetchRates);
</script>

<template>
    <div v-if="rates" id="rates">
        <div
            v-for="rate in rates"
            :key="rate.ccy"
            class="text-grey-darken-1 px-3 py-1 cursor-pointer"
            @click="copyToClipboard(rate)"
        >
            {{ symbols[rate.ccy] }} {{ rate.optimal }}
        </div>
        <v-tooltip activator="#rates" location="bottom" open-delay="1000">
            <div
                v-for="rate in rates"
                :key="rate.ccy"
                class="text-white py-1"
            >
                {{ symbols[rate.ccy] }}<span class="mx-2">{{ rate.buy }}</span>{{ rate.sale }}
            </div>
        </v-tooltip>
    </div>
</template>