<script setup lang="ts">
import { ref } from 'vue';

const showInterviewInfo = ref(false);

const toggleDetails = () => {
  const current = showInterviewInfo.value;
  showInterviewInfo.value = !current;
}
</script>

<template>
  <main class="page">
    <header class="header">
      <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
      <span class="brand-name">Mock Interview Lab</span>
      <span class="status"><span class="status-dot"></span> В разработке</span>
    </header>

    <div class="content">
      <section class="intro" aria-labelledby="page-title">
        <p class="eyebrow"><span class="eyebrow-line"></span> Тренировочные собеседования</p>
        <h1 id="page-title">Mock Interview Lab</h1>
        <p class="headline">К собеседованию<br /><span>готовятся заранее.</span></p>
        <p class="description">
          Практикуйся отвечать на вопросы и находи темы для роста.
          Текстовое AI-собеседование для fullstack JavaScript/TypeScript-разработчиков.
        </p>
        <div class="topics" aria-label="Направления">
          <span>JavaScript / TypeScript</span>
          <span>Frontend</span>
          <span>Node.js</span>
          <span>Базы данных</span>
        </div>
      </section>

      <section class="details" aria-labelledby="details-title">
        <div class="details-heading">
          <div>
            <p class="section-label">О процессе <span> / 01</span></p>
            <h2 id="details-title">Как проходит собеседование</h2>
          </div>
          <span class="details-icon" aria-hidden="true">↗</span>
        </div>
        <p class="details-intro">
          От выбора темы до разбора ответов — в удобном текстовом формате.
        </p>
        <button
          @click="toggleDetails()"
          :aria-expanded="showInterviewInfo"
          aria-controls="interview-details"
          type="button"
          class="details-button"
        >
          {{ showInterviewInfo ? "Скрыть подробности" : "Подробнее" }}
          <span aria-hidden="true">{{ showInterviewInfo ? "−" : "+" }}</span>
        </button>
        <div v-if="showInterviewInfo" id="interview-details" class="details-content">
          <ol>
            <li><strong>Выбери направление.</strong> Укажи темы и уровень: junior, middle или senior.</li>
            <li><strong>Пройди интервью.</strong> Отвечай на вопросы AI в текстовом формате и заверши сессию, когда будешь готов.</li>
            <li><strong>Получи обратную связь.</strong> Посмотри общую оценку, разбор ответов, сильные и слабые стороны и рекомендации для подготовки.</li>
          </ol>
          <p>Завершённые собеседования можно будет найти в истории после регистрации.</p>
        </div>
      </section>
    </div>

    <footer class="footer">
      <span>Практика, которая помогает расти.</span>
      <span>FULLSTACK JS / TS</span>
    </footer>
  </main>
</template>

<style src="./base.css"></style>
<style scoped src="./app.css"></style>
