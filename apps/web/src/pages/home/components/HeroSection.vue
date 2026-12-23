<template>
  <section class="hero" aria-labelledby="page-title">
    <div class="hero-copy">
      <p class="badge">Практика для fullstack</p>
      <h1 id="page-title">К собеседованию<br />готовятся заранее.</h1>
      <p class="hero-description">Тренируйся отвечать на вопросы, замечай сильные стороны и находи темы для роста.</p>
      <button class="button button-primary" type="button" disabled>Начать подготовку <span aria-hidden="true">↗</span></button>
      <p class="hero-note">Текстовый формат · Junior / Middle / Senior</p>
      <p class="availability">Сервис в разработке</p>
    </div>

    <aside class="preview" aria-label="Пример собеседования">
      <div class="preview-header">
        <span class="label">Пример собеседования</span>
        <span class="preview-badge">Практика</span>
      </div>
      <div class="preview-conversation">
        <span class="avatar" aria-hidden="true">AI</span>
        <div class="conversation-content">
          <p class="interviewer">Интервьюер</p>
          <p class="question">В чём разница между let и const?</p>
          <div class="answer">
            <p class="label">Твой ответ</p>
            <p>Оба объявления имеют блочную область видимости, но значение переменной const нельзя переназначить…</p>
          </div>
        </div>
      </div>
      <div class="feedback">
        <p class="feedback-title"><span aria-hidden="true">↗</span> Пространство для роста</p>
        <p>После интервью — обратная связь и темы, на которые стоит обратить внимание.</p>
      </div>
    </aside>
  </section>
</template>
