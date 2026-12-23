<script setup lang="ts">
import { useScrollRestoration } from "vue-router/experimental";
import HeroSection from "./components/HeroSection.vue";
import ProcessSection from "./components/ProcessSection.vue";
import TopicsSection from "./components/TopicsSection.vue";

useScrollRestoration();
</script>

<template>
  <main id="top">
    <HeroSection />
    <ProcessSection />
    <TopicsSection />
  </main>
</template>
