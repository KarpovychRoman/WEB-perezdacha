import React from "react";

const AboutMe = () => {
  return (
    <div className="portfolio-page animate-fade">
      <section className="hero-section">
        <h1>Привіт, я Роман Карпович 👋</h1>
        <p className="age-badge">20 років | Початківець React Розробник</p>
        <p className="bio-text">
          Я навчаюся веб-розробці та створюю сучасні single-page додатки. Моя мета — перетворювати складні технічні завдання на зручні та красиві інтерфейси. Ціную чистий код, постійне вдосконалення навичок та командну роботу. Захоплююся сучасними технологіями та новими підходами у Frontend-архітектурі.
        </p>
      </section>

      <section className="projects-section">
        <h2>💻 Мої проєкти на GitHub</h2>
        <div className="project-categories">
          <div className="project-category-card">
            <h3>🎨 HTML + CSS</h3>
            <p>Основи верстки, адаптивні лендінги та семантична структура сайтів.</p>
            <a href="https://github.com/KarpovychRoman/WEB-perezdacha" className="repo-btn" target="_blank" rel="noreferrer">Дивитись репозиторій</a>
          </div>

          <div className="project-category-card">
            <h3>⚡ JavaScript</h3>
            <p>Динамічна логіка, робота з DOM-деревом та базові алгоритми на JS.</p>
            <a href="https://github.com/KarpovychRoman/WEB-perezdacha" className="repo-btn" target="_blank" rel="noreferrer">Дивитись репозиторій</a>
          </div>

          <div className="project-category-card">
            <h3>⚛️ React</h3>
            <p>Компоненти, стейти (useState, useEffect), робота з REST API та маршрутизація.</p>
            <a href="https://github.com/KarpovychRoman/WEB-perezdacha" className="repo-btn" target="_blank" rel="noreferrer">Дивитись репозиторій</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutMe;