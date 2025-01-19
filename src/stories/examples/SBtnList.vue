<s-btn-list 
    v-model="model"
    :hide-selected="false"
    :items="
        [
            {
                icon: 'mdi-numeric-1-box-outline',
                color: 'primary',
                text: 'Text 1'
            },
            {
                icon: 'mdi-numeric-2-box-outline',
                color: 'warning',
                text: 'Text 2'
            },
            {
                icon: 'mdi-numeric-3-box-outline',
                color: 'error',
                text: 'Text 3'
            },
        ]
    "
/>