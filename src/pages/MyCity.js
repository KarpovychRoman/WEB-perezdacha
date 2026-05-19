import React, { useState, useEffect } from "react";
import { fetchKyivWeather } from "../api/weatherApi";

const MyCity = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWeather = async () => {
      const data = await fetchKyivWeather();
      setWeather(data);
      setLoading(false);
    };
    getWeather();
  }, []);

  return (
    <div className="portfolio-page animate-fade">
      <section className="city-info">
        <h1>🏙 Моє місто — Київ</h1>
        <p className="coordinates-tag">Координати: 50.45° N, 30.52° E | Країна: Україна 🇺🇦</p>
        <p>
          Київ — столиця України, одне з найстаріших та найкрасивіших міст Європи, розташоване на річці Дніпро. Це великий культурний, політичний та освітній центр, який поєднує в собі багатовікову історію та ритм сучасного мегаполісу.
        </p>
      </section>

      <section className="weather-section">
        <h2>🌤 Поточна погода в місті</h2>
        {loading ? (
          <p className="loading-text">Отримуємо дані з метеостанції...</p>
        ) : weather ? (
          <div className="weather-card">
            <div className="temp-display">{weather.current.temperature_2m}°C</div>
            <div className="weather-details">
              <p><strong>Відчувається як:</strong> {weather.current.apparent_temperature}°C</p>
              <p><strong>Вологість:</strong> {weather.current.relative_humidity_2m}%</p>
              <p><strong>Статус:</strong> Дані оновлено в реальному часі за допомогою Open-Meteo API</p>
            </div>
          </div>
        ) : (
          <p className="error-text">Не вдалося завантажити погодні дані.</p>
        )}
      </section>
    </div>
  );
};

export default MyCity;