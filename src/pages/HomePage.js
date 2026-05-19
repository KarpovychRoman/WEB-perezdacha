import React from "react";

const HomePage = () => {
  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1>🏠 Ласкаво просимо!</h1>
        <p className="subtitle">Це головна сторінка нашого багатосторінкового React-додатка</p>
      </div>
      
      <div className="page-content">
        <p>
          Даний проєкт створено в рамках <strong>Лабораторної роботи №16</strong> для демонстрації 
          можливостей клієнтської маршрутизації за допомогою бібліотеки <code>react-router-dom</code>.
        </p>

        <h3 className="section-title">✨ Ключові особливості проєкту:</h3>
        <ul className="custom-list">
          <li><strong>Миттєве перемикання:</strong> Перехід між сторінками відбувається без перезавантаження вкладки браузера.</li>
          <li><strong>Економія трафіку:</strong> Завантажуються лише необхідні компоненти, а не вся сторінка заново.</li>
          <li><strong>Чиста архітектура:</strong> Кожна сторінка винесена в окремий модуль у папці <code>src/pages/</code>.</li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;