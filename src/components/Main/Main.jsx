import React from "react";
import Card from "../Card/Card";
import "./Main.css";

function Main({ cards }) {
  return (
    <main className="main-content">
      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            imageUrl={card.imageUrl} // Переконайся, що тут написано саме imageUrl!
          />
        ))}
      </div>
    </main>
  );
}

export default Main;