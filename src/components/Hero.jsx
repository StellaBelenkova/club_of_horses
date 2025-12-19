import React from 'react'
import './Hero.css'

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>
      
      <div className="container">
        <div className="hero-content fade-in-up">
          <h1 className="hero-title">
            <span className="title-line">Елегантність</span>
            <span className="title-line">та Гармонія</span>
          </h1>
          <p className="hero-subtitle">
            Ласкаво просимо до нашого клубу, де кожна подорож з конем стає незабутньою пригодою
          </p>
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('services')}
            >
              Наші послуги
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              Зв'язатися з нами
            </button>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll">
        <div className="scroll-indicator"></div>
      </div>
    </section>
  )
}

export default Hero



