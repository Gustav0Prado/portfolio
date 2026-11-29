<template>
    <section id="projetos">
        <v-container class="flex flex-col gap-6 py-10">
            <div
                class="flex flex-col sm:flex-row sm:justify-between sm:items-end"
            >
                <h2>Projetos</h2>
                <p class="text-muted text-small">
                    Públicos no Github.
                    <a
                        class="text-accent font-medium"
                        :href="github_link"
                        target="_blank"
                    >
                        Ver todos os repositórios
                    </a>
                </p>
            </div>

            <div class="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                <v-card
                    v-for="project in projects"
                    :key="project.name"
                    :href="project.url"
                    target="_blank"
                    rel="noopener"
                    class="flex flex-col border border-line border-solid rounded-2xl overflow-hidden opacity-70 group hover:opacity-100 focus:opacity-100 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-accent"
                >
                    <img
                        v-if="project.image"
                        :src="`${base}${project.image}`"
                        :alt="`Captura de tela de ${project.name}`"
                        class="aspect-video w-full object-cover bg-surface-2 border-b border-line"
                    >
                    <div
                        v-else
                        class="grid place-content-center aspect-video bg-surface-2 text-center text-small text-muted border-b border-line"
                    >
                        Captura de tela
                    </div>

                    <div class="flex flex-1 flex-col gap-3 p-6">
                        <div class="flex gap-2">
                            <h3>{{ project.name }}</h3>
                            <v-icon class="opacity-0 duration-300 group-hover:opacity-100">
                                mdi-arrow-right
                            </v-icon>
                        </div>

                        <p class="text-small text-muted line-clamp-4" :title="project.description">
                            {{ project.description }}
                        </p>

                        <ul class="flex flex-wrap gap-2 mt-auto pt-1">
                            <li
                                v-for="lang in project.languages"
                                :key="lang"
                                class="rounded-full border border-line py-[2px] px-[10px] text-muted text-[0.875rem]"
                            >
                                {{ lang }}
                            </li>
                        </ul>
                    </div>
                </v-card>
            </div>
        </v-container>
        <div class="w-full border-b border-line"></div>
    </section>
</template>

<script setup lang="ts">
import links_json from '@/data/links.json';
import projects_json from '@/data/projects.json';

interface Project {
  name: string,
  description: string,
  url: string,
  image: string | null,
  languages: string[],
}

const github_link: string = links_json.github;
const projects: Project[] = projects_json;
const base = import.meta.env.BASE_URL;

</script>

<style scoped>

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
