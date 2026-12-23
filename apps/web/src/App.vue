<script setup lang="ts">
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <div class="page">
    <SiteHeader />
    <RouterView/>
    <SiteFooter />
  </div>
</template>

<style src="./base.css"></style>
<style src="./app.css"></style>
