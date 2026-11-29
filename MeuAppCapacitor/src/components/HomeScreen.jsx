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
  people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  flame: <path d="M12 22a7 7 0 0 0 7-7c0-3-2-5-4-7 0 3-1 4-2 4 0-5-2-8-5-10 1 5-3 8-3 13a7 7 0 0 0 7 7Z"/>,
  play: <path d="m8 5 12 7-12 7V5Z"/>,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>,
  search: <><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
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
  return <svg className={`home-icon home-icon-${name}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function homeRaceDate(date, language) {
  if (!date) return 'Data a confirmar';
  return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`)).replace('.', '');
}

export default function HomeScreen({ upcomingRace = null, city = 'São Paulo, SP', language = 'pt', onBrowseRaces, onNavigate = () => {} }) {
  const [showAll, setShowAll] = useState(false);
  const [activeTab, setActiveTab] = useState(language === 'en' ? 'Home' : 'Início');
  const [nearbyRaces, setNearbyRaces] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    searchRaces({ city, filters: { period: 'threeMonths', radiusKm: 30, distance: '', type: '', maxPrice: '' }, signal: controller.signal })
      .then(({ events }) => setNearbyRaces(events))
      .catch(() => setNearbyRaces([]));
    return () => controller.abort();
  }, [city]);

  return (
    <main className="home-screen">
      <section className="home-phone" aria-label={language === 'en' ? 'Kivo home' : 'Início do Kivo'}>
        <div className="home-content">
          <header className="home-header">
            <div className="home-avatar">AS</div>
            <div className="home-greeting"><strong>{language === 'en' ? 'Good morning, Ana' : 'Bom dia, Ana'}</strong><span>{language === 'en' ? 'Monday, October 5' : 'Segunda, 5 de outubro'}</span></div>
            <button className="home-header-icon" aria-label={language === 'en' ? 'Squad' : 'Amigos'} onClick={() => onNavigate('feed')}><Icon name="people" size={21}/></button>
            <button className="home-header-icon" aria-label={language === 'en' ? 'Notifications' : 'Notificações'}><Icon name="bell" size={20}/></button>
          </header>

          {upcomingRace ? <section className="next-race-card">
            <div className="race-stripes" />
            <svg className="race-route" viewBox="0 0 350 220" preserveAspectRatio="none" aria-hidden="true"><path d="M8 172C62 120 88 146 132 128s58-41 79-38 29 35 51 20 27-57 52-72 24 5 34 22"/></svg>
            <div className="race-card-content">
              <div className="race-topline"><span className="next-race-label"><Icon name="flame" size={14}/>{language === 'en' ? 'Next race' : 'Próxima largada'}</span><button aria-label={language === 'en' ? 'View next race' : 'Ver próxima largada'}><Icon name="chevron" size={19}/></button></div>
              <h1>Meia Maratona de SP</h1>
              <p>{language === 'en' ? 'Oct 17 · 6:30 AM · Ibirapuera · 21K' : '17 out · 06:30 · Ibirapuera · 21K'}</p>
              <div className="race-countdown"><span>12<small> dias</small></span><b>:</b><span>04<small> h</small></span><b>:</b><span>33<small> min</small></span></div>
            </div>
          </section> : <section className="no-race-card">
            <span className="no-race-icon"><Icon name="calendar" size={24}/></span>
            <h1>{language === 'en' ? 'No upcoming races' : 'Nenhuma largada marcada'}</h1>
            <p>{language === 'en' ? 'Find a race that fits your schedule and Kivo will count down to race day.' : 'Ache uma corrida nas suas datas livres e o Kivo começa a contagem até o dia da prova.'}</p>
            <button className="find-races-button" onClick={onBrowseRaces}><Icon name="search" size={21}/>{language === 'en' ? 'Find races' : 'Buscar corridas'}</button>
          </section>}

          {upcomingRace && <section className="daily-stats" aria-label="Resumo de hoje">
            <article><span>{language === 'en' ? 'Distance' : 'Distância'}</span><strong>{language === 'en' ? '18.4' : '18,4'} <small>km</small></strong></article>
            <article><span>{language === 'en' ? 'Time' : 'Tempo'}</span><strong>1h52</strong></article>
            <article><span>Pace</span><strong>6'05'' <small>/km</small></strong></article>
          </section>}

          {!upcomingRace && <>
            <div className="nearby-heading"><h2>{language === 'en' ? 'Near you' : 'Perto de você'}</h2><button onClick={onBrowseRaces}>{language === 'en' ? 'See all' : 'Ver todas'}</button></div>
            <section className="nearby-races" aria-label="Corridas próximas">
              {nearbyRaces.slice(0, 2).map((race) => <article className="nearby-race-card" key={race.id}>
                <div className={`nearby-race-art ${race.tone || 'green'}`}>
                  <div className="race-art-stripes" />
                  <svg viewBox="0 0 230 120" preserveAspectRatio="none" aria-hidden="true"><path d="M8 94C40 55 62 70 88 65s35-42 61-27 31 27 48 3 21-26 37-12"/></svg>
                </div>
                <div className="nearby-race-copy"><strong>{race.name}</strong><small>{homeRaceDate(race.date, language)} · {race.venue}</small></div>
              </article>)}
            </section>
          </>}

          <section className="weekly-card">
            <div className="weekly-ring"><div><strong>92%</strong></div></div>
            <div className="weekly-copy"><span>{language === 'en' ? 'Weekly goal' : 'Meta da semana'}</span><strong>{language === 'en' ? '18.4' : '18,4'} <small>{language === 'en' ? 'of 20 km' : 'de 20 km'}</small></strong><p>{language === 'en' ? '1.6 km to go. An easy run will wrap up the week.' : 'Faltam 1,6 km. Um trote leve fecha a semana.'}</p></div>
          </section>

          {upcomingRace && <button className="start-workout" onClick={() => onNavigate('prepareWorkout')}><Icon name="play" size={21}/>{language === 'en' ? 'Start workout' : 'Iniciar treino'}</button>}

          {upcomingRace && <><div className="activity-heading"><h2>{language === 'en' ? 'Recent activity' : 'Últimas atividades'}</h2><button onClick={() => setShowAll((visible) => !visible)}>{showAll ? (language === 'en' ? 'See less' : 'Ver menos') : (language === 'en' ? 'See all' : 'Ver tudo')}</button></div>
          <section className="activity-list" aria-label="Últimas atividades">
            <article className="activity-item"><span className="activity-icon"><Icon name="route" size={20}/></span><span className="activity-copy"><strong>{language === 'en' ? 'Morning run' : 'Corrida da manhã'}</strong><small>{language === 'en' ? 'Today · 18.4 km' : 'Hoje · 18,4 km'}</small></span><span className="activity-pace">5'53''</span></article>
            {showAll && <><article className="activity-item"><span className="activity-icon"><Icon name="route" size={20}/></span><span className="activity-copy"><strong>Treino leve</strong><small>Ontem · 6,2 km</small></span><span className="activity-pace">6'18''</span></article><article className="activity-item"><span className="activity-icon"><Icon name="route" size={20}/></span><span className="activity-copy"><strong>Longão de domingo</strong><small>Dom · 14 km</small></span><span className="activity-pace">6'02''</span></article></>}
          </section>
          </>}
        </div>

        <nav className="home-tab-bar" aria-label={language === 'en' ? 'Main navigation' : 'Navegação principal'}>
          {[[language === 'en' ? 'Home' : 'Início', 'home'], [language === 'en' ? 'Races' : 'Corridas', 'search'], [language === 'en' ? 'Train' : 'Treinar', 'play'], [language === 'en' ? 'Goals' : 'Metas', 'target'], [language === 'en' ? 'Profile' : 'Perfil', 'user']].map(([label, icon]) => <button key={label} className={`home-tab ${activeTab === label ? 'active' : ''} ${label === (language === 'en' ? 'Train' : 'Treinar') ? 'train-tab' : ''}`} onClick={() => label === (language === 'en' ? 'Home' : 'Início') ? setActiveTab(label) : label === (language === 'en' ? 'Races' : 'Corridas') ? onBrowseRaces?.() : onNavigate(label === (language === 'en' ? 'Train' : 'Treinar') ? 'prepareWorkout' : label === (language === 'en' ? 'Goals' : 'Metas') ? 'goals' : 'profile')} aria-label={label}>
            <span className="tab-icon"><Icon name={icon} size={label === (language === 'en' ? 'Train' : 'Treinar') ? 25 : 21}/></span>{label !== (language === 'en' ? 'Train' : 'Treinar') && <small>{label}</small>}
          </button>)}
        </nav>
        <div className="home-indicator" />
      </section>
    </main>
  );
}
