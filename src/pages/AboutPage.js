import React from "react";

const AboutPage = () => {
  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1>ℹ️ Про проєкт та технології</h1>
        <p className="subtitle">Дізнайтеся більше про те, що ховається під капотом</p>
      </div>

      <div className="page-content">
        <p>
          Маршрутизація на стороні клієнта (Client-Side Routing) дозволяє створювати так звані 
          <strong> Single Page Applications (SPA)</strong>. Користувач відчуває роботу сайту як повноцінного 
          нативного додатка.
        </p>

        <h3 className="section-title">🛠 Використані компоненти React Router:</h3>
        <div className="tech-grid">
          <div className="tech-card">
            <h4>&lt;BrowserRouter&gt;</h4>
            <p>Зберігає поточну локацію в адресному рядку браузера та використовує історію переходів.</p>
          </div>
          <div className="tech-card">
            <h4>&lt;Routes&gt; та &lt;Route&gt;</h4>
            <p>Слухають зміни URL та вирішують, який саме компонент потрібно відрендерити на екрані.</p>
          </div>
          <div className="tech-card">
            <h4>&lt;Link&gt;</h4>
            <p>Замінює стандартний тег посилання <code>&lt;a&gt;</code>, перехоплює клік і робить перехід без перезапуску.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;