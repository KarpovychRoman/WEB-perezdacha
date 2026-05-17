import React, { useState, useEffect } from "react";
import "./Main.css";

function Main() {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Функція для завантаження котиків (колишній api.js)
  const fetchCats = async (pageNumber) => {
    setLoading(true);
    try {
      const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=4&page=${pageNumber}`);
      const data = await response.json();
      
      // Якщо це перша сторінка — записуємо котиків, якщо наступна — додаємо до вже існуючих
      if (pageNumber === 1) {
        setImages(data);
      } else {
        setImages((prevImages) => [...prevImages, ...data]);
      }
    } catch (error) {
      console.error("Помилка завантаження:", error);
    }
    setLoading(false);
  };

  // Завантажуємо котиків автоматично при першому запуску сайту
  useEffect(() => {
    fetchCats(1);
  }, []);

  // Обробник для кнопки "Завантажити ще" (колишній events.js)
  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchCats(nextPage);
  };

  return (
    <main className="main-content">
      {/* Галерея карток (колишній gallery.js) */}
      <div className="gallery">
        {images.map((cat, index) => (
          <div className="card" key={cat.id || index}>
            <img src={cat.url} alt="Милий котик" />
          </div>
        ))}
      </div>

      <div className="controls">
        <button className="load-btn" onClick={handleLoadMore} disabled={loading}>
          {loading ? "Завантаження..." : "Завантажити ще котиків"}
        </button>
      </div>
    </main>
  );
}

export default Main;