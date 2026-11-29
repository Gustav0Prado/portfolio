<template>
    <section id="tecnologias">
        <v-container class="flex flex-col gap-6 py-10" if="tecnologias">
            <!-- Título e subtítulo -->
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-end">
                <h2> Tecnologias </h2>
                <p class="text-small text-muted"> Toque em uma para ver como eu uso </p>
            </div>

            <!-- Grid de cards e card com o texto -->
            <div class="flex flex-col xl:flex-row gap-6 items-stretch">
                <!-- Cards dos frameworks -->
                <div class="grid grid-cols-3 md:grid-cols-4 gap-4 w-full xl:w-[600px]">
                    <img
                        v-for="frm in framework_list"
                        :key="frm.name"
                        :src="'assets/icons/' + frm.name.toLowerCase() + '.jpg'"
                        :alt="frm.name"
                        @click="selected_framework = frm"
                        :class="{ 'outline-2 outline-accent opacity-100': selected_framework.name === frm.name }"
                        class="justify-self-center w-25 md:w-30 xl:w-28 aspect-square rounded-2xl object-cover cursor-pointer hover:outline-2 hover:outline-accent opacity-30 duration-700"
                        tabindex="0"
                    >
                </div>

                <!-- Card com texto -->
                <div class="relative shrink-0 h-72 xl:h-auto xl:flex-1 xl:min-w-0">
                        <v-card class="absolute inset-0 overflow-y-auto scroll-visible p-4 border border-solid border-line rounded-2xl">
                        <Transition
                            enter-active-class="transition-opacity duration-150"
                            enter-from-class="opacity-0"
                            enter-to-class="opacity-100"
                            leave-active-class="transition-opacity duration-150"
                            leave-from-class="opacity-100"
                            leave-to-class="opacity-0"
                            mode="out-in"
                        >
                            <h3 :key="selected_framework?.name" class="mb-3">
                                {{ selected_framework.name }}
                            </h3>
                        </Transition>

                        <p class="text-muted text-small leading-relaxed">
                            {{ selected_framework.description }}
                        </p>
                        </v-card>
                </div>
            </div>
        </v-container>
        <div class="w-full border-b border-line"></div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { VCard } from 'vuetify/components';
import json_frameworks from '@/data/frameworks.json';

interface Framework {
    name: string
    description: string
}

const framework_list: Framework[] = json_frameworks;
const selected_framework = ref(framework_list[0]);

</script>

<style lang="css">

.scroll-visible::-webkit-scrollbar {
    width: 8px;
}
.scroll-visible::-webkit-scrollbar-track {
    background: transparent;
}
.scroll-visible::-webkit-scrollbar-thumb {
    background: var(--color-line); /* ou qualquer cor do seu tema */
    border-radius: 9999px;
}

/* Firefox (não suporta ::-webkit-scrollbar) */
@supports not selector(::-webkit-scrollbar) {
    .scroll-visible {
        scrollbar-width: thin;
        scrollbar-color: var(--color-line) transparent;
    }
}

</style>
