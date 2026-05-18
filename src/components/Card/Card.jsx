import React from "react";
import "./Card.css";

function Card({ title, description, image }) {
  const handleAlert = () => {
    alert(`Ви обрали локацію: "${title}" 🌟`);
  };

  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-img" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <button className="card-btn" onClick={handleAlert}>
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;