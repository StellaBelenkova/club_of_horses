import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Дякуємо за ваше повідомлення! Ми зв\'яжемося з вами найближчим часом.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Зв'яжіться з нами</h2>
          <p className="section-subtitle">Ми завжди раді відповісти на ваші питання</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Адреса</h3>
              <p>вул. Кінна, 123<br />Київ, Україна</p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Телефон</h3>
              <p>+380 (50) 123-45-67<br />+380 (67) 123-45-67</p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <h3>Email</h3>
              <p>info@clubofhorses.ua<br />booking@clubofhorses.ua</p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">🕒</div>
              <h3>Години роботи</h3>
              <p>Пн-Пт: 9:00 - 20:00<br />Сб-Нд: 10:00 - 18:00</p>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Ваше ім'я"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Ваш email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Ваш телефон"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Ваше повідомлення"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn">
              Відправити повідомлення
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact



