import React from "react";
import Card from "../Card/Card";
import "./Main.css";

function Main({ cards }) {
  return (
    <main className="main-content">
      <div className="gallery-title-wrapper">
        <h1 className="gallery-title">🌅 Галерея дивовижних пейзажів</h1>
        <p className="gallery-subtitle">Лабораторна робота №12: Робота з React Props та списками</p>
      </div>
      
      <div className="gallery-grid">
        {cards.map((card) => (
          <Card 
            key={card.id} 
            title={card.title} 
            description={card.description} 
            image={card.image} 
          />
        ))}
      </div>
    </main>
  );
}

export default Main;