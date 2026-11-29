import { useState } from 'react';
import { translateNode, useLocale } from '../i18n';
import './RunnerProfile.css';

const levels = [
  { name: 'Começando agora', detail: 'Até 5 km, quero criar o hábito' },
  { name: 'Intermediária', detail: 'Corro 10K e quero baixar o tempo' },
  { name: 'Avançada', detail: 'Meia e maratona no calendário' },
];
const distances = ['5K', '10K', '21K', '42K', 'Trail'];

function BackIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>;
}

export default function RunnerProfile({ onBack, onComplete, initialCity = 'São Paulo, SP' }) {
  const language = useLocale();
  const [level, setLevel] = useState('Intermediária');
  const [selectedDistances, setSelectedDistances] = useState(['10K', '21K']);
  const [weeklyGoal, setWeeklyGoal] = useState(20);
  const [city, setCity] = useState(initialCity);

  const toggleDistance = (distance) => setSelectedDistances((selected) => (
    selected.includes(distance) ? selected.filter((item) => item !== distance) : [...selected, distance]
  ));

  return translateNode((
    <main className="runner-screen">
      <section className="runner-phone" aria-label="Perfil do corredor">
        <button className="runner-back" aria-label="Voltar" onClick={onBack}><BackIcon /></button>
        <div className="runner-progress" aria-label="Etapa 2 de 3"><i /><i /><i /><span>2 de 3</span></div>
        <h1 className="runner-title">Como você corre hoje?</h1>

        <div className="runner-levels" role="group" aria-label="Nível de corrida">
          {levels.map((item) => <button key={item.name} className={`runner-level ${level === item.name ? 'selected' : ''}`} onClick={() => setLevel(item.name)}>
            <span className="level-check">{level === item.name ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3.2 3.2L15.5 6" /></svg> : null}</span>
            <span className="level-copy"><strong>{item.name}</strong><small>{item.detail}</small></span>
          </button>)}
        </div>

        <label className="distance-label">Distância favorita</label>
        <div className="distance-list" role="group" aria-label="Distâncias favoritas">
          {distances.map((distance) => <button key={distance} className={`distance-chip ${selectedDistances.includes(distance) ? 'selected' : ''}`} aria-pressed={selectedDistances.includes(distance)} onClick={() => toggleDistance(distance)}>{distance}</button>)}
        </div>

        <div className="weekly-goal">
          <div><span>Meta semanal</span><strong>{weeklyGoal}<small> km</small></strong></div>
          <div className="goal-controls">
            <button aria-label="Diminuir meta" onClick={() => setWeeklyGoal((goal) => Math.max(0, goal - 5))}>−</button>
            <button aria-label="Aumentar meta" onClick={() => setWeeklyGoal((goal) => goal + 5)}>+</button>
          </div>
        </div>

        <label className="city-field">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></svg>
          <span><small>Cidade</small><input value={city} onChange={(event) => setCity(event.target.value)} aria-label="Cidade" /></span>
        </label>

        <button className="runner-finish" onClick={() => onComplete?.({ city })}>Concluir</button>
        <div className="runner-home-indicator" />
      </section>
    </main>
  ), language);
}
