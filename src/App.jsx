import React from "react";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import "./index.css";

function App() {
  const cardsData = [
    {
      id: 1,
      title: "Гірське озеро",
      description: "Кришталево чисте озеро серед високих засніжених вершин Альп.",
      imageUrl: "/1.jpg" // Шлях до першої картинки в папці public
    },
    {
      id: 2,
      title: "Осінній ліс",
      description: "Золоті та багряні барви дерев уздовж звивистої лісової стежки.",
      imageUrl: "/2.jpg" // Шлях до другої картинки в папці public
    },
    {
      id: 3,
      title: "Тропічний пляж",
      description: "Білосніжний пісок, розлогі пальми та бірюзові хвилі океану.",
      imageUrl: "/3.jpg" // Шлях до третьої картинки в папці public
    },
    {
      id: 4,
      title: "Вечірній каньйон",
      description: "Величні скелі Гранд-Каньйону в променях західного сонця.",
      imageUrl: "/4.jpg" // Шлях до другої картинки в папці public
    },
    {
      id: 5,
      title: "Лавандове поле",
      description: "Безкінечні фіолетові ряди квітучої лаванди у Провансі.",
      imageUrl: "/5.jpg" // Шлях до другої картинки в папці public
    }
  ];

  return (
    <div className="app-container">
      <Header />
      <Main cards={cardsData} />
      <Footer />
    </div>
  );
}

export default App;