import React from 'react'
import './Footer.css'

const Footer = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🐴</span>
              <span className="logo-text">Клуб Коней</span>
            </div>
            <p className="footer-description">
              Де елегантність зустрічається з гармонією. 
              Ваш надійний партнер у світі верхової їзди.
            </p>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Навігація</h4>
            <ul className="footer-links">
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>Про нас</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Послуги</a></li>
              <li><a href="#horses" onClick={(e) => { e.preventDefault(); scrollToSection('horses') }}>Наші коні</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Контакти</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Контакти</h4>
            <ul className="footer-contact">
              <li>📞 +380 (50) 123-45-67</li>
              <li>✉️ info@clubofhorses.ua</li>
              <li>📍 вул. Кінна, 123, Київ</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Соціальні мережі</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">📘</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
              <a href="#" className="social-link" aria-label="YouTube">📺</a>
              <a href="#" className="social-link" aria-label="Telegram">✈️</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Клуб Коней. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer



