import AbsoluteBtn from '@/components/AbsoluteBtn.vue'
import { VContainer, VCard, VCardText, VList, VListGroup, VListItem, VIcon } from 'vuetify/components'
import AbsoluteBtnVContainer from './examples/AbsoluteBtnVContainer.vue?raw'
import AbsoluteBtnVCard from './examples/AbsoluteBtnVCard.vue?raw'
import AbsoluteBtnWithProps from './examples/AbsoluteBtnWithProps.vue?raw'
import AbsoluteBtnExpansionList from './examples/AbsoluteBtnExpansionList.vue?raw'


export default {
    title: 'SLON/BUTTONS/absolute-btn',
    component: AbsoluteBtn,
    subcomponents: { VContainer, VCard, VCardText, VList, VListGroup, VListItem, VIcon }
}


export const Props = {
    render: (args) => ({
        components: { AbsoluteBtn, VCard},
        setup() {
            return { args }
        },
        template:
            `
                <absolute-btn v-bind="args">
                    <v-card color="primary" min-height="80">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium eveniet quis mollitia, voluptate repudiandae ad commodi vel tempore quaerat aperiam laborum, nulla, modi cum eius earum obcaecati sed. Voluptate cum nostrum deleniti facere commodi incidunt quis, earum labore qui hic ab quos distinctio laboriosam suscipit dolores sit fugit facilis illum? 
                    </v-card>
                </absolute-btn>
            `,
    }),
    name: 'Props',
    args: {
        color: 'success',
        icon: 'mdi-numeric-1-circle',
        width: '80px',
        iconSize: '40px',
        position: 'left'
    },
    parameters: {
        docs: { source: { code: AbsoluteBtnWithProps, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}

export const VContainerExample = {
    render: (args) => ({
        components: { AbsoluteBtn, VContainer},
        template:
            `
                <v-container width="500px">
                    <absolute-btn>
                        <v-container style="background: grey;" height="120" />
                    </absolute-btn>
                </v-container>
            `,
    }),
    name: 'VContainer',
    args: {},
    parameters: {
        docs: { source: { code: AbsoluteBtnVContainer, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}

export const ExpansionListExample= {
    render: (args) => ({
        components: { AbsoluteBtn, VCard, VCardText, VList, VListGroup, VListItem, VIcon },
        template:
            `
                <v-card class="mx-4" width="320" height="fit-content">
                    <v-card-text class="pa-0">
                        <v-list class="s-list">
                            <v-list-group value="group1">
                                <template v-slot:activator="{ props }">
                                    <v-list-item v-bind="props" title="ГРУПА 1">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-1-circle</v-icon>
                                        </template>
                                    </v-list-item>
                                </template>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 1">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 2">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item class="border-b" title="ТАЙТЛ 3">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                            </v-list-group>
                            <v-list-group value="group2">
                                <template v-slot:activator="{ props }">
                                    <v-list-item v-bind="props" title="ГРУПА 2">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-2-circle</v-icon>
                                        </template>
                                    </v-list-item>
                                </template>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 1">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 2">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item class="border-b" title="ТАЙТЛ 3">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                            </v-list-group>
                            <v-list-group value="group3">
                                <template v-slot:activator="{ props }">
                                    <v-list-item v-bind="props" title="ГРУПА 3">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-3-circle</v-icon>
                                        </template>
                                    </v-list-item>
                                </template>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 1">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item title="ТАЙТЛ 2">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                                <absolute-btn>
                                    <v-list-item class="border-b" title="ТАЙТЛ 3">
                                        <template #prepend>
                                            <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                                        </template>
                                    </v-list-item>
                                </absolute-btn>
                            </v-list-group>
                        </v-list>
                    </v-card-text>
                </v-card>
            `,
    }),
    name: 'ExpansionList',
    args: {},
    parameters: {
        docs: { source: { code: AbsoluteBtnExpansionList, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}

export const VCardExample = {
    render: (args) => ({
        components: { AbsoluteBtn, VCard },
        template:
            `
                <absolute-btn>
                    <v-card color="primary" min-height="260" />
                </absolute-btn>
            `,
    }),
    name: 'VCard',
    args: {},
    parameters: {
        docs: { source: { code: AbsoluteBtnVCard, format: true, language: 'html' } },
        viewport: { defaultViewport: 'responsive' }
    }
}