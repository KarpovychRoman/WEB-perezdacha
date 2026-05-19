import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="portfolio-header">
      <div className="portfolio-logo">Роман Карпович | Dev</div>
      <nav className="portfolio-nav">
        <Link to="/about">Про мене</Link>
        <Link to="/my-city">Моє місто</Link>
        <Link to="/my-future">Мій розвиток</Link>
      </nav>
    </header>
  );
};

export default Header;