<script setup>
    const props = defineProps({
        color: {
            type: String,
            default: "error"
        },
        icon: {
            type: String,
            default: "mdi-trash-can-outline"
        },
        width: {
            type: String,
            default: "48px"
        }
    })
    const emit = defineEmits(['click'])
</script>

<template>
    <div class="wrapper">
        <slot />
        <v-btn
            :icon="props.icon"
            :color="props.color"
            :width="props.width"
            class="absolute-btn"
            @click="emit('submit')"
        ></v-btn>
    </div>
</template>
<style lang="scss">
    .wrapper {
        position: relative;
        overflow: hidden;

        .absolute-btn {
            position: absolute;
            right: 0;
            top: 0;
            height: 100%;
            box-shadow: unset;
            opacity: 0;
            transform: translateX(60%);
            transition: all 0.3s ease-in-out;
        }

        &:hover .absolute-btn {
            transform: translateX(0);
            opacity: 1;

            i {
                font-size: 24px;
                transition: all 0.2s;
            }

            &:hover i {
                font-size: 26px;
                transform: scale(1.2);
            }
        }
    }
</style>