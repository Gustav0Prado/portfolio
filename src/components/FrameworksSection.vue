<template>
    <v-container class="flex flex-col gap-6 py-10">
        <!-- Título e subtítulo -->
        <div class="flex flex-row justify-between items-end">
            <h2> Tecnologias </h2>
            <p class="text-small text-muted"> Toque em uma para ver como eu uso </p>
        </div>

        <!-- Grid de cards e card com o texto -->
        <div class="flex flex-col xl:flex-row justify-between gap-6">
            <!-- Cards dos frameworks -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <v-card
                    v-for="(frm, index) in framework_list"
                    :key="frm.name"
                    @click="selected_framework = frm"
                    :ref="index === 0
                        ? (el) => (el as ComponentPublicInstance)?.$el?.focus()
                        : undefined"
                    :class="{ 'bg-surface-2 outline-2 outline-accent': selected_framework.name === frm.name }"
                    class="grid text-center items-center aspect-square p-2 rounded-2xl border border-line border-solid font-medium text-small font-sans hover:cursor-pointer hover:border-accent"
                    tabindex="0"
                >
                    {{ frm.name }}
                </v-card>
            </div>

            <!-- Card com texto -->
            <v-card class="flex-1 p-8 border border-solid border-line rounded-2xl">
                <!-- Nome do Framework -->
                <h3 class="mb-3">
                    {{ selected_framework?.name }}
                </h3>

                <!-- Texto sobre -->
                <p class="text-muted">
                    {{ selected_framework?.description }}
                </p>
            </v-card>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onMounted } from 'vue';
import { VCard } from 'vuetify/components';
import type { ComponentPublicInstance } from 'vue';

interface Framework {
    name: string
    description: string
    icon: string
}

const framework_list: Framework[] = [
  {
    name: "Laravel",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "VueJS",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "PHP",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "TypeScript",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "PostgreSQL",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "AWS",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "Docker",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  },
  {
    name: "Linux",
    icon: "none",
    description: "Lorem ipsum bla bla bla"
  }
];

const selected_framework = ref<Framework>(framework_list[0])

onMounted(() => {
    selected_framework.value?.$el?.focus()
})

</script>
