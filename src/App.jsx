import React from "react";
import Header from "./components/Header/Header";
import UserForm from "./components/UserForm/UserForm";
import Footer from "./components/Footer/Footer";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      {/* Викликаємо наш новий інпут-компонент форми */}
      <UserForm />
      <Footer />
    </div>
  );
}

export default App;