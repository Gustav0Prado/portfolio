<template>
    <v-container class="flex flex-col gap-6 py-10">
        <div
            class="flex flex-col sm:flex-row sm:justify-between sm:items-end"
        >
            <h2>Projetos</h2>
            <p class="text-muted text-small">
                Públicos no Github.
                <a
                    class="text-accent font-medium"
                    :href="$links.github"
                    target="_blank"
                >
                    Ver todos os repositórios
                </a>
            </p>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <v-card
                v-for="project in $projects"
                :key="project.name"
                class="flex flex-col gap-3 border border-line border-solid rounded-2xl overflow-hidden opacity-70 group hover:opacity-100 focus:opacity-100 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                tabindex="0"
                @mouseleave="$event.target.blur()"
                @click="$event.target.focus()"
            >
                <div
                    class="grid aspect-video place-items-center bg-surface-2 text-small text-muted border-b border-line"
                >
                    Captura de tela
                </div>
                <div class="flex flex-1 flex-col gap-3 justify-center p-6">
                    <div class="flex gap-2">
                        <h3>{{ project.name }}</h3>
                        <v-icon
                            color="white opacity-0 duration-300 group-hover:opacity-100"
                        >
                            mdi-arrow-right
                        </v-icon>
                    </div>
                    <p class="text-small text-muted line-clamp-2">
                        {{ project.description }}
                    </p>
                    <ul class="flex flex-wrap gap-2">
                        <li
                            v-for="frm in project.frameworks"
                            :key="project.frameworks"
                            class="rounded-full border border-line py-[2px] px-[10px] text-muted text-[0.875rem]"
                        >
                            {{ frm }}
                        </li>
                    </ul>
                </div>
            </v-card>
        </div>
    </v-container>
    <div class="w-full border-b border-line"></div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
