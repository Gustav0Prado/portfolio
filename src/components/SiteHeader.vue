<template>
  <v-toolbar
    class="sticky top-0 z-20 border-b-[1px] border-line bg-[rgba(7,6,15,0.88)] backdrop-blur-[10px]"
    height="64"
    flat
    tag="nav"
    aria-label="Seções"
  >
    <v-container
      class="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-[clamp(20px,4vw,48px)] py-0"
      fluid
    >
      <a
        class="whitespace-nowrap font-serif text-2xl text-text no-underline max-sm:hidden"
        href="#topo"
      >
        gustavo do prado
      </a>

      <ul
        class="m-0 flex min-w-0 list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <li v-for="link in redir" :key="link.href" class="flex">
          <v-btn
            :href="link.href"
            class="px-3 text-small font-normal normal-case tracking-normal text-muted indent-0 transition-colors motion-reduce:transition-none hover:bg-surface-2 hover:text-text [&_.v-btn\_\_overlay]:opacity-0"
            height="40"
            variant="text"
            :ripple="false"
          >
            {{ link.label }}
          </v-btn>
        </li>
      </ul>
    </v-container>
  </v-toolbar>

  <v-sheet
    class="relative overflow-hidden border-b-[1px] border-line bg-bg bg-[image:radial-gradient(60%_80%_at_100%_0%,var(--glow-blue),transparent_70%),radial-gradient(50%_70%_at_0%_100%,var(--glow-purple),transparent_70%)] py-[clamp(48px,8vw,96px)] text-text"
    id="topo"
    tag="header"
  >
    <v-container
      class="mx-auto max-w-[1200px] px-[clamp(20px,4vw,48px)] py-0"
      fluid
    >
      <div
        class="grid items-center gap-[clamp(24px,5vw,64px)] sm:grid-cols-[auto_1fr]"
      >
        <v-avatar
          class="border border-solid border-line bg-surface-2"
          rounded="circle"
          size="clamp(120px, 22vw, 240px)"
        >
          <img
            class="block h-full w-full object-cover"
            src="/assets/Photo.jpeg"
            alt="Foto de Gustavo do Prado"
          />
        </v-avatar>

        <div>
          <h1
            class="m-0 font-serif text-[clamp(2.6rem,6vw,4rem)] font-normal leading-[1.1] tracking-[-0.01em] text-accent"
          >
            gustavo do prado
          </h1>
          <p class="mt-3 text-[1.375rem] font-medium">
            Desenvolvedor fullstack: PHP/Laravel, TypeScript, Vue.js e Linux
          </p>
          <p class="mt-4 max-w-[62ch] text-muted">
            Bacharel em Ciência da Computação pela UFPR, com experiência prática
            em desenvolvimento back-end e em gestão de times. Na Ecomp, a empresa
            júnior de computação da UFPR, fui Diretor de Qualidade, de
            Desenvolvimento Humano e Gerente do Administrativo-Financeiro.
          </p>

          <div class="mt-7 flex flex-wrap gap-3">
            <v-btn
              class="rounded-full border-[1px] border-accent bg-accent px-[22px] text-small font-medium normal-case tracking-normal text-[#04101a] indent-0 transition-colors motion-reduce:transition-none [&_.v-btn\_\_overlay]:opacity-0"
              href="#contato"
              height="48"
              variant="flat"
              :ripple="false"
            >
              Falar comigo
            </v-btn>
            <v-btn
              class="rounded-full border-[1px] border-line bg-surface px-[22px] text-small font-medium normal-case tracking-normal text-text indent-0 transition-colors motion-reduce:transition-none hover:border-accent [&_.v-btn\_\_overlay]:opacity-0"
              :href="links.linkedin"
              height="48"
              variant="outlined"
              :ripple="false"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </v-btn>
            <v-btn
              class="rounded-full border-[1px] border-line bg-surface px-[22px] text-small font-medium normal-case tracking-normal text-text indent-0 transition-colors motion-reduce:transition-none hover:border-accent [&_.v-btn\_\_overlay]:opacity-0"
              :href="links.github"
              height="48"
              variant="outlined"
              :ripple="false"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </v-btn>
          </div>
        </div>
      </div>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
import links_json from '@/data/links.json';

interface Links {
  email: string,
  github: string,
  linkedin: string
}

const links: Links = links_json;

const redir = [
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];
</script>
