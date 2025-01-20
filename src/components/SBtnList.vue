<script setup>
import {onMounted} from 'vue'
const model = defineModel()
const props = defineProps({
    items: {
        type: Array,
        required: true
    },
    hideSelected: {
        type: Boolean,
        default: false
    },
    iconSize: {
        type: Boolean,
        default: undefined
    },
    block: {
        type: Boolean,
        default: false
    },
    width: {
        type: String,
        default: ''
    },
    maxWidth: {
        type: String,
        default: ''
    },
    minWidth: {
        type: String,
        default: ''
    },
    height: {
        type: String,
        default: ''
    },
    maxHeight: {
        type: String,
        default: ''
    },
    minHeight: {
        type: String,
        default: ''
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    readOnly: {
        type: Boolean,
        default: false
    }
})

onMounted(() => {
    const defaultItem = props.items[0]
    if (!model.value && defaultItem) {
        selectItem(defaultItem, true)
    }
})

function selectItem(item, onMounted=false) {
    if (onMounted || !props.readOnly) {
        model.value = {
            icon: item.icon,
            color: item.color
        }
    }
}
</script>
<template>
    <v-menu v-if="model && items.length" :disabled="disabled">
      <template v-slot:activator="{ props }">
            <s-btn
                v-bind="props"
                :icon="model.icon"
                :color="model.color"
                :block="block"
                :width="width"
                :max-width="maxWidth"
                :min-width="minWidth"
                :height="height"
                :max-height="maxHeight"
                :min-height="minHeight"
                :icon-size="iconSize"
                :disabled="disabled"
            ></s-btn>
      </template>
      <v-list class="text-uppercase s-list" max-height="284">
        <template v-for="(item, index) in items" :key="index"> 
        <v-list-item
          v-if="!hideSelected || model.icon + model.color !== item.icon + item.color"
          :value="index"
           @click="selectItem(item)"
        >
            <template #prepend>
                <v-icon :color="item.color"> {{ item.icon }} </v-icon>
            </template>
            {{ item.text }}
            <!-- <s-btn :prepend-icon="item.icon" :color="item.color">{{item.text}}</s-btn> -->
        </v-list-item>
        </template>
      </v-list>
    </v-menu>
</template>
