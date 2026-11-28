<template>
  <v-toolbar
    class="nav"
    height="64"
    flat
    tag="nav"
    aria-label="Seções"
  >
    <v-container class="wrap nav-inner" fluid>
      <a class="logo" href="#topo">gustavo do prado</a>

      <ul class="nav-links">
        <li v-for="link in links" :key="link.href">
          <v-btn
            :href="link.href"
            class="nav-link"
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

  <v-sheet class="hero" id="topo" tag="header">
    <v-container class="wrap hero-inner" fluid>
      <v-avatar
        class="photo"
        rounded="circle"
        size="clamp(120px, 22vw, 240px)"
      >
        <img src="/assets/Photo.jpeg" alt="Foto de Gustavo do Prado" />
      </v-avatar>

      <div>
        <h1>gustavo do prado</h1>
        <p class="tagline">
          Desenvolvedor fullstack: PHP/Laravel, TypeScript, Vue.js e Linux
        </p>
        <p class="summary">
          Bacharel em Ciência da Computação pela UFPR, com experiência prática
          em desenvolvimento back-end e em gestão de times. Na Ecomp, a empresa
          júnior de computação da UFPR, fui Diretor de Qualidade, de
          Desenvolvimento Humano e Gerente do Administrativo-Financeiro.
        </p>

        <div class="links">
          <v-btn
            class="btn primary"
            color="primary"
            href="#contato"
            height="48"
            rounded="pill"
            variant="flat"
            :ripple="false"
          >
            Falar comigo
          </v-btn>
          <v-btn
            class="btn"
            :href="$links.linkedin"
            height="48"
            rounded="pill"
            variant="outlined"
            :ripple="false"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </v-btn>
          <v-btn
            class="btn"
            :href="$links.github"
            height="48"
            rounded="pill"
            variant="outlined"
            :ripple="false"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </v-btn>
        </div>
      </div>
    </v-container>
  </v-sheet>
</template>

<script setup lang="ts">
const links = [
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];
</script>

<style scoped>
.wrap {
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 0 var(--gut);
}

/* navegação */
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(7, 6, 15, 0.88);
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
}

.logo {
  font-family: var(--serif);
  font-size: 1.5rem;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  gap: 4px;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow-x: auto;
}

.nav-links li {
  display: flex;
}

/* .nav-link.nav-link vence os estilos de tamanho do Vuetify */
.nav-link.nav-link {
  padding: 0 12px;
  color: var(--muted);
  font-size: 1rem;
  font-weight: 400;
  letter-spacing: normal;
  text-indent: 0;
  text-transform: none;
  transition: color 0.15s, background-color 0.15s;
}

.nav-link.nav-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

/* header / hero */
.hero {
  position: relative;
  overflow: hidden;
  padding: clamp(48px, 8vw, 96px) 0;
  border-bottom: 1px solid var(--line);
  color: var(--text);
  background:
    radial-gradient(60% 80% at 100% 0%, var(--glow-blue), transparent 70%),
    radial-gradient(50% 70% at 0% 100%, var(--glow-purple), transparent 70%);
}

.hero-inner {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(24px, 5vw, 64px);
  align-items: center;
}

.photo {
  border: 1px solid var(--line);
  background: var(--surface-2);
}

.photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h1 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(2.6rem, 6vw, 4rem);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--accent);
}

.tagline {
  margin: 12px 0 0;
  font-size: 1.375rem;
  font-weight: 500;
}

.summary {
  margin: 16px 0 0;
  max-width: 62ch;
  color: var(--muted);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

/* .btn.btn vence os estilos de tamanho do Vuetify */
.btn.btn {
  padding: 0 22px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text);
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: normal;
  text-indent: 0;
  text-transform: none;
  transition: border-color 0.15s;
}

.btn.btn:hover {
  border-color: var(--accent);
}

.btn.btn.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: #04101a;
}

/* Remove o overlay padrão do Vuetify para manter o hover do design */
.nav-link.nav-link :deep(.v-btn__overlay),
.btn.btn :deep(.v-btn__overlay) {
  opacity: 0;
}

@media (max-width: 640px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }

  .logo {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-link.nav-link,
  .btn.btn {
    transition: none;
  }
}
</style>
