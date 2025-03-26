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
        },
        iconSize: {
            type: String,
            default: "24px"
        },
        position: {
            type: String,
            default: 'right'
        }
    })
    const emit = defineEmits(['click'])
</script>

<template>
    <div class="wrapper">
        <slot />
        <v-btn
            icon
            :color="props.color"
            :width="props.width"
            class="absolute-btn"
            :class="{'absolute-btn-left': props.position === 'left'}"
            @click="emit('submit')"
        >
            <v-icon :size="props.iconSize">{{props.icon}}</v-icon>
        </v-btn>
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

            &-left {
                right: unset;
                transform: translateX(-60%);
                left: 0;
            }
        }

        &:hover .absolute-btn {
            transform: translateX(0);
            opacity: 1;

            i {
                transition: all 0.2s;
                transform: scale(1);
            }

            &:hover i {
                transform: scale(1.2);
            }
        }
    }
</style>