<script setup>
import SSearchField from 'shared/SSearchField'
// @ts-ignore
import {useVirtualKeyboard} from 'shared/useVirtualKeyboard'
import {ref} from 'vue'

const model = ref('')
const isSearchFocused = ref(false)

function getKeyboardHeight() {
    return useVirtualKeyboard()?.height?.value || 330
}

</script>

<template>
    <s-search-field
        max-width="24ch"
        @focus="isSearchFocused = true"
        @blur="isSearchFocused = false"
        v-model="model"
    />
    <div class="d-md-none d-block position-fixed"
        :style="`bottom: ${getKeyboardHeight() + 20}px; right: 20px;`"
        v-if="isSearchFocused"
    > 
        <v-fab class="mb-4" icon="mdi-keyboard-close"></v-fab>
    </div>
</template>