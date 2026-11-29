<template>
  <SiteHeader />

  <main>
    <ProjectsSection />
    <FrameworksSection />
    <TimelineSection />
    <ContactSection />
  </main>
</template>

<script setup lang="ts">
import SiteHeader from "./components/SiteHeader.vue";
import ProjectsSection from "./components/ProjectsSection.vue"
import FrameworksSection from "./components/FrameworksSection.vue";
import ContactSection from "./components/ContactSection.vue";
import TimelineSection from "./components/TimelineSection.vue";

</script>
