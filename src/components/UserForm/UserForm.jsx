import React, { useState } from "react";
import "./UserForm.css";

function UserForm() {
  // Створюємо єдиний стан для всієї форми з твоїми початковими даними
  const [formData, setFormData] = useState({
    name: "Роман",
    surname: "Карпович",
    groupCode: "КН-22003б",
    email: "kn22-r.karpovych@nubip.edu.ua",
  });

  // Універсальний обробник для зміни будь-якого поля форми
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value, // Динамічно оновлюємо потрібний ключ
    }));
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>📝 Редагування профілю студента</h2>
        <p className="form-subtitle">Лабораторна робота №13: Робота з React State</p>

        <form onSubmit={(e) => e.preventDefault()} className="user-form">
          <div className="input-group">
            <label>Ім'я:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Введіть ім'я"
            />
          </div>

          <div className="input-group">
            <label>Прізвище:</label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              placeholder="Введіть прізвище"
            />
          </div>

          <div className="input-group">
            <label>Код групи:</label>
            <input
              type="text"
              name="groupCode"
              value={formData.groupCode}
              onChange={handleChange}
              placeholder="Введіть код групи"
            />
          </div>

          <div className="input-group">
            <label>Електронна пошта:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Введіть email"
            />
          </div>
        </form>
      </div>

      {/* Блок відображення введених даних під формою */}
      <div className="preview-card">
        <h3>🔍 Живий перегляд даних (Live Preview)</h3>
        <ul className="preview-list">
          <li>
            <strong>Ім'я:</strong> {formData.name || <span className="empty">не вказано</span>}
          </li>
          <li>
            <strong>Прізвище:</strong> {formData.surname || <span className="empty">не вказано</span>}
          </li>
          <li>
            <strong>Код групи:</strong> {formData.groupCode || <span className="empty">не вказано</span>}
          </li>
          <li>
            <strong>Електронна пошта:</strong> {formData.email || <span className="empty">не вказано</span>}
          </li>
        </ul>
      </div>
    </div>
  );
}

export default UserForm;