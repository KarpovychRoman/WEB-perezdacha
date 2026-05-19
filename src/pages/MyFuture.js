import React from "react";

const MyFuture = () => {
  return (
    <div className="portfolio-page animate-fade">
      <section className="dream-job">
        <h1>🌱 Мій розвиток та робота мрії</h1>
        <p>
          Моя мрія — стати <strong>Middle Fullstack Developer</strong> у сучасній продуктовій IT-компанії. Я хочу проектувати архітектуру додатків, які полегшують повсякденне життя мільйонів користувачів у всьому світі.
        </p>
      </section>

      <section className="steps-section">
        <h2>🚀 3 кроки до досягнення мети</h2>
        <div className="timeline">
          <div className="timeline-step">
            <div className="step-num">1</div>
            <div className="step-content">
              <h3>Впевнений Junior Frontend</h3>
              <p>Опанувати React на професійному рівні, вивчити екосистему Redux Toolkit, TypeScript та навчитися писати чисті автотести для компонентів.</p>
            </div>
          </div>

          <div className="timeline-step">
            <div className="step-num">2</div>
            <div className="step-content">
              <h3>Вивчення Backend платформи</h3>
              <p>Опанувати розробку серверної логіки на Node.js (Express/NestJS) та навчитися грамотно проєктувати бази даних за допомогою PostgreSQL та MongoDB.</p>
            </div>
          </div>

          <div className="timeline-step">
            <div className="step-num">3</div>
            <div className="step-content">
              <h3>Комерційний досвід та архітектура</h3>
              <p>Пройти стажування, потрапити на реальний великий комерційний проєкт, прокачати Soft Skills та навчитися патернам проектування масштабних систем.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="motivation-section">
        <blockquote className="motivation-quote">
          "Найкращий спосіб передбачити своє майбутнє — це створити його самому."
        </blockquote>
      </section>
    </div>
  );
};

export default MyFuture;