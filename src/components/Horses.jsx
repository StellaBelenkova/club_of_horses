import React from 'react'
import './Horses.css'

const Horses = () => {
  const horses = [
    {
      name: 'Елегант',
      breed: 'Арабський скакун',
      age: '8 років',
      color: 'var(--pastel-pink)',
      description: 'Спокійний та дружній, ідеальний для початківців'
    },
    {
      name: 'Вітер',
      breed: 'Англійська верхова',
      age: '6 років',
      color: 'var(--pastel-lavender)',
      description: 'Енергійний та витривалий, підходить для досвідчених вершників'
    },
    {
      name: 'Зірка',
      breed: 'Фризька',
      age: '10 років',
      color: 'var(--pastel-mint)',
      description: 'Ласкава та терпляча, чудова для дітей та підлітків'
    },
    {
      name: 'Благородний',
      breed: 'Андалузький',
      age: '7 років',
      color: 'var(--pastel-peach)',
      description: 'Гордий та граційний, ідеальний для фотосесій'
    }
  ]

  return (
    <section id="horses" className="horses section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Наші коні</h2>
          <p className="section-subtitle">Зустрічайте наших чудових друзів</p>
        </div>
        
        <div className="horses-grid">
          {horses.map((horse, index) => (
            <div key={index} className="horse-card">
              <div className="horse-image" style={{ background: horse.color }}>
                <div className="horse-emoji">🐴</div>
              </div>
              <div className="horse-info">
                <h3 className="horse-name">{horse.name}</h3>
                <p className="horse-breed">{horse.breed}</p>
                <p className="horse-age">{horse.age}</p>
                <p className="horse-description">{horse.description}</p>
                <button className="horse-btn">Дізнатися більше</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Horses



