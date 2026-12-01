import { useEffect, useState } from 'react';
import { Localized, translateNode, translateText, useLocale } from '../i18n';
import './FeatureScreens.css';
import './WorkoutDisclaimer.css';

function Glyph({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    back: <path d="m15 18-6-6 6-6"/>, medal: <><circle cx="12" cy="15" r="6"/><path d="M8.5 3 12 9l3.5-6"/></>, crown: <path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7Z"/>, plus: <path d="M12 5v14M5 12h14"/>, cup: <><path d="M8 21h8m-4-4v4m-5-18h10v8a5 5 0 0 1-10 0V3Z"/><path d="M7 5H4v3a4 4 0 0 0 4 4m9-7h3v3a4 4 0 0 1-4 4"/></>, flame: <path d="M12 22a7 7 0 0 0 7-7c0-3-2-5-4-7 0 3-1 4-2 4 0-5-2-8-5-10 1 5-3 8-3 13a7 7 0 0 0 7 7Z"/>, route: <><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/></>, energy: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>, sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>, lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>, clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>, mountain: <path d="m3 20 7-14 4 8 2-4 5 10H3Z"/>, shoe: <path d="M3 15c4 0 6-2 8-7l3 3c2 2 4 3 7 3v5H3v-4Z"/>, share: <><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></>, check: <path d="m5 12 4 4L19 6"/>, play: <path d="m8 5 12 7-12 7V5Z"/>, pause: <><path d="M8 5v14M16 5v14"/></>, stop: <rect x="6" y="6" width="12" height="12" rx="2"/>, home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>, search: <><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></>, target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>, user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>, calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>, bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>, chevron: <path d="m9 18 6-6-6-6"/>, timer: <><circle cx="12" cy="14" r="7"/><path d="M12 10v4l2 2M9 2h6"/></>, pin: <><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>, plusSmall: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>, music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>, gps: <><path d="m3 11 18-8-8 18-2-8-8-2Z"/></>, speaker: <><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></>, filter: <><path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></>, bellRing: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>, link: <><path d="M10 13a5 5 0 0 0 7.5 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></>, weather: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2"/></>, heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  };
  return <svg {...common}>{paths[name] ?? paths.target}</svg>;
}

function BackButton({ onClick }) { return <button className="feature-back" aria-label="Voltar" onClick={onClick}><Glyph name="back"/></button>; }
function FeatureHeader({ title, onBack, action }) { return <header className="feature-header">{onBack && <BackButton onClick={onBack}/>}{title ? <h1>{title}</h1> : <span className="feature-header-spacer"/>}{action}</header>; }
function Progress({ value, tone = 'mint' }) { return <div className={`feature-progress ${tone}`}><span style={{ width: `${Math.max(0, Math.min(100, value))}%` }}/></div>; }
const HEX_TONES = { mint: ['#14f0c6', '#5cf79c'], gold: ['#ffc24d', '#ff8a3d'], gray: ['#1c1f26', '#1c1f26'] };
function HexBadge({ icon = 'cup', tone = 'mint', locked = false, size = 70 }) {
  const [from, to] = HEX_TONES[locked ? 'gray' : tone] ?? HEX_TONES.mint;
  const id = `hex-${tone}-${locked ? 'l' : 'u'}`;
  return <span className={`hex-badge ${tone} ${locked ? 'locked' : ''}`} style={{ width: size, height: size }}><svg className="hex" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={from}/><stop offset="1" stopColor={to}/></linearGradient></defs><polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="10" strokeLinejoin="round"/>{locked && <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="#262a33" strokeWidth="2" strokeLinejoin="round"/>}</svg><span className="hex-icon" style={{ width: size * 0.3, height: size * 0.3 }}><Glyph name={locked ? 'lock' : icon} size={size * 0.3}/></span></span>;
}
function FeatureTabs({ active = 'Metas', onNavigate = () => {} }) {
  const language = useLocale();
  const tabs = [['Início', 'home', 'home'], ['Corridas', 'search', 'races'], ['Treinar', 'play', 'prepareWorkout'], ['Metas', 'target', 'goals'], ['Perfil', 'user', 'profile']];
  return <nav className="feature-tabs">{tabs.map(([label, icon, destination]) => <button key={label} className={`${active === label ? 'active' : ''} ${label === 'Treinar' ? 'train' : ''}`} onClick={() => onNavigate(destination)}><Glyph name={icon}/>{label !== 'Treinar' && <small>{translateText(label, language)}</small>}</button>)}</nav>;
}
function Page({ children, title, onBack, action, tabs = false, tab = 'Metas', onNavigate, className = '', footer = null }) {
  const language = useLocale();
  return <main className="feature-screen"><section className={`feature-phone ${className}`}><div className="feature-scroll"><FeatureHeader title={translateText(title, language)} onBack={onBack} action={action}/>{translateNode(children, language)}</div>{(tabs || footer) && <div className="feature-fade"/>}{tabs && <FeatureTabs active={tab} onNavigate={onNavigate}/>}{footer && <div className="feature-footer">{translateNode(footer, language)}</div>}<div className="feature-home-indicator"/></section></main>;
}

const GOAL_RING_PROGRESS = 18.4 / 20;
export function GoalsScreen({ onBack, onNavigate }) {
  const [completedDays, setCompletedDays] = useState([0, 2, 3]);
  const days = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const toggleDay = (index) => setCompletedDays((current) => current.includes(index) ? current.filter((day) => day !== index) : [...current, index]);
  return <Page title="Metas" tabs tab="Metas" onNavigate={onNavigate} className="goals-page" action={<button className="round-action" aria-label="Adicionar meta"><Glyph name="plus"/></button>}>
    <section className="goal-hero"><div className="goal-ring"><svg viewBox="0 0 170 170" aria-hidden="true"><defs><linearGradient id="goal-ring-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs><circle cx="85" cy="85" r="77" fill="none" stroke="#1c1f26" strokeWidth="16"/><circle cx="85" cy="85" r="77" fill="none" stroke="url(#goal-ring-fill)" strokeWidth="16" strokeLinecap="round" pathLength="100" strokeDasharray={`${GOAL_RING_PROGRESS * 100} 100`} transform="rotate(-90 85 85)"/></svg><strong>18,4</strong><small>de 20 km</small></div><p>Meta da semana · 5 a 11 out</p>
      <div className="goal-days">{days.map((day, index) => <button key={`${day}-${index}`} onClick={() => toggleDay(index)}><i className={completedDays.includes(index) ? 'done' : index === 4 ? 'today' : ''}>{completedDays.includes(index) && <Glyph name="check"/>}</i><small>{day}</small></button>)}</div></section>
    <section className="goal-card"><div className="goal-card-head"><strong>Outubro</strong><b>64 de 100 km</b></div><Progress value={64}/></section>
    <button className="goal-card" onClick={() => onNavigate('countdown')}><span className="goal-line"><i className="goal-badge"><Glyph name="flame"/></i><span className="list-text"><strong>Pronta para a Meia de SP</strong><small>Maior treino: 16 de 21 km · até 17/10</small></span></span><Progress value={76}/></button>
    <button className="goal-card goal-streak" onClick={() => onNavigate('achievements')}><i className="goal-badge"><Glyph name="flame"/></i><span className="list-text"><strong>7 semanas seguidas</strong><small>Conta semana com 2 treinos ou mais.</small></span></button>
    <section className="list-card"><ListRow as="button" tone="mint" icon="medal" title="Conquistas" detail="9 de 24 medalhas" trail={<Glyph name="chevron"/>} onClick={() => onNavigate('achievements')}/><ListRow as="button" tone="mint" icon="cup" title="Desafios e ligas" detail="Liga SP · 4º lugar" trail={<Glyph name="chevron"/>} onClick={() => onNavigate('challenges')}/></section>
  </Page>;
}

export function ChallengesScreen({ onBack, onNavigate }) {
  const [joined, setJoined] = useState(true);
  const runners = [['MR', 'Marina R.', '52,1 km', 'orange'], ['PL', 'Pedro L.', '48,7 km', 'blue'], ['JC', 'Júlia C.', '44,0 km', 'pink'], ['AS', 'Você', '41,3 km', 'mint'], ['RM', 'Rafa M.', '38,9 km', 'gray']];
  return <Page title="Desafios e ligas" onBack={onBack} className="challenges-page">
    <section className="challenge-hero"><span>Desafio do mês</span><h2>100 km em outubro</h2><div className="challenge-number"><strong>64</strong><small>/ 100 km</small></div><Progress value={64}/><p>Faltam 26 dias · 3.218 pessoas participando</p></section>
    <button className="league-heading" onClick={() => setJoined((value) => !value)}><i className="goal-badge"><Glyph name="crown"/></i><span className="list-text"><strong>Liga São Paulo · Ouro</strong><small>{joined ? 'Top 3 sobem de divisão · termina em 2d 14h' : 'Toque para participar da liga'}</small></span></button>
    <section className="league-board">{runners.map(([initials, name, kilometers, color], index) => <div key={initials} className={`league-runner ${name === 'Você' ? 'you' : ''}`}><b>{index + 1}</b><i className={`runner-avatar ${color}`}>{initials}</i><span>{name}</span><strong>{kilometers}</strong></div>)}</section>
    <div className="league-prize"><Glyph name="cup"/><span>O 1º lugar da liga ganha a medalha física do mês.</span></div>
  </Page>;
}

export function AchievementsScreen({ onBack, onNavigate }) {
  const medals = [
    ['route', 'mint', 'Primeira 5K', false], ['energy', 'mint', '100 km no mês', false], ['cup', 'gold', 'Recorde 5K', false],
    ['sun', 'mint', 'Madrugadora', false], ['flame', 'gold', '7 semanas', false], ['lock', 'gray', 'Primeira meia', true],
    ['lock', 'gray', 'Maratonista', true], ['lock', 'gray', 'Trilheira', true], ['lock', 'gray', 'Liga Ouro', true],
  ];
  return <Page title="Conquistas" onBack={onBack} className="achievements-page">
    <section className="level-card"><div><b className="level-num">12</b><span className="list-text"><strong>Nível 12 · Ritmo constante</strong><small>660 XP para o nível 13</small></span></div><Progress value={78}/></section>
    <h2 className="section-title">Suas medalhas</h2>
    <div className="medal-grid">{medals.map(([icon, tone, title, locked]) => <button key={title} className={`medal-tile ${locked ? 'is-locked' : ''}`} onClick={() => locked ? null : onNavigate('medal')}><HexBadge icon={icon} tone={tone} locked={locked}/><span>{title}</span></button>)}</div>
    <button className="physical-medal-card" onClick={() => onNavigate('challenges')}><HexBadge icon="medal" tone="gold" size={54}/><span className="list-text"><strong>Medalha física de outubro</strong><small>Complete 100 km e receba em casa</small></span><b>R$ 49</b></button>
  </Page>;
}

function ListRow({ icon, title, detail, trail, tone, onClick, as: Tag = 'div' }) {
  return <Tag className="list-row" onClick={onClick}><i className={`list-icon ${tone ?? ''}`}><Glyph name={icon}/></i><span className="list-text"><strong>{title}</strong><small>{detail}</small></span>{trail}</Tag>;
}

export function RecordsScreen({ onBack, onNavigate }) {
  const bests = [['5K', '26:41', 'hoje', true], ['10K', '56:12', '12 set'], ['21K', '2:08:33', 'mai 2025'], ['42K', '—', 'próxima meta']];
  const rows = [['route', 'Maior distância', '18,2 km · 28 set'], ['energy', 'Km mais rápido', '4’48” · intervalado de 2 out'], ['mountain', 'Maior ganho de elevação', '214 m · trilha no Jaraguá']];
  const activities = [['Corrida da manhã', '5 out · 8,02 km', '5’53”'], ['Intervalado', '2 out · 5,10 km', '5’38”']];
  return <Page title="Recordes" onBack={onBack} className="records-page">
    <div className="records-grid">{[bests.slice(0, 2), bests.slice(2)].map((pair, index) => <div key={index}>{pair.map(([distance, time, date, isNew]) => <article key={distance} className={`personal-best ${isNew ? 'new-record' : ''}`}><span>{distance}{isNew && <i>Novo</i>}</span><strong className={time === '—' ? 'empty' : ''}>{time}</strong><small>{date}</small></article>)}</div>)}</div>
    <section className="list-card">{rows.map(([icon, title, detail]) => <ListRow key={title} icon={icon} title={title} detail={detail}/>)}</section>
    <section className="shoe-card"><div className="shoe-head"><i className="list-icon"><Glyph name="shoe"/></i><span className="list-text"><strong>Asics Nimbus 26</strong><small>540 de 700 km</small></span></div><Progress value={77.2} tone="gold"/><em>Considere trocar em uns 160 km.</em></section>
    <section className="list-card"><div className="list-head"><span className="list-text"><strong>Treinos de outubro</strong><small>14 treinos</small></span><button>Filtrar</button></div>{activities.map(([title, detail, pace]) => <ListRow key={title} as="button" icon="route" title={title} detail={detail} trail={<b>{pace}</b>} onClick={() => onNavigate('workoutSummary')}/>)}</section>
  </Page>;
}

const WEEK_BARS = [57.1, 77.5, 89.7, 73.4, 97.8, 85.6, 106, 93.8];
const FREQUENCY = [6, 0, 8, 10, 0, 7, 0];
export function StatisticsScreen({ onBack, onNavigate = () => {} }) {
  const [range, setRange] = useState('1M');
  const totals = { '1S': '24,6', '1M': '86,4', '3M': '248,2', '1A': '912,8' };
  return <Page title="Estatísticas" onBack={onBack} className="statistics-page">
    <div className="stats-range">{['1S', '1M', '3M', '1A'].map((option) => <button key={option} className={range === option ? 'selected' : ''} onClick={() => setRange(option)}>{option}</button>)}</div>
    <div><p className="stats-month">Outubro</p><div className="stats-total"><strong>{totals[range]}</strong><span>km</span><i>+12% vs setembro</i></div></div>
    <section className="stats-card weekly-bars"><div className="stats-card-heading"><strong>Km por semana</strong><small>média 21,6 km</small></div>
      <svg viewBox="0 0 321 110" aria-hidden="true"><defs><linearGradient id="stats-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs>{WEEK_BARS.map((height, index) => <rect key={index} className={index === 6 ? 'hl' : ''} x={9.1 + index * 40.1} y={110 - height} width="22" height={height} rx="6"/>)}</svg>
      <div className="bar-labels">{['ago 4', '', 'set 1', '', 'set 15', '', 'out 1', ''].map((label, index) => <small key={index} className={label === 'out 1' ? 'on' : ''}>{label}</small>)}</div></section>
    <div className="stats-mini-grid"><article><small>Treinos</small><strong>14</strong></article><article><small>Tempo</small><strong>9h02</strong></article><article><small>Pace</small><strong>5’58”<i>/km</i></strong></article></div>
    <section className="stats-card pace-chart"><div className="stats-card-heading"><strong>Evolução do pace</strong><small>−14”/km em 3 meses</small></div>
      <svg viewBox="0 0 321 80" preserveAspectRatio="none"><defs><linearGradient id="pace-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2eeda8" stopOpacity=".3"/><stop offset="1" stopColor="#2eeda8" stopOpacity="0"/></linearGradient><linearGradient id="pace-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs><path className="chart-area" d="M0 74C28 72 40 62 70 60S112 56 140 48 190 42 215 34 270 26 312 14V80H0Z"/><path className="chart-line" d="M0 74C28 72 40 62 70 60S112 56 140 48 190 42 215 34 270 26 312 14"/><circle cx="317" cy="14" r="5" fill="#fff" stroke="#0a0b0f" strokeWidth="2"/></svg></section>
    <section className="stats-card frequency-card"><div className="stats-card-heading"><strong>Frequência na semana</strong><small>4 de 7 dias</small></div>
      <div className="frequency-bars">{FREQUENCY.map((filled, day) => <i key={day}>{Array.from({ length: 10 }, (_, segment) => <b key={segment} className={segment < filled ? 'on' : ''}/>)}</i>)}</div>
      <div className="bar-labels">{['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((label, index) => <small key={index} className={index === 5 ? 'on' : ''}>{label}</small>)}</div></section>
    <button className="stats-link" onClick={() => onNavigate('records')}><i className="list-icon"><Glyph name="cup"/></i><span className="list-text"><strong>Recordes pessoais</strong><small>5K, 10K, 21K e 42K</small></span><Glyph name="chevron"/></button>
  </Page>;
}

export function MyRacesScreen({ onBack, onNavigate, activeRaces = [] }) {
  const [tab, setTab] = useState('Próximas');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [month, setMonth] = useState(today.getMonth());
  const year = today.getFullYear();
  const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(new Date(year, month, 1));
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const upcoming = activeRaces.map((race) => ({ race, date: parseRaceDate(race) })).filter((item) => item.date).sort((first, second) => first.date - second.date);
  const nextItem = upcoming.find((item) => daysUntil(item.date, today) >= 0);
  const raceDays = tab === 'Próximas' ? upcoming.filter(({ date }) => date.getFullYear() === year && date.getMonth() === month).map(({ date }) => date.getDate()) : [5, 11];
  const isSameDay = (first, second) => first && second && first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth() && first.getDate() === second.getDate();
  return <Page title="Minhas corridas" tabs tab="Corridas" onNavigate={onNavigate} className="my-races-page" action={<button className="round-action" onClick={() => onNavigate('races')} aria-label="Adicionar corrida"><Glyph name="plus"/></button>}>
    <div className="my-races-switch">{['Próximas', 'Concluídas'].map((value) => <button key={value} className={tab === value ? 'selected' : ''} onClick={() => setTab(value)}>{value}</button>)}</div>
    <section className="calendar-card"><div className="calendar-heading"><strong>{monthName} {year}</strong><span><button aria-label="Mês anterior" onClick={() => setMonth((current) => (current + 11) % 12)}><Glyph name="back"/></button><button aria-label="Próximo mês" onClick={() => setMonth((current) => (current + 1) % 12)}><Glyph name="chevron"/></button></span></div>
      <div className="calendar-grid">{['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => <small key={`${day}-${index}`}>{day}</small>)}{Array.from({ length: firstDay }, (_, index) => <i className="calendar-blank" key={`blank-${index}`}/>)}{Array.from({ length: daysInMonth }, (_, index) => {
        const day = index + 1; const date = new Date(year, month, day);
        const classes = [date < today ? 'past' : '', isSameDay(date, today) ? 'today' : '', raceDays.includes(day) ? 'has-race' : '', tab === 'Próximas' && isSameDay(date, nextItem?.date) ? 'next-race' : ''].filter(Boolean).join(' ');
        return <button key={day} className={classes} onClick={() => {}}>{day}</button>;
      })}</div></section>
    <div className="upcoming-races-title"><strong>{tab === 'Próximas' ? 'Próximas largadas' : 'Corridas concluídas'}</strong><small>{tab === 'Próximas' ? `${upcoming.length} provas` : '14 provas'}</small></div>
    {tab === 'Próximas'
      ? upcoming.map(({ race, date }) => <button className={`my-race-row ${nextItem && race.id === nextItem.race.id ? 'next' : ''}`} key={race.id} onClick={() => onNavigate('countdown')}><span><strong>{date.getDate()}</strong><small>{new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(date).replace('.', '')}</small></span><i><strong>{race.name}</strong><small>{race.distance || race.distances?.[0] || 'Prova'} · {daysLabel(daysUntil(date, today))}</small></i><Glyph name="chevron"/></button>)
      : [['5', 'OUT', 'Corrida da manhã', '8,02 km · 5K'], ['11', 'SET', 'São Silvestre treino', '15K']].map(([date, mon, name, detail]) => <button className="my-race-row" key={name} onClick={() => onNavigate('countdown')}><span><strong>{date}</strong><small>{mon}</small></span><i><strong>{name}</strong><small>{detail}</small></i><Glyph name="chevron"/></button>)}
    {tab === 'Próximas' && upcoming.length === 0 && <p className="empty-races-note">Ainda não há provas ativas. <button onClick={() => onNavigate('races')}>Buscar provas</button></p>}
  </Page>;
}

const GAUGE_PROGRESS = 0.626;
function CountdownGauge() {
  const cx = 176.5, cy = 182.5, radius = 160;
  const point = (fraction) => { const angle = Math.PI * fraction; return [cx - radius * Math.cos(angle), cy - radius * Math.sin(angle)]; };
  const [kx, ky] = point(GAUGE_PROGRESS);
  return <svg viewBox="0 0 353 204.5" aria-hidden="true"><defs><linearGradient id="gauge-fill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient><linearGradient id="gauge-ticks" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a3f4a"/><stop offset="1" stopColor="#262a33" stopOpacity=".4"/></linearGradient></defs>
    <path d={`M${cx - radius} ${cy} A${radius} ${radius} 0 0 1 ${kx.toFixed(1)} ${ky.toFixed(1)}`} fill="none" stroke="url(#gauge-fill)" strokeWidth="16" strokeLinecap="round"/>
    <path d={`M${kx.toFixed(1)} ${ky.toFixed(1)} A${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`} fill="none" stroke="url(#gauge-ticks)" strokeWidth="14" strokeDasharray="1.6 5.4"/>
    <circle cx={kx} cy={ky} r="12" fill="#fff" stroke="#0a0b0f" strokeWidth="3"/></svg>;
}

export function CountdownScreen({ onBack, onRaceDay }) {
  const en = useLocale() === 'en';
  const [items, setItems] = useState([['Retirar kit e chip (16/10)', true], ['Separar roupa e tênis', true], ['Treino longo de 16 km', true], ['Dormir cedo na véspera', false], ['Conferir o trajeto até a largada', false]]);
  const week = 6;
  const planHeights = [44, 54, 62, 69, 74, 64, 80, 35];
  const toggle = (index) => setItems((current) => current.map(([label, done], i) => (i === index ? [label, !done] : [label, done])));
  return <Page title="Meia Maratona de SP" onBack={onBack} className="countdown-page" action={<button className="round-action" aria-label="Notificações"><Glyph name="bell"/></button>} footer={<button className="feature-primary" onClick={onRaceDay}><Glyph name="flame"/>{en ? 'See race day' : 'Ver dia da prova'}</button>}>
    <div className="countdown-gauge"><CountdownGauge/><strong>12</strong><small>dias para a largada</small></div>
    <div className="countdown-units"><span>04 <small>h</small></span><span>33 <small>min</small></span><span>12 <small>s</small></span></div>
    <section className="countdown-prep"><div><strong>{en ? 'Training block' : 'Preparação'}</strong><b>{en ? `Week ${week} of 8` : `Semana ${week} de 8`}</b></div><div className="prep-weeks">{Array.from({ length: 8 }, (_, i) => <i key={i} className={i < week - 1 ? 'done' : i === week - 1 ? 'half' : ''}/>)}</div></section>
    <section className="countdown-plan"><div><strong>Plano até a prova</strong><small>km por semana</small></div><div className="plan-chart">{planHeights.map((height, i) => <span className="plan-col" key={i}><i className={i === week - 1 ? 'current' : i >= week ? 'future' : ''} style={{ height }}/></span>)}</div><div className="plan-labels">{planHeights.map((_, i) => <small key={i} className={i === week - 1 ? 'on' : ''}>{en ? 'W' : 'S'}{i + 1}</small>)}</div></section>
    <section className="countdown-checklist"><div className="cl-head"><span><strong>Checklist pré-prova</strong><small>{en ? `${items.filter(([, done]) => done).length} of ${items.length} done` : `${items.filter(([, done]) => done).length} de ${items.length} prontos`}</small></span><b>Ver</b></div>{items.map(([label, done], index) => <button key={label} className={`cl-item ${done ? '' : 'pending'}`} onClick={() => toggle(index)}><i className={done ? 'checked' : ''}>{done && <Glyph name="check" size={14}/>}</i>{translateText(label, en ? 'en' : 'pt')}</button>)}</section>
  </Page>;
}

export function RaceDayScreen({ onBack, onNavigate }) {
  const [checked, setChecked] = useState([true, true, true, true, false]);
  const tasks = ['Número de peito preso', 'Chip no tênis', 'Gel para o km 12', 'Hidratação até 05:45', 'Aquecimento 10 min'];
  return <Page title="" onBack={onBack} className="race-day-page" footer={<><button className="feature-primary" onClick={() => onNavigate('liveWorkout')}><Glyph name="play"/>Iniciar registro da prova</button><button className="feature-secondary" onClick={() => onNavigate('races')}><Glyph name="gps"/>Como chegar</button></>}>
    <h1 className="race-day-title">É hoje, Ana!</h1>
    <p className="race-day-subtitle">Meia Maratona de SP · 21K</p>
    <section className="race-start-card"><small>Largada em</small><strong>1h 12min</strong><span>06:30 · Portão 3 · Pelotão B</span></section>
    <section className="race-weather"><span className="square-glyph gold"><Glyph name="sun"/></span><span><strong>18°C · Nublado</strong><small>Umidade 72% · vento 8 km/h</small></span></section>
    <section className="race-day-checklist"><div><strong>Checklist final</strong><b>{checked.filter(Boolean).length} de {tasks.length}</b></div>{tasks.map((task, index) => <button key={task} className={checked[index] ? 'done' : ''} onClick={() => setChecked((state) => state.map((value, i) => (i === index ? !value : value)))}><i className={checked[index] ? 'checked' : ''}>{checked[index] && <Glyph name="check" size={14}/>}</i>{task}</button>)}</section>
  </Page>;
}

export function PrepareWorkoutScreen({ onBack, onStart, isPro = false, onProFeature = () => {} }) {
  const [type,setType]=useState('Distância');const [distance,setDistance]=useState(8);const [voice,setVoice]=useState(true);const [gps,setGps]=useState('Forte');
  const types=[['Livre','Sem meta, só correr','route'],['Distância','Meta em km','energy'],['Tempo','Meta em minutos','clock'],['Intervalado','Tiros e descanso','timer']];
  return <Page title="Novo treino" onBack={onBack} className="prepare-workout-page" footer={<button className="launch-workout" onClick={()=>onStart({type,distance})}><Glyph name="play"/><strong>Largar</strong></button>}>
    <div className="workout-type-grid">{types.map(([name,detail,icon])=><button key={name} className={type===name?'selected':''} onClick={()=>name==='Intervalado'&&!isPro?onProFeature('intervalTraining'):setType(name)}><i><Glyph name={icon}/></i><strong>{name}{name==='Intervalado'&&!isPro?' · Pro':''}</strong><small>{detail}</small></button>)}</div>
    <section className="workout-settings"><div className="workout-distance-setting"><span><small>Distância alvo</small><strong>{distance.toFixed(1).replace('.',',')}<i>km</i></strong></span><div><button aria-label="Diminuir distância" onClick={()=>setDistance((n)=>Math.max(1,n-1))}><Glyph name="minus"/></button><button aria-label="Aumentar distância" onClick={()=>setDistance((n)=>n+1)}><Glyph name="plus"/></button></div></div><div className="workout-pace-setting"><span><strong>Pace alvo</strong><small>Aviso se ficar 15” acima</small></span><b>5’30” /km</b></div></section>
    <section className="workout-options"><div><i><Glyph name="gps"/></i><span><strong>Sinal de GPS</strong><small>Pronto para gravar</small></span><b className="gps-state" onClick={()=>setGps(gps==='Forte'?'Buscando':'Forte')}>● {gps}</b></div><div><i><Glyph name="speaker"/></i><span><strong>Aviso de pace por voz</strong><small>A cada 1 km</small></span><button className={`toggle ${voice?'on':''}`} onClick={()=>setVoice((value)=>!value)} aria-label="Alternar aviso por voz"><i/></button></div><div><i><Glyph name="music"/></i><span><strong>Música</strong><small>Conectar app de música</small></span><button className="connect-music">Conectar</button></div></section>
  </Page>;
}

export function LiveWorkoutScreen({ onFinish }) {
  const [seconds,setSeconds]=useState(0);const [paused,setPaused]=useState(false);const [locked,setLocked]=useState(false);const [position,setPosition]=useState(null);
  useEffect(()=>{if(paused)return undefined;const timer=window.setInterval(()=>setSeconds((value)=>value+1),1000);return()=>window.clearInterval(timer)},[paused]);
  const clock=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  const getLocation=()=>navigator.geolocation?.getCurrentPosition(({coords})=>setPosition(`${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`),()=>setPosition('GPS indisponível'),{enableHighAccuracy:true,timeout:8000});
  return <Localized><main className="feature-screen"><section className="feature-phone live-workout-page"><div className="live-content">
    <div className="live-topline"><span><i/>Gravando · meta 8 km</span><button onClick={()=>setLocked((value)=>!value)} aria-label="Bloquear tela"><Glyph name="lock"/></button></div>
    <p className="medical-disclaimer">Demonstração: o Kivo não substitui orientação médica. Consulte um profissional antes de iniciar atividade física.</p>
    <div className="live-time"><small>Tempo</small><strong>{clock}</strong></div>
    <div className="live-progress"><Progress value={68}/><div><span>5,48 km</span><small>68%</small><span>8,00 km</span></div></div>
    <div className="live-stats-grid"><article><small>Distância</small><strong>5,48<i>km</i></strong></article><article><small>Pace atual</small><strong>5’42”<i>/km</i></strong></article><article><small>Pace médio</small><strong>5’53”<i>/km</i></strong></article><article><small>Batimentos</small><strong>156<i>bpm</i></strong></article></div>
    <button className="live-map" onClick={getLocation} aria-label="Atualizar localização"><div/><svg viewBox="0 0 353 170" preserveAspectRatio="none"><path className="route-glow" d="M42 136 52 84 70 51 146 43 162 76 232 83"/><path className="route" d="M42 136 52 84 70 51 146 43 162 76 232 83"/><circle cx="232" cy="83" r="17" fill="rgba(61,240,168,.25)"/><circle cx="232" cy="83" r="8" fill="#3df0a8" stroke="#fff" strokeWidth="2"/><circle cx="42" cy="136" r="7" fill="#0a0b0f" stroke="#3df0a8" strokeWidth="3"/></svg><span>{position || 'Toque para localizar'}</span></button>
  </div><div className="feature-fade"/><div className="live-controls"><button className={locked?'locked':''} onClick={()=>setLocked((value)=>!value)} aria-label="Bloquear tela"><Glyph name="lock"/></button><button className="pause-control" onClick={()=>setPaused((value)=>!value)} aria-label={paused?'Retomar':'Pausar'}><Glyph name={paused?'play':'pause'} size={30}/></button><button className="finish-control" onClick={onFinish} aria-label="Finalizar treino"><Glyph name="stop"/></button></div><div className="feature-home-indicator"/></section></main></Localized>;
}

const SPLITS = [['km 1', '6’05”', 55], ['km 2', '5’58”', 63], ['km 3', '5’54”', 71], ['km 4', '5’49”', 79], ['km 5', '5’41”', 87], ['km 6', '5’32”', 95]];
export function WorkoutSummaryScreen({ onBack, onAchievement, onShare }) {
  return <Page title="" onBack={onBack} className="workout-summary-page" action={<button className="round-action" aria-label="Compartilhar" onClick={onShare}><Glyph name="share"/></button>} footer={<><button className="feature-secondary">Salvar</button><button className="feature-primary" onClick={onShare}><Glyph name="share"/>Compartilhar</button></>}>
    <div className="summary-map"><svg viewBox="0 0 393 360" preserveAspectRatio="none"><path className="park" d="M216 39 276 39 306 100 250 130Z"/><path className="route-glow" d="M70 288 86 115 184 106 190 164 272 180 304 107 328 198 244 222 170 256 98 281"/><path className="route" d="M70 288 86 115 184 106 190 164 272 180 304 107 328 198 244 222 170 256 98 281"/><circle cx="70" cy="288" r="7" fill="#0a0b0f" stroke="#3df0a8" strokeWidth="3"/><circle cx="98" cy="281" r="7" fill="#3df0a8"/></svg></div>
    <button className="summary-badge" onClick={onAchievement}><Glyph name="cup" size={14}/>Novo recorde nos 5K</button><h1 className="summary-title">Corrida da manhã</h1><p className="summary-date">Hoje, 06:42 · Parque Ibirapuera</p>
    <section className="summary-stats"><div><small>Distância</small><strong>8,02 <i>km</i></strong></div><div><small>Tempo</small><strong>47:12</strong></div><div><small>Pace médio</small><strong>5’53” <i>/km</i></strong></div><div><small>Calorias</small><strong>512 <i>kcal</i></strong></div></section>
    <section className="summary-chart"><div className="summary-chart-head"><strong>Ritmo</strong><small>mais rápido no km 6</small></div><svg viewBox="0 0 321 80" preserveAspectRatio="none"><defs><linearGradient id="sum-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2eeda8" stopOpacity=".35"/><stop offset="1" stopColor="#2eeda8" stopOpacity="0"/></linearGradient><linearGradient id="sum-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs><path className="area" d="M0 76C16 76 20 62 44 62S74 70 94 60 130 56 150 48 176 38 196 26 232 4 252 16 288 34 321 24V80H0Z"/><path className="line" d="M0 76C16 76 20 62 44 62S74 70 94 60 130 56 150 48 176 38 196 26 232 4 252 16 288 34 321 24"/></svg></section>
    <section className="summary-splits"><div className="summary-splits-head"><strong>Parciais por km</strong><span>pace</span></div>{SPLITS.map(([km,pace,value])=><div className="split-row" key={km}><small>{km}</small><Progress value={value}/><b>{pace}</b></div>)}</section>
  </Page>;
}

export function MedalUnlockedScreen({ onClose, onShare }) {
  return <Localized><main className="feature-screen"><section className="feature-phone medal-unlocked-page"><div className="medal-glow"/>
    <div className="medal-content"><HexBadge icon="cup" tone="gold" size={210}/><span className="unlocked-label">Conquista desbloqueada</span><h1>Novo recorde nos 5K</h1><p>26:41, 32 segundos mais rápida que o seu recorde anterior.</p><strong className="xp-pill">+150 XP</strong></div>
    <div className="medal-actions"><button className="feature-primary" onClick={onShare}><Glyph name="share"/>Compartilhar conquista</button><button onClick={onClose}>Agora não</button></div><div className="feature-home-indicator"/></section></main></Localized>;
}

function KMark() {
  return <svg viewBox="0 0 132 119" aria-hidden="true"><path d="M0 39.5 27.8 21.2v70.2c0 6.2-2.9 11.9-8 15.5L0 118V39.5Z" fill="#19E9B7"/><path d="M38 47 75.2 8.4C81.2 2.2 89.2 0 97.5 0h32.7c2.3 0 3.2 2.8 1.4 4.3L95.5 35.8c-6.8 5.9-14.2 8.5-23 8.5H38V47Z" fill="#42EFA0"/><path d="M38 52.8h29.5c9.2 0 16.7 3.5 22.8 10.3l40 44.3c1.7 1.8.4 4.1-2 4.1h-25.5c-9.7 0-17.2-3.5-23.8-10.7L38 52.8Z" fill="#48F19D"/></svg>;
}

export function WidgetsPreviewScreen({ onBack }) {
  return <Localized><main className="feature-screen"><section className="feature-phone widgets-page">
    <button className="widgets-back" aria-label="Voltar" onClick={onBack}><Glyph name="back"/></button>
    <div className="widget-notification"><i className="widget-app-icon"><KMark/></i><span><small>Kivo · agora</small><strong>Faltam 7 dias para a Meia de SP</strong><small>Seu treino longo de hoje é 16 km.</small></span></div>
    <article className="count-widget"><KMark/><strong>12</strong><small>dias · Meia de SP</small></article>
    <div className="widget-grid"><i/><i/><i/><i/></div>
    <article className="wide-widget"><span><small>Meia Maratona de SP</small><strong>12<i>dias</i></strong><b>04h 33min</b></span><span className="widget-ring"><svg viewBox="0 0 110 110" aria-hidden="true"><defs><linearGradient id="widget-ring-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14f0c6"/><stop offset="1" stopColor="#5cf79c"/></linearGradient></defs><circle cx="55" cy="55" r="48" fill="none" stroke="#1c1f26" strokeWidth="10"/><circle cx="55" cy="55" r="48" fill="none" stroke="url(#widget-ring-fill)" strokeWidth="10" strokeLinecap="round" pathLength="100" strokeDasharray="92 100" transform="rotate(-90 55 55)"/></svg><b>18,4</b><small>de 20 km</small></span></article>
    <p className="widget-caption">Widgets e notificação na tela inicial do Android</p>
    <div className="widget-dock"><i/><i/><i/><i className="widget-app-icon"><KMark/></i></div>
  </section></main></Localized>;
}

export function ProfileHubScreen({ onBack, onNavigate }) {
  return <Page title="Perfil" onBack={onBack} tabs tab="Perfil" onNavigate={onNavigate} className="profile-hub-page"><div className="profile-hero"><span>AS</span><div><strong>Ana Silva</strong><small>Corredora intermediária · São Paulo, SP</small></div></div><section className="profile-summary"><article><strong>14</strong><small>treinos</small></article><article><strong>86,4</strong><small>km no mês</small></article><article><strong>5</strong><small>medalhas</small></article></section>{[['Minhas corridas','myRaces','calendar'],['Estatísticas','statistics','route'],['Recordes','records','energy'],['Conquistas','achievements','cup'],['Widgets Android','widgets','home']].map(([title,destination,icon])=><button className="profile-menu-row" key={title} onClick={()=>onNavigate(destination)}><i><Glyph name={icon}/></i><span>{title}</span><Glyph name="chevron"/></button>)}</Page>;
}
