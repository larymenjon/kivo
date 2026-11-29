import { useEffect, useState } from 'react';
import { Localized, translateNode, translateText, useLocale } from '../i18n';
import './FeatureScreens.css';

function Glyph({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    back: <path d="m15 18-6-6 6-6"/>, plus: <path d="M12 5v14M5 12h14"/>, cup: <><path d="M8 21h8m-4-4v4m-5-18h10v8a5 5 0 0 1-10 0V3Z"/><path d="M7 5H4v3a4 4 0 0 0 4 4m9-7h3v3a4 4 0 0 1-4 4"/></>, flame: <path d="M12 22a7 7 0 0 0 7-7c0-3-2-5-4-7 0 3-1 4-2 4 0-5-2-8-5-10 1 5-3 8-3 13a7 7 0 0 0 7 7Z"/>, route: <><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/></>, energy: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>, sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>, lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>, clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>, mountain: <path d="m3 20 7-14 4 8 2-4 5 10H3Z"/>, shoe: <path d="M3 15c4 0 6-2 8-7l3 3c2 2 4 3 7 3v5H3v-4Z"/>, share: <><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></>, check: <path d="m5 12 4 4L19 6"/>, play: <path d="m8 5 12 7-12 7V5Z"/>, pause: <><path d="M8 5v14M16 5v14"/></>, stop: <rect x="6" y="6" width="12" height="12" rx="2"/>, home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>, search: <><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></>, target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>, user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>, calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>, bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>, chevron: <path d="m9 18 6-6-6-6"/>, pin: <><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>, plusSmall: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>, music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>, gps: <><path d="m3 11 18-8-8 18-2-8-8-2Z"/></>, speaker: <><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M17 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/></>, filter: <><path d="M4 7h9m4 0h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></>, bellRing: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>, link: <><path d="M10 13a5 5 0 0 0 7.5 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></>, weather: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2"/></>, heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  };
  return <svg {...common}>{paths[name] ?? paths.target}</svg>;
}

function BackButton({ onClick }) { return <button className="feature-back" aria-label="Voltar" onClick={onClick}><Glyph name="back"/></button>; }
function FeatureHeader({ title, onBack, action }) { return <header className="feature-header">{onBack && <BackButton onClick={onBack}/>}<h1>{title}</h1>{action}</header>; }
function Progress({ value, tone = 'mint' }) { return <div className={`feature-progress ${tone}`}><span style={{ width: `${Math.max(0, Math.min(100, value))}%` }}/></div>; }
function HexBadge({ icon = 'cup', tone = 'mint', locked = false }) { return <span className={`hex-badge ${tone} ${locked ? 'locked' : ''}`}><span><Glyph name={locked ? 'lock' : icon} size={27}/></span></span>; }
function FeatureTabs({ active = 'Metas', onNavigate = () => {} }) {
  const language = useLocale();
  const tabs = [['Início', 'home', 'home'], ['Corridas', 'search', 'races'], ['Treinar', 'play', 'prepareWorkout'], ['Metas', 'target', 'goals'], ['Perfil', 'user', 'profile']];
  return <nav className="feature-tabs">{tabs.map(([label, icon, destination]) => <button key={label} className={`${active === label ? 'active' : ''} ${label === 'Treinar' ? 'train' : ''}`} onClick={() => onNavigate(destination)}><Glyph name={icon}/>{label !== 'Treinar' && <small>{translateText(label, language)}</small>}</button>)}</nav>;
}
function Page({ children, title, onBack, action, tabs = false, tab = 'Metas', onNavigate, className = '' }) {
  const language = useLocale();
  return <main className="feature-screen"><section className={`feature-phone ${className}`}><div className="feature-scroll"><FeatureHeader title={translateText(title, language)} onBack={onBack} action={action}/>{translateNode(children, language)}</div>{tabs && <FeatureTabs active={tab} onNavigate={onNavigate}/>}<div className="feature-home-indicator"/></section></main>;
}

export function GoalsScreen({ onBack, onNavigate }) {
  const [completedDays, setCompletedDays] = useState([0, 2, 3]);
  const days = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const toggleDay = (index) => setCompletedDays((current) => current.includes(index) ? current.filter((day) => day !== index) : [...current, index]);
  return <Page title="Metas" onBack={onBack} tabs tab="Metas" onNavigate={onNavigate} className="goals-page" action={<button className="round-action" aria-label="Adicionar meta"><Glyph name="plus"/></button>}>
    <section className="weekly-goal-hero"><div className="large-goal-ring"><div><strong>18,4</strong><small>de 20 km</small></div></div><p>Meta da semana · 5 a 11 out</p><div className="goal-days">{days.map((day, index) => <button key={`${day}-${index}`} onClick={() => toggleDay(index)}><i className={completedDays.includes(index) ? 'done' : index === 4 ? 'today' : ''}>{completedDays.includes(index) ? <Glyph name="check" size={17}/> : index === 4 ? '' : null}</i><small>{day}</small></button>)}</div></section>
    <section className="goal-month-card"><div><strong>Outubro</strong><b>64 de 100 km</b></div><Progress value={64}/></section>
    <button className="goal-row" onClick={() => onNavigate('countdown')}><span className="square-glyph mint"><Glyph name="flame"/></span><span><strong>Pronta para a Meia de SP</strong><small>Maior treino: 16 de 21 km · até 17/10</small><Progress value={76}/></span><Glyph name="chevron"/></button>
    <button className="goal-row streak" onClick={() => onNavigate('achievements')}><span className="square-glyph gold"><Glyph name="flame"/></span><span><strong>7 semanas seguidas</strong><small>Conta semana com 2 treinos ou mais.</small></span><Glyph name="chevron"/></button>
    <button className="goal-link-row" onClick={() => onNavigate('achievements')}><HexBadge icon="cup"/><span><strong>Conquistas</strong><small>5 medalhas desbloqueadas</small></span><Glyph name="chevron"/></button>
    <button className="goal-link-row" onClick={() => onNavigate('challenges')}><span className="square-glyph gold"><Glyph name="cup"/></span><span><strong>Desafios e ligas</strong><small>Liga São Paulo · Ouro</small></span><Glyph name="chevron"/></button>
  </Page>;
}

export function ChallengesScreen({ onBack, onNavigate }) {
  const [joined, setJoined] = useState(true);
  const runners = [['MR','Marina R.','52,1 km','orange'],['PL','Pedro L.','48,7 km','blue'],['JC','Júlia C.','44,0 km','pink'],['AS','Você','41,3 km','mint'],['RM','Rafa M.','38,9 km','gray']];
  return <Page title="Desafios e ligas" onBack={onBack} className="challenges-page">
    <section className="monthly-challenge"><span>Desafio do mês</span><h2>100 km em outubro</h2><div className="challenge-number"><strong>64</strong><small>/ 100 km</small></div><Progress value={64}/><p>Faltam 26 dias · 3.218 pessoas participando</p></section>
    <button className="league-heading" onClick={() => setJoined((value) => !value)}><span className="square-glyph gold"><Glyph name="cup"/></span><span><strong>Liga São Paulo · Ouro</strong><small>{joined ? 'Top 3 sobem de divisão · termina em 2d 14h' : 'Toque para participar da liga'}</small></span></button>
    <section className="league-board">{runners.map(([initials, name, kilometers, color], index) => <div key={initials} className={`league-runner ${name === 'Você' ? 'you' : ''}`}><b>{index + 1}</b><i className={`runner-avatar ${color}`}>{initials}</i><span>{name}</span><strong>{kilometers}</strong></div>)}</section>
    <div className="league-prize"><Glyph name="cup"/><span>O 1º lugar da liga ganha a medalha física do mês.</span></div>
    <button className="feature-primary" onClick={() => onNavigate('achievements')}>Ver minhas conquistas</button>
  </Page>;
}

export function AchievementsScreen({ onBack, onNavigate }) {
  const medals = [
    ['route','mint','Primeira 5K',false],['energy','mint','100 km no mês',false],['cup','gold','Recorde 5K',false],
    ['sun','mint','Madrugadora',false],['flame','gold','7 semanas',false],['lock','gray','Primeira meia',true],
    ['lock','gray','Maratonista',true],['lock','gray','Trilheira',true],['lock','gray','Liga Ouro',true],
  ];
  return <Page title="Conquistas" onBack={onBack} className="achievements-page">
    <section className="level-card"><b>12</b><span><strong>Nível 12 · Ritmo constante</strong><small>660 XP para o nível 13</small><Progress value={78}/></span></section>
    <h2 className="section-title">Suas medalhas</h2>
    <div className="medal-grid">{medals.map(([icon,tone,title,locked]) => <button key={title} className={`medal-tile ${locked ? 'is-locked' : ''}`} onClick={() => locked ? null : onNavigate('medal')}><HexBadge icon={icon} tone={tone} locked={locked}/><span>{title}</span></button>)}</div>
    <button className="physical-medal-card" onClick={() => onNavigate('challenges')}><HexBadge icon="cup" tone="gold"/><span><strong>Medalha física de outubro</strong><small>Complete 100 km e receba em casa</small></span><b>R$ 49</b></button>
    <button className="record-link" onClick={() => onNavigate('records')}>Ver recordes pessoais <Glyph name="chevron"/></button>
  </Page>;
}

export function RecordsScreen({ onBack, onNavigate }) {
  const bests = [['5K','26:41','hoje',true],['10K','56:12','12 set'],['21K','2:08:33','mai 2025'],['42K','—','próxima meta']];
  const rows = [['route','Maior distância','18,2 km · 28 set'],['energy','Km mais rápido','4’48” · intervalado de 2 out'],['mountain','Maior ganho de elevação','214 m · trilha no Jaraguá']];
  return <Page title="Recordes" onBack={onBack} className="records-page">
    <div className="personal-best-grid">{bests.map(([distance,time,date,isNew]) => <article key={distance} className={isNew ? 'new-record' : ''}><span>{distance}{isNew && <i>Novo</i>}</span><strong>{time}</strong><small>{date}</small></article>)}</div>
    <section className="record-stats-card">{rows.map(([icon,title,detail]) => <div key={title}><i><Glyph name={icon}/></i><span><strong>{title}</strong><small>{detail}</small></span></div>)}</section>
    <section className="shoe-card"><span className="square-glyph mint"><Glyph name="shoe"/></span><span><strong>Asics Nimbus 26</strong><small>540 de 700 km</small><Progress value={77} tone="gold"/><em>Considere trocar em uns 160 km</em></span></section>
    <div className="records-activities-title"><span><strong>Treinos de outubro</strong><small>14 treinos</small></span><button>Filtrar</button></div>
    <button className="record-activity" onClick={() => onNavigate('workoutSummary')}><i><Glyph name="route"/></i><span><strong>Corrida da manhã</strong><small>5 out · 8,02 km</small></span><b>5’53”</b></button>
    <button className="record-link" onClick={() => onNavigate('statistics')}>Ver estatísticas completas <Glyph name="chevron"/></button>
  </Page>;
}

export function StatisticsScreen({ onBack }) {
  const [range, setRange] = useState('1M');
  const bars = [48, 66, 78, 62, 88, 74, 100, 82];
  return <Page title="Estatísticas" onBack={onBack} className="statistics-page">
    <div className="stats-range">{['1S','1M','3M','1A'].map((option) => <button key={option} className={range === option ? 'selected' : ''} onClick={() => setRange(option)}>{option}</button>)}</div>
    <p className="stats-month">Outubro</p><div className="stats-total"><strong>{range === '1S' ? '24,6' : range === '3M' ? '248,2' : range === '1A' ? '912,8' : '86,4'}</strong><span>km</span><i>+12% vs setembro</i></div>
    <section className="stats-card weekly-bars"><div className="stats-card-heading"><strong>Km por semana</strong><small>média 21,6 km</small></div><div className="bar-chart">{bars.map((height,index) => <span key={index} className={index === 6 ? 'highlight' : ''} style={{height:`${height}%`}}/>)}</div><div className="bar-labels"><small>ago 4</small><small>set 1</small><small>set 15</small><small>out 1</small></div></section>
    <div className="stats-mini-grid"><article><small>Treinos</small><strong>14</strong></article><article><small>Tempo</small><strong>9h02</strong></article><article><small>Pace</small><strong>5’58”<i>/km</i></strong></article></div>
    <section className="stats-card pace-chart"><div className="stats-card-heading"><strong>Evolução do pace</strong><small>−14”/km em 3 meses</small></div><svg viewBox="0 0 320 98" preserveAspectRatio="none"><defs><linearGradient id="pace-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1deab1" stopOpacity=".28"/><stop offset="1" stopColor="#1deab1" stopOpacity="0"/></linearGradient></defs><path className="chart-area" d="M0 83C25 82 29 68 55 72s41-2 58-7 24-19 51-15 39 10 59-4 29-17 47-14 25-11 50-9v75H0Z"/><path className="chart-line" d="M0 83C25 82 29 68 55 72s41-2 58-7 24-19 51-15 39 10 59-4 29-17 47-14 25-11 50-9"/><circle cx="320" cy="23" r="5"/></svg></section>
    <section className="stats-card frequency-card"><div className="stats-card-heading"><strong>Frequência na semana</strong><small>4 de 7 dias</small></div><div className="frequency-bars">{[1,2,3,4,5,6,7].map((day,index)=><i key={day} className={index%2===1?'trained':''}><b/></i>)}</div></section>
  </Page>;
}

export function MyRacesScreen({ onBack, onNavigate, activeRaces = [] }) {
  const [tab, setTab] = useState('Próximas');
  const [month, setMonth] = useState(new Date().getMonth());
  const year = new Date().getFullYear();
  const monthName = new Intl.DateTimeFormat('pt-BR',{month:'long'}).format(new Date(year,month,1));
  const daysInMonth = new Date(year,month+1,0).getDate();
  const firstDay = new Date(year,month,1).getDay();
  const raceDays = tab === 'Próximas' ? activeRaces.map((race) => new Date(race.date)).filter((date) => date.getFullYear() === year && date.getMonth() === month).map((date) => date.getDate()) : [5,11];
  return <Page title="Minhas corridas" onBack={onBack} tabs tab="Corridas" onNavigate={onNavigate} className="my-races-page" action={<button className="round-action" onClick={() => onNavigate('races')} aria-label="Adicionar corrida"><Glyph name="plus"/></button>}>
    <div className="my-races-switch">{['Próximas','Concluídas'].map((value)=><button key={value} className={tab===value?'selected':''} onClick={()=>setTab(value)}>{value}</button>)}</div>
    <section className="calendar-card"><div className="calendar-heading"><strong>{monthName} {year}</strong><span><button aria-label="Mês anterior" onClick={()=>setMonth((m)=>(m+11)%12)}><Glyph name="back"/></button><button aria-label="Próximo mês" onClick={()=>setMonth((m)=>(m+1)%12)}><Glyph name="chevron"/></button></span></div><div className="calendar-grid">{['D','S','T','Q','Q','S','S'].map((day,index)=><small key={`${day}-${index}`}>{day}</small>)}{Array.from({length:firstDay},(_,i)=><i key={`blank-${i}`}/>)}{Array.from({length:daysInMonth},(_,i)=>{const day=i+1;return <button key={day} className={`${raceDays.includes(day)?'has-race':''}`} onClick={()=>{}}>{day}{raceDays.includes(day)&&<i/>}</button>})}</div></section>
    <div className="upcoming-races-title"><strong>{tab==='Próximas'?'Próximas largadas':'Corridas concluídas'}</strong><small>{tab==='Próximas'?`${activeRaces.length} provas`:'14 provas'}</small></div>
    {tab==='Próximas' ? activeRaces.map((race) => { const date = new Date(race.date); return <button className="my-race-row" key={race.id} onClick={()=>onNavigate('countdown')}><span><strong>{Number.isNaN(date.getTime())?'—':date.getDate()}</strong><small>{Number.isNaN(date.getTime())?'':date.toLocaleString(undefined,{month:'short'})}</small></span><i><strong>{race.name}</strong><small>{race.distance || race.distances?.[0] || 'Prova'}</small></i><Glyph name="chevron"/></button>; }) : [['5','OUT','Corrida da manhã','8,02 km · 5K'],['11','SET','São Silvestre treino','15K']].map(([date,mon,name,detail])=><button className="my-race-row" key={name} onClick={()=>onNavigate('countdown')}><span><strong>{date}</strong><small>{mon}</small></span><i><strong>{name}</strong><small>{detail}</small></i><Glyph name="chevron"/></button>)}
    {tab==='Próximas' && activeRaces.length===0 && <p className="empty-races-note">Ainda não há provas ativas. <button onClick={()=>onNavigate('races')}>Buscar provas</button></p>}
  </Page>;
}

export function CountdownScreen({ onBack, onRaceDay }) {
  return <Page title="Meia Maratona de SP" onBack={onBack} className="countdown-page" action={<button className="round-action" aria-label="Notificações"><Glyph name="bell"/></button>}>
    <div className="countdown-gauge"><div className="countdown-track"/><span className="gauge-knob"/><strong>12</strong><small>dias para a largada</small></div>
    <div className="countdown-units"><span>04 <small>h</small></span><span>33 <small>min</small></span><span>12 <small>s</small></span></div>
    <section className="countdown-prep"><div><strong>Preparação</strong><b>Semana 6 de 8</b></div><div className="prep-weeks">{Array.from({length:8},(_,i)=><i key={i} className={i<6?'done':''}/>)}</div></section>
    <section className="countdown-plan"><div><strong>Plano até a prova</strong><small>km por semana</small></div><div className="plan-chart">{[48,62,72,81,91,74,100,42].map((v,i)=><i key={i} className={i===5?'current':''} style={{height:`${v}%`}}><small>S{i+1}</small></i>)}</div></section>
    <section className="countdown-checklist"><div><strong>Checklist pré-prova</strong><b>3 de 5 prontos</b></div><p><i>✓</i> Separar roupa e tênis</p><p><i>✓</i> Conferir o kit</p></section>
    <button className="feature-primary countdown-cta" onClick={onRaceDay}><Glyph name="flame"/>Ver dia da prova</button>
  </Page>;
}

export function RaceDayScreen({ onBack, onNavigate }) {
  const [checked, setChecked] = useState([true,true,true,true,false]);
  const tasks=['Número de peito preso','Chip no tênis','Gel para o km 12','Hidratação até 05:45','Documento com foto'];
  return <Page title="É hoje, Ana!" onBack={onBack} className="race-day-page">
    <p className="race-day-subtitle">Meia Maratona de SP · 21K</p><section className="race-start-card"><small>Largada em</small><strong>1h 12min</strong><span>06:30 · Portão 3 · Pelotão B</span></section>
    <section className="race-weather"><span className="square-glyph gold"><Glyph name="weather"/></span><span><strong>18°C · Nublado</strong><small>Umidade 72% · vento 8 km/h</small></span></section>
    <section className="race-day-checklist"><div><strong>Checklist final</strong><b>{checked.filter(Boolean).length} de 5</b></div>{tasks.map((task,index)=><button key={task} onClick={()=>setChecked((state)=>state.map((value,i)=>i===index?!value:value))}><i className={checked[index]?'checked':''}>{checked[index]&&<Glyph name="check" size={16}/>}</i>{task}</button>)}</section>
    <button className="feature-primary race-day-start" onClick={()=>onNavigate('liveWorkout')}><Glyph name="play"/>Iniciar registro da prova</button><button className="feature-secondary" onClick={()=>onNavigate('races')}>Como chegar</button>
  </Page>;
}

export function PrepareWorkoutScreen({ onBack, onStart, isPro = false, onProFeature = () => {} }) {
  const [type,setType]=useState('Distância');const [distance,setDistance]=useState(8);const [voice,setVoice]=useState(true);const [gps,setGps]=useState('Forte');
  const types=[['Livre','Sem meta, só correr','route'],['Distância','Meta em km','energy'],['Tempo','Meta em minutos','clock'],['Intervalado','Tiros e descanso','flame']];
  return <Page title="Novo treino" onBack={onBack} className="prepare-workout-page">
    <div className="workout-type-grid">{types.map(([name,detail,icon])=><button key={name} className={type===name?'selected':''} onClick={()=>name==='Intervalado'&&!isPro?onProFeature('intervalTraining'):setType(name)}><i><Glyph name={icon}/></i><strong>{name}{name==='Intervalado'&&!isPro?' · Pro':''}</strong><small>{detail}</small></button>)}</div>
    <section className="workout-settings"><div className="workout-distance-setting"><span><small>Distância alvo</small><strong>{distance.toFixed(1).replace('.',',')} <i>km</i></strong></span><div><button aria-label="Diminuir distância" onClick={()=>setDistance((n)=>Math.max(1,n-1))}><Glyph name="minus"/></button><button aria-label="Aumentar distância" onClick={()=>setDistance((n)=>n+1)}><Glyph name="plus"/></button></div></div><div className="workout-pace-setting"><span><strong>Pace alvo</strong><small>Aviso se ficar 15” acima</small></span><b>5’30” /km</b></div></section>
    <section className="workout-options"><div><i><Glyph name="gps"/></i><span><strong>Sinal de GPS</strong><small>Pronto para gravar</small></span><b className="gps-state" onClick={()=>setGps(gps==='Forte'?'Buscando':'Forte')}>● {gps}</b></div><div><i><Glyph name="speaker"/></i><span><strong>Aviso de pace por voz</strong><small>A cada 1 km</small></span><button className={`toggle ${voice?'on':''}`} onClick={()=>setVoice((value)=>!value)} aria-label="Alternar aviso por voz"><i/></button></div><div><i><Glyph name="music"/></i><span><strong>Música</strong><small>Conecte seu app de música</small></span><button className="connect-music">Conectar</button></div></section>
    <button className="launch-workout" onClick={()=>onStart({type,distance})}><Glyph name="play"/><strong>Largar</strong></button>
  </Page>;
}

export function LiveWorkoutScreen({ onFinish }) {
  const [seconds,setSeconds]=useState(0);const [paused,setPaused]=useState(false);const [locked,setLocked]=useState(false);const [position,setPosition]=useState(null);
  useEffect(()=>{if(paused)return undefined;const timer=window.setInterval(()=>setSeconds((value)=>value+1),1000);return()=>window.clearInterval(timer)},[paused]);
  const clock=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  const getLocation=()=>navigator.geolocation?.getCurrentPosition(({coords})=>setPosition(`${coords.latitude.toFixed(3)}, ${coords.longitude.toFixed(3)}`),()=>setPosition('GPS indisponível'),{enableHighAccuracy:true,timeout:8000});
  return <Localized><main className="feature-screen"><section className="feature-phone live-workout-page"><div className="live-topline"><span><i/> Gravando · meta 8 km</span><button onClick={()=>setLocked((value)=>!value)} aria-label="Bloquear tela"><Glyph name="lock"/></button></div><div className="live-time"><small>Tempo</small><strong>{clock}</strong></div><div className="live-progress"><Progress value={68}/><div><span>5,48 km</span><small>68%</small><span>8,00 km</span></div></div><div className="live-stats-grid"><article><small>Distância</small><strong>5,48 <i>km</i></strong></article><article><small>Pace atual</small><strong>5’42” <i>/km</i></strong></article><article><small>Pace médio</small><strong>5’53” <i>/km</i></strong></article><article><small>Batimentos</small><strong>156 <i>bpm</i></strong></article></div><button className="live-map" onClick={getLocation} aria-label="Atualizar localização"><div/><svg viewBox="0 0 350 130"><path d="M20 110 50 62 117 55 144 34 171 65 230 72 275 42 330 48"/></svg><span>{position || 'Toque para localizar'}</span></button><div className="live-controls"><button className={locked?'locked':''} onClick={()=>setLocked((value)=>!value)}><Glyph name="lock"/></button><button className="pause-control" onClick={()=>setPaused((value)=>!value)}><Glyph name={paused?'play':'pause'} size={24}/></button><button className="finish-control" onClick={onFinish}><Glyph name="stop"/></button></div><div className="feature-home-indicator"/></section></main></Localized>;
}

export function WorkoutSummaryScreen({ onBack, onAchievement, onShare }) {
  return <Page title="" onBack={onBack} className="workout-summary-page">
    <div className="summary-map"><svg viewBox="0 0 350 240"><path d="M40 200 62 45 145 35 153 108 224 122 266 48 297 149 221 169 164 196 80 213"/></svg></div>
    <button className="summary-badge" onClick={onAchievement}><Glyph name="cup" size={17}/>Novo recorde nos 5K</button><h1 className="summary-title">Corrida da manhã</h1><p className="summary-date">Hoje, 06:42 · Parque Ibirapuera</p>
    <section className="summary-stats"><div><small>Distância</small><strong>8,02 <i>km</i></strong></div><div><small>Tempo</small><strong>47:12</strong></div><div><small>Pace médio</small><strong>5’53” <i>/km</i></strong></div><div><small>Calorias</small><strong>512 <i>kcal</i></strong></div></section>
    <section className="summary-chart"><strong>Ritmo <small>mais rápido no km 6</small></strong><svg viewBox="0 0 320 100" preserveAspectRatio="none"><path d="M0 83C30 83 33 50 64 60S111 68 132 51 174 59 197 38 236 8 256 31 291 55 320 23"/></svg></section>
    <section className="summary-xp"><HexBadge icon="cup" tone="gold"/><span><strong>+150 XP</strong><small>Você bateu seu recorde nos 5K!</small></span></section>
    <div className="summary-actions"><button className="feature-secondary">Salvar</button><button className="feature-primary" onClick={onShare}><Glyph name="share"/>Compartilhar</button></div>
  </Page>;
}

export function MedalUnlockedScreen({ onClose, onShare }) {
  return <Localized><main className="feature-screen"><section className="feature-phone medal-unlocked-page"><div className="medal-glow"/><HexBadge icon="cup" tone="gold"/><span className="unlocked-label">Conquista desbloqueada</span><h1>Novo recorde nos 5K</h1><p>26:41, 32 segundos mais rápida que o seu recorde anterior.</p><strong className="xp-pill">+150 XP</strong><div className="medal-actions"><button className="feature-primary" onClick={onShare}><Glyph name="share"/>Compartilhar conquista</button><button onClick={onClose}>Agora não</button></div><div className="feature-home-indicator"/></section></main></Localized>;
}

export function WidgetsPreviewScreen({ onBack }) {
  return <Page title="Widgets Android" onBack={onBack} className="widgets-page"><div className="widget-notification"><i>K</i><span><small>Kivo · agora</small><strong>Faltam 7 dias para a Meia de SP</strong><small>Seu treino longo de hoje é 16 km.</small></span></div><div className="widget-grid"><article className="count-widget"><b>K</b><strong>12</strong><small>dias · Meia de SP</small></article><i/><i/><i/><i/></div><article className="wide-widget"><span><small>Meia Maratona de SP</small><strong>12 <i>dias</i></strong><b>04h 33min</b></span><span className="widget-ring"><b>18,4</b><small>de 20 km</small></span></article><p className="widget-caption">Widgets e notificação na tela inicial do Android</p><div className="widget-dock"><i/><i/><i/><b>K</b></div></Page>;
}

export function ProfileHubScreen({ onBack, onNavigate }) {
  return <Page title="Perfil" onBack={onBack} tabs tab="Perfil" onNavigate={onNavigate} className="profile-hub-page"><div className="profile-hero"><span>AS</span><div><strong>Ana Silva</strong><small>Corredora intermediária · São Paulo, SP</small></div></div><section className="profile-summary"><article><strong>14</strong><small>treinos</small></article><article><strong>86,4</strong><small>km no mês</small></article><article><strong>5</strong><small>medalhas</small></article></section>{[['Minhas corridas','myRaces','calendar'],['Estatísticas','statistics','route'],['Recordes','records','energy'],['Conquistas','achievements','cup'],['Widgets Android','widgets','home']].map(([title,destination,icon])=><button className="profile-menu-row" key={title} onClick={()=>onNavigate(destination)}><i><Glyph name={icon}/></i><span>{title}</span><Glyph name="chevron"/></button>)}</Page>;
}
