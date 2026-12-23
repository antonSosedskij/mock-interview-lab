<template>
  <header class="header">
    <RouterLink to="/" class="brand" aria-label="Mock Interview Lab — на главную">
      <span class="brand-mark" aria-hidden="true"></span>
      <span>mock interview lab</span>
    </RouterLink>
    <nav class="navigation" aria-label="Навигация по странице">
      <RouterLink to="/#process">Как это работает</RouterLink>
      <RouterLink to="/#topics">Темы</RouterLink>
    </nav>
    <div class="header-actions">
      <button class="sign-in" type="button" disabled>Войти</button>
      <button class="button button-small" type="button" disabled>Регистрация<span aria-hidden="true">↗</span></button>
    </div>
  </header>
</template>
