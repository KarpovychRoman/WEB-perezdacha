import React from "react";

const ContactPage = () => {
  return (
    <div className="page-container animate-fade-in">
      <div className="page-header">
        <h1>📞 Зворотній зв'язок</h1>
        <p className="subtitle">Ми завжди раді вашим запитанням та пропозиціям</p>
      </div>

      <div className="page-content">
        <div className="contact-info-grid">
          <div className="contact-item">
            <strong>📍 Адреса головного офісу:</strong>
            <p>вулиця Університетська, буд. 12, Київ, Україна</p>
          </div>
          <div className="contact-item">
            <strong>📧 Електронна пошта:</strong>
            <p>support@reactrouterapp.com</p>
          </div>
          <div className="contact-item">
            <strong>📱 Телефон технічної підтримки:</strong>
            <p>+380 (44) 123-45-67</p>
          </div>
          <div className="contact-item">
            <strong>⏰ Графік роботи:</strong>
            <p>Пн - Пт: з 09:00 до 18:00</p>
          </div>
        </div>

        <h3 className="section-title">✉️ Напишіть нам повідомлення:</h3>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Ваше ім'я" className="form-input" />
          <input type="email" placeholder="Ваш Email" className="form-input" />
          <textarea placeholder="Текст вашого повідомлення..." rows="4" className="form-input"></textarea>
          <button type="submit" className="form-btn">Надіслати</button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;