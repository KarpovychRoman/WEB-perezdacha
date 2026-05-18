import React, { useState, useEffect } from "react";
import "./ColorBlock.css";

function ColorBlock() {
  const [color, setColor] = useState("red");

  const toggleColor = () => {
    setColor((prevColor) => (prevColor === "red" ? "blue" : "red"));
  };

  useEffect(() => {
    console.log(`🎨 Колір блока змінено! Поточний колір: ${color.toUpperCase()}`);
  }, [color]);

  return (
    <div className="color-card">
      <h2>🎨 Інтерактивна зміна кольору (Лабораторна №14)</h2>
      
      <div className="display-block" style={{ backgroundColor: color }}>
        <span className="block-text">{color === "red" ? "Червоний" : "Синій"}</span>
      </div>

      <button className="color-btn" onClick={toggleColor}>
        Змінити колір блока
      </button>
      
      <p className="hint">💡 Натисніть F12, щоб перевірити useEffect в консолі браузера</p>
    </div>
  );
}

export default ColorBlock;