<script setup lang="ts">
import { useScrollRestoration } from 'vue-router/experimental';

useScrollRestoration();
</script>

<template>
  <main class="not-found">
    <div class="not-found__content">
      <p class="not-found__label">Навигация / 404</p>
      <h1>Кажется, мы<br />немного сбились<br />с пути.</h1>
      <p class="not-found__description">
        Страница не найдена или больше недоступна.<br />
        Вернёмся на главную и продолжим подготовку.
      </p>
      <RouterLink class="not-found__link" to="/">Вернуться на главную</RouterLink>
      <p class="not-found__caption">Mock interview lab / продолжим практику</p>
    </div>
    <div class="illustration" aria-hidden="true">
      <span class="illustration__square illustration__square--top"></span>
      <span class="illustration__square illustration__square--left"></span>
      <span class="illustration__square illustration__square--right"></span>
      <div class="browser">
        <div class="browser__header">
          <div class="browser__dots"><span></span><span></span><span></span></div>
          <div class="browser__address">mockinterview / ...</div>
        </div>
        <div class="browser__body">
          <span class="browser__code">404</span>
          <span class="browser__line"></span>
          <span class="browser__line browser__line--short"></span>
        </div>
      </div>
      <p class="illustration__caption">Не нашли страницу — найдём другой путь</p>
    </div>
  </main>
</template>

<style scoped src="./not-found.css"></style>
