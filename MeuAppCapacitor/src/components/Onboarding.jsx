import { useState } from 'react';
import { translateNode, useLocale } from '../i18n';
import simbolo from '../assets/images/simbolo.svg';
import './Onboarding.css';

function PinIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="#5cf79c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>;
}

function FlameIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="#06130e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>;
}

const pages = [
  { badge: '8 corridas perto de você', title: 'Encontre sua próxima largada', description: 'Busque corridas pela data e pela distância, marque no calendário e o Kivo faz a contagem até o dia da prova.', feature: 'Meia Maratona de SP', detail: 'faltam 12 dias · 21K' },
  { badge: '10 corridas este mês', title: 'Acompanhe seu progresso', description: 'Veja seu histórico de provas, marcas pessoais e evolução ao longo do tempo.', feature: 'São Silvestre 2026', detail: 'faltam 45 dias · 15K' },
  { badge: '5 novos desafios', title: 'Desafie seus limites', description: 'Participe de desafios semanais, ganhe conquistas e compartilhe suas vitórias com amigos.', feature: 'Meia Maratona do Rio', detail: 'faltam 60 dias · 21K' },
];

export default function Onboarding({ onComplete, initialPage = 0 }) {
  const language = useLocale();
  const [currentPage, setCurrentPage] = useState(initialPage);
  const page = pages[currentPage];
  const next = () => {
    if (currentPage === pages.length - 1) onComplete?.(currentPage);
    else setCurrentPage((index) => index + 1);
  };
  return translateNode((
    <main className="onboarding-container">
      <section className="onboarding-phone" aria-label="Apresentação do Kivo">
        <header className="onboarding-header">
          <img src={simbolo} alt="Kivo" className="onboarding-logo" />
          <button className="skip-btn" onClick={() => onComplete?.(currentPage)}>Pular</button>
        </header>
        <div className="map-card" aria-label="Mapa de corridas próximas">
          <svg className="city-map" viewBox="0 0 353 400" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="routeGradient" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#00d9af"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs>
            <g className="streets">
              <path d="M-15 72 370 45M-20 164 370 202M-15 246 370 238M-10 310 370 278M16 -10 0 410M57 -8 77 410M113 -10 102 410M175 -10 162 410M239 -10 226 410M293 -10 307 410"/>
              <path d="m103 -8 77 44 79 51 110 67M-12 101l92-5 61-63M230 120l131-6M-10 271l127 4 95 34 149-7"/>
            </g>
            <path className="park" d="m214 0 46 0 30 60 4 66-45 10-20-45z"/>
            <path className="route-shadow" d="M64 318 77 124 162 107 172 177 249 196 275 118 300 227 217 253 154 292 88 316"/>
            <path className="route-line" d="M64 318 77 124 162 107 172 177 249 196 275 118 300 227 217 253 154 292 88 316"/>
            <circle cx="64" cy="318" r="8" className="route-start"/><circle cx="88" cy="316" r="7" className="route-end"/>
          </svg>
          <div className="nearby-badge"><PinIcon /><span>{page.badge}</span></div>
          <div className="race-card"><span className="race-icon"><FlameIcon /></span><span className="race-copy"><strong>{page.feature}</strong><small>{page.detail}</small></span></div>
        </div>
        <h1 className="main-title">{page.title}</h1>
        <p className="description">{page.description}</p>
        <nav className="pagination" aria-label="Etapas do onboarding">
          {pages.map((_, index) => <button key={index} aria-label={`Etapa ${index + 1}`} className={`pagination-dot ${index === currentPage ? 'active' : ''}`} onClick={() => setCurrentPage(index)} />)}
        </nav>
        <button className="next-btn" onClick={next}>Próximo</button>
        <div className="onboarding-home-indicator" />
      </section>
    </main>
  ), language);
}
