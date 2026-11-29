<template>
    <section id="contato">
        <div class="bg-surface-2 py-10">
            <v-container class="flex flex-col md:flex-row gap-6 justify-between">
                <h2 class="flex-1">
                    "Acredito que a tecnologia transforma negócios quando combinada com gestão eficiente."
                </h2>
                <div class="flex-1 flex flex-col gap-5 justify-center">
                    <h2 class="text-center">
                        Vamos conversar?
                    </h2>

                    <div class="text-small font-medium flex flex-col sm:flex-row gap-2 justify-center w-fit mx-auto">
                        <v-btn class="bg-primary rounded-3xl" :href="'mailto:' + links.email"> E-mail </v-btn>
                        <v-btn class="border border-line rounded-3xl bg-surface" :href=links.linkedin target="_blank"> Linkedin </v-btn>
                        <v-btn class="border border-line rounded-3xl bg-surface" :href=links.github target="_blank"> Github </v-btn>
                    </div>
                </div>
            </v-container>
        </div>

        <!-- Linha separadora -->
        <div class="w-full border-b border-line"></div>

        <!-- Rodapé -->
        <footer>
            <v-container class="text-muted text-small">
                Gustavo do Prado Silva, Curitiba, PR
            </v-container>
        </footer>
    </section>
</template>

<script setup lang="ts">
import links_json from '@/data/links.json';

interface Links {
  email: string,
  github: string,
  linkedin: string
}

const links: Links = links_json;

</script>
