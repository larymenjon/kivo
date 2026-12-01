import { useEffect, useState } from 'react';
import bellAsset from '../assets/bell.svg';
import flameAsset from '../assets/flame.svg';
import homeAsset from '../assets/home.svg';
import playAsset from '../assets/play.svg';
import searchAsset from '../assets/search.svg';
import targetAsset from '../assets/target.svg';
import userAsset from '../assets/user.svg';
import usersAsset from '../assets/users.svg';
import { searchRaces } from '../services/raceService';
import './HomeScreen.css';

const paths = {
  chevron: <path d="m9 18 6-6-6-6"/>,
  route: <><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
};
const iconAssets = {
  people: usersAsset,
  bell: bellAsset,
  flame: flameAsset,
  play: playAsset,
  home: homeAsset,
  search: searchAsset,
  target: targetAsset,
  user: userAsset,
};

function Icon({ name, size = 20 }) {
  if (iconAssets[name]) return <img className={`home-icon home-icon-${name}`} src={iconAssets[name]} width={size} height={size} alt="" aria-hidden="true" />;
  return <svg className={`home-icon home-icon-${name}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

// "25 out" em português, "Oct 25" em inglês
function homeRaceDate(date, language) {
  if (!date) return 'Data a confirmar';
  const parts = new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'short' }).formatToParts(new Date(`${date}T12:00:00`));
  const day = parts.find((part) => part.type === 'day')?.value ?? '';
  const month = (parts.find((part) => part.type === 'month')?.value ?? '').replace('.', '');
  return language === 'en' ? `${month} ${day}` : `${day} ${month}`;
}

const WEEKLY_PROGRESS = 92;

export default function HomeScreen({ upcomingRace = null, city = 'São Paulo, SP', language = 'pt', onBrowseRaces, onNavigate = () => {} }) {
  const en = language === 'en';
  const [activeTab, setActiveTab] = useState(en ? 'Home' : 'Início');
  const [nearbyRaces, setNearbyRaces] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    searchRaces({ city, filters: { period: 'threeMonths', radiusKm: 30, distance: '', type: '', maxPrice: '' }, signal: controller.signal })
      .then(({ events }) => setNearbyRaces(events))
      .catch(() => setNearbyRaces([]));
    return () => controller.abort();
  }, [city]);

  const tabs = [
    { id: 'home', label: en ? 'Home' : 'Início', icon: 'home' },
    { id: 'races', label: en ? 'Races' : 'Corridas', icon: 'search' },
    { id: 'train', label: en ? 'Train' : 'Treinar', icon: 'play' },
    { id: 'goals', label: en ? 'Goals' : 'Metas', icon: 'target' },
    { id: 'profile', label: en ? 'Profile' : 'Perfil', icon: 'user' },
  ];
  const onTab = (tab) => {
    if (tab.id === 'home') setActiveTab(tab.label);
    else if (tab.id === 'races') onBrowseRaces?.();
    else if (tab.id === 'train') onNavigate('prepareWorkout');
    else onNavigate(tab.id);
  };

  return (
    <main className="home-screen">
      <section className="home-phone" aria-label={en ? 'Kivo home' : 'Início do Kivo'}>
        <div className="home-content">
          <header className="home-header">
            <div className="home-avatar">AS</div>
            <div className="home-greeting"><strong>{en ? 'Good morning, Ana' : 'Bom dia, Ana'}</strong><span>{en ? 'Monday, October 5' : 'Segunda, 5 de outubro'}</span></div>
            <button className="home-header-icon" aria-label={en ? 'Squad' : 'Amigos'} onClick={() => onNavigate('feed')}><Icon name="people" size={20}/></button>
            <button className="home-header-icon" aria-label={en ? 'Notifications' : 'Notificações'}><Icon name="bell" size={20}/></button>
          </header>

          {upcomingRace ? <section className="next-race-card" onClick={() => onNavigate('countdown')}>
            <div className="race-stripes" />
            <svg className="race-route" viewBox="0 0 350 220" preserveAspectRatio="none" aria-hidden="true"><path d="M8 172C62 120 88 146 132 128s58-41 79-38 29 35 51 20 27-57 52-72 24 5 34 22"/></svg>
            <div className="race-card-content">
              <div className="race-topline"><span className="next-race-label"><Icon name="flame" size={14}/>{en ? 'Next race' : 'Próxima largada'}</span><button aria-label={en ? 'View next race' : 'Ver próxima largada'}><Icon name="chevron" size={20}/></button></div>
              <div className="race-title">
                <h1>Meia Maratona de SP</h1>
                <p>{en ? 'Oct 17 · 6:30 AM · Ibirapuera · 21K' : '17 out · 06:30 · Ibirapuera · 21K'}</p>
              </div>
              <div className="race-countdown">
                <span><strong>12</strong><small>{en ? 'days' : 'dias'}</small></span>
                <span><strong>04</strong><small>h</small></span>
                <span><strong>33</strong><small>min</small></span>
              </div>
            </div>
          </section> : <section className="no-race-card">
            <span className="no-race-icon"><Icon name="calendar" size={24}/></span>
            <h1>{en ? 'No upcoming races' : 'Nenhuma largada marcada'}</h1>
            <p>{en ? 'Find a race that fits your schedule and Kivo will count down to race day.' : 'Ache uma corrida nas suas datas livres e o Kivo começa a contagem até o dia da prova.'}</p>
            <button className="find-races-button" onClick={onBrowseRaces}><Icon name="search" size={20}/>{en ? 'Find races' : 'Buscar corridas'}</button>
          </section>}

          {upcomingRace && <section className="daily-stats" aria-label="Resumo da semana">
            <article><span>{en ? 'Distance' : 'Distância'}</span><strong>{en ? '18.4' : '18,4'}<small>km</small></strong></article>
            <article><span>{en ? 'Time' : 'Tempo'}</span><strong>1h52</strong></article>
            <article><span>Pace</span><strong>6'05"<small>/km</small></strong></article>
          </section>}

          {!upcomingRace && <>
            <div className="nearby-heading"><h2>{en ? 'Near you' : 'Perto de você'}</h2><button onClick={onBrowseRaces}>{en ? 'See all' : 'Ver todas'}</button></div>
            <section className="nearby-races" aria-label={en ? 'Races near you' : 'Corridas próximas'}>
              {nearbyRaces.slice(0, 2).map((race) => <article className="nearby-race-card" key={race.id}>
                <div className={`nearby-race-art ${race.tone || 'green'}`}>
                  <div className="race-art-stripes" />
                  <svg viewBox="0 0 230 120" preserveAspectRatio="none" aria-hidden="true"><path d="M8 94C40 55 62 70 88 65s35-42 61-27 31 27 48 3 21-26 37-12"/></svg>
                </div>
                <div className="nearby-race-copy"><strong>{race.name}</strong><small>{homeRaceDate(race.date, language)} · {race.venue}</small></div>
              </article>)}
            </section>
          </>}

          <section className="weekly-card" onClick={() => onNavigate('goals')}>
            <div className="weekly-ring">
              <svg viewBox="0 0 92 92" aria-hidden="true">
                <defs>
                  <linearGradient id="weekly-ring-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#14f0c6" />
                    <stop offset="1" stopColor="#5cf79c" />
                  </linearGradient>
                </defs>
                <circle className="ring-track" cx="46" cy="46" r="41" />
                <circle className="ring-progress" cx="46" cy="46" r="41" pathLength="100" strokeDasharray={`${WEEKLY_PROGRESS} 100`} />
              </svg>
              <strong>{WEEKLY_PROGRESS}%</strong>
            </div>
            <div className="weekly-copy"><span>{en ? 'Weekly goal' : 'Meta da semana'}</span><strong>{en ? '18.4' : '18,4'}<small>{en ? 'of 20 km' : 'de 20 km'}</small></strong><p>{en ? '1.6 km to go. An easy run will wrap up the week.' : 'Faltam 1,6 km. Um trote leve fecha a semana.'}</p></div>
          </section>

          <button className="start-workout" onClick={() => onNavigate('prepareWorkout')}><Icon name="play" size={20}/>{en ? 'Start workout' : 'Iniciar treino'}</button>

          {upcomingRace && <>
            <div className="activity-heading"><h2>{en ? 'Recent activity' : 'Últimas atividades'}</h2><button onClick={() => onNavigate('statistics')}>{en ? 'See all' : 'Ver tudo'}</button></div>
            <section className="activity-list" aria-label={en ? 'Recent activity' : 'Últimas atividades'}>
              <button className="activity-item" onClick={() => onNavigate('workoutSummary')}><span className="activity-icon"><Icon name="route" size={19}/></span><span className="activity-copy"><strong>{en ? 'Morning run' : 'Corrida da manhã'}</strong><small>{en ? 'Today · 8.02 km · 47:12' : 'Hoje · 8,02 km · 47:12'}</small></span><span className="activity-pace">5'53"</span></button>
              <article className="activity-item"><span className="activity-icon"><Icon name="route" size={19}/></span><span className="activity-copy"><strong>{en ? 'Easy run' : 'Rodagem leve'}</strong><small>{en ? 'Yesterday · 6.20 km · 38:10' : 'Ontem · 6,20 km · 38:10'}</small></span><span className="activity-pace">6'09"</span></article>
              <article className="activity-item"><span className="activity-icon"><Icon name="route" size={19}/></span><span className="activity-copy"><strong>{en ? 'Intervals' : 'Intervalado'}</strong><small>{en ? 'Thu · 5.10 km · 28:44' : 'Qui · 5,10 km · 28:44'}</small></span><span className="activity-pace">5'38"</span></article>
            </section>
          </>}
        </div>

        <nav className="home-tab-bar" aria-label={en ? 'Main navigation' : 'Navegação principal'}>
          {tabs.map((tab) => <button key={tab.id} className={`home-tab ${activeTab === tab.label ? 'active' : ''} ${tab.id === 'train' ? 'train-tab' : ''}`} onClick={() => onTab(tab)} aria-label={tab.label}>
            <span className="tab-icon"><Icon name={tab.icon} size={22}/></span>{tab.id !== 'train' && <small>{tab.label}</small>}
          </button>)}
        </nav>
      </section>
    </main>
  );
}
