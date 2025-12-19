import React from 'react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '🏇',
      title: 'Верхова їзда',
      description: 'Індивідуальні та групові заняття з верхової їзди для всіх рівнів підготовки',
      color: 'var(--pastel-pink)'
    },
    {
      icon: '👶',
      title: 'Дитячі програми',
      description: 'Спеціальні програми для дітей, де вони навчаються доглядати за кіньми та верховій їзді',
      color: 'var(--pastel-lavender)'
    },
    {
      icon: '🎓',
      title: 'Професійне навчання',
      description: 'Поглиблені курси для тих, хто хоче стати професійним вершником',
      color: 'var(--pastel-mint)'
    },
    {
      icon: '🐴',
      title: 'Догляд за кіньми',
      description: 'Навчання правильному догляду, годуванню та взаємодії з кіньми',
      color: 'var(--pastel-peach)'
    },
    {
      icon: '📸',
      title: 'Фотосесії',
      description: 'Організація фотосесій з нашими кіньми в мальовничій природній обстановці',
      color: 'var(--pastel-blue)'
    },
    {
      icon: '🎉',
      title: 'Святкові події',
      description: 'Організація днів народження, корпоративів та інших святкувань',
      color: 'var(--pastel-yellow)'
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Наші послуги</h2>
          <p className="section-subtitle">Широкий спектр можливостей для всіх вікових груп</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon" style={{ background: service.color }}>
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <button className="service-btn">Дізнатися більше</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services



