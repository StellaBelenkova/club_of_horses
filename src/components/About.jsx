import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Про наш клуб</h2>
          <p className="section-subtitle">Де традиції зустрічаються з сучасністю</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <div className="about-card">
              <div className="card-icon">🌿</div>
              <h3>Наша місія</h3>
              <p>
                Ми створюємо простір, де кожен може відчути особливий зв'язок з природою 
                через спілкування з нашими чудовими кіньми. Наша мета - поширювати любов 
                до цих благородних тварин та навчати правильному догляду за ними.
              </p>
            </div>
            
            <div className="about-card">
              <div className="card-icon">✨</div>
              <h3>Наші цінності</h3>
              <p>
                Безпека, повага та турбота - це основні принципи нашої роботи. 
                Ми прагнемо створити дружнє середовище, де і діти, і дорослі можуть 
                навчатися верховій їзді та розвивати свої навички.
              </p>
            </div>
            
            <div className="about-card">
              <div className="card-icon">🏆</div>
              <h3>Наш досвід</h3>
              <p>
                Більше 15 років ми працюємо з кіньми та навчаємо верховій їзді. 
                Наші інструктори мають професійну освіту та багаторічний досвід роботи 
                з різними категоріями вершників.
              </p>
            </div>
          </div>
          
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">років досвіду</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">щасливих клієнтів</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">чудових коней</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">задоволення</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About



