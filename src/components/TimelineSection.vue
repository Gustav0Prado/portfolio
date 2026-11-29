<template>
    <section id="experiencia">
        <v-container class="py-10">
            <ol class="flex flex-col gap-10 border-l-2 border-solid border-line pl-7">
                <li
                    v-for="exp in experience_list"
                    :key="exp.title + exp.date"
                    >
                        <time
                            class="text-small text-accent font-semibold relative block before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:-left-[calc(1.75rem+1px)] before:-translate-x-1/2 before:size-2.5 before:rounded-full before:bg-accent"
                        > {{ exp.date }} </time>
                        <h3 class="mt-1 mb-0.5 mx-0"> {{ exp.title }} </h3>
                        <p class="text-muted text-small"> {{ exp.org }} </p>
                        <p class="mt-2.5 max-w-[60ch]"> {{ exp.description }} </p>
                </li>
            </ol>
        </v-container>
        <div class="w-full border-b border-line"></div>
    </section>
</template>

<script setup lang="ts">
import timeline from '@/data/timeline.json';

interface Experience {
  date: string,
  title: string,
  org: string,
  description: string
}

const experience_list: Experience[] = timeline;

</script>
