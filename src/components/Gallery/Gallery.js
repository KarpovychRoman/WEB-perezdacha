import React, { useState, useEffect } from "react";
import { fetchPhotos } from "../../api/photosApi";
import "./Gallery.css";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPhotos = async () => {
      setLoading(true);
      const data = await fetchPhotos(page, 4); // завантажуємо по 4 штуки
      setPhotos(data);
      setLoading(false);
    };

    loadPhotos();
  }, [page]);

  const handleNext = () => setPage((prev) => prev + 1);
  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1); // захист від page < 1
  };

  return (
    <div className="gallery-container">
      <h2 className="gallery-title">📸 Динамічна АПІ-Галерея (Лаба 17)</h2>
      
      {loading ? (
        <div className="loader">Завантаження зображень...</div>
      ) : (
        <div className="photos-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <div className="image-wrapper">
                <img src={photo.download_url} alt={photo.author} />
              </div>
              <div className="photo-info">
                <span className="author-label">Автор:</span>
                <span className="author-name">{photo.author}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pagination-controls">
        <button onClick={handlePrev} disabled={page <= 1 || loading} className="nav-button">
          ⬅ Попередні
        </button>
        <span className="page-indicator">Сторінка <strong>{page}</strong></span>
        <button onClick={handleNext} disabled={loading} className="nav-button">
          Наступні ➡
        </button>
      </div>
    </div>
  );
};

export default Gallery;