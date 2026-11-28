<template>
  <nav class="nav" aria-label="Seções">
    <div class="wrap">
      <a class="logo" href="#topo">gustavo do prado</a>
      <ul class="nav-links">
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#tecnologias">Tecnologias</a></li>
        <li><a href="#experiencia">Experiência</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </div>
  </nav>

  <header class="hero" id="topo">
    <div class="wrap">
      <img class="photo" src="/assets/Photo.jpeg">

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
          <a class="btn primary" href="#contato">Falar comigo</a>
          <a class="btn" href="#contato">LinkedIn</a>
          <a class="btn" href="#contato">GitHub</a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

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

.nav .wrap {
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
  margin: 0;
  padding: 0;
  list-style: none;
  overflow-x: auto;
}

.nav-links a {
  display: block;
  padding: 10px 12px;
  font-size: 1rem;
  color: var(--muted);
  text-decoration: none;
  border-radius: 8px;
  white-space: nowrap;
  transition: color 0.15s, background-color 0.15s;
}

.nav-links a:hover {
  color: var(--text);
  background: var(--surface-2);
}

/* header / hero */
.hero {
  position: relative;
  overflow: hidden;
  padding: clamp(48px, 8vw, 96px) 0;
  border-bottom: 1px solid var(--line);
  background:
    radial-gradient(60% 80% at 100% 0%, var(--glow-blue), transparent 70%),
    radial-gradient(50% 70% at 0% 100%, var(--glow-purple), transparent 70%);
}

.hero .wrap {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(24px, 5vw, 64px);
  align-items: center;
}

.photo {
  width: clamp(120px, 22vw, 240px);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  /*padding: 12px;*/
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface-2);
  color: var(--muted);
  font-size: 1rem;
  text-align: center;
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

.btn {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 22px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text);
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.15s;
}

.btn:hover {
  border-color: var(--accent);
}

.btn.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: #04101a;
}

@media (max-width: 640px) {
  .hero .wrap {
    grid-template-columns: 1fr;
  }

  .logo {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-links a,
  .btn {
    transition: none;
  }
}
</style>
