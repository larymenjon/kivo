import { useState } from 'react';
import { setAnalyticsConsent } from '../firebase';
import trophyIcon from '../assets/trophy.svg';
import medalIcon from '../assets/medal.svg';
import crownIcon from '../assets/crown.svg';
import './CommunityScreens.css';

const copy = {
  pt: {
    back: 'Voltar', today: 'Hoje, 06:10 · São Paulo', yesterday: 'Ontem · São Paulo', profile: 'Perfil', settings: 'Configurações', language: 'Idioma', languageTitle: 'Idioma do app', languageHelp: 'Escolha o idioma do Kivo. Você pode trocar quando quiser.', portuguese: 'Português (Brasil)', english: 'English', portugueseNative: 'Português', englishNative: 'Inglês', saveLanguage: 'Salvar idioma', languageNote: 'Datas, números e unidades mudam junto: 8,02 km vira 8.02 km e 17 out vira Oct 17. Milhas podem ser escolhidas em Unidades.',
    units: 'Unidades', distancePace: 'Distância e ritmo', metric: 'Quilômetros · min/km', privacy: 'Privacidade', privacyZone: 'Zona de privacidade', hideStart: 'Esconde 200 m ao redor de casa', whoSees: 'Quem vê meus treinos', friends: 'Amigos', integrations: 'Integrações', health: 'Health Connect', healthDetail: 'Batimentos e passos', connected: 'Conectado', garmin: 'Relógio Garmin', connect: 'Conectar', notificationsAudio: 'Notificações e áudio', raceReminders: 'Lembretes de prova', raceReminderDetail: 'D-30, D-7, D-1 e manhã da prova', leagues: 'Ligas e desafios',
    total: 'Total', workouts: 'Treinos', races: 'Provas', stats: 'Estatísticas', october: '86,4 km em outubro', myRaces: 'Minhas corridas', nextHalf: 'Próxima: Meia de SP em 12 dias', featuredMedals: 'Medalhas em destaque', seeAll: 'Ver todas', peloton: 'Pelotão', feed: 'Feed', settingsSubtitle: 'Preferências e privacidade', profileLevel: 'Corredora intermediária · São Paulo, SP',
    pelotonTitle: 'Pelotão', halfGroup: 'Pelotão da Meia de SP', longRun: 'Longão de domingo', track: 'Tiros na pista', distance: 'Distância', time: 'Tempo', pace: 'Pace', likes: 'kudos', comments: 'Comentários', openRoute: 'Ver trajeto',
    following: 'Seguindo', routeTitle: 'Longão de domingo', saveRoute: 'Salvar rota', giveKudos: 'Dar kudos', comment1: 'Que ritmo constante! Bora juntos na meia?', comment2: 'Esse trajeto do Villa é o melhor.',
    share: 'Compartilhar', model: 'Modelo', map: 'Mapa', numbers: 'Só números', photoRoute: 'Foto + rota', medal: 'Medalha', hideStartEnd: 'Ocultar início e fim', shareAction: 'Compartilhar', exportedRun: 'Corrida da manhã · 05 out', elevation: 'Elevação', save: 'Salvar',
  },
  en: {
    back: 'Back', today: 'Today, 6:10 AM · São Paulo', yesterday: 'Yesterday · São Paulo', profile: 'Profile', settings: 'Settings', language: 'Language', languageTitle: 'App language', languageHelp: 'Choose your Kivo language. You can change it anytime.', portuguese: 'Português (Brasil)', english: 'English', portugueseNative: 'Portuguese', englishNative: 'English', saveLanguage: 'Save language', languageNote: 'Dates, numbers and units change together: 8.02 km stays 8.02 km and 17 out becomes Oct 17. Miles can be selected in Units.',
    units: 'Units', distancePace: 'Distance and pace', metric: 'Kilometers · min/km', privacy: 'Privacy', privacyZone: 'Privacy zone', hideStart: 'Hide 200 m around home', whoSees: 'Who can see my workouts', friends: 'Friends', integrations: 'Integrations', health: 'Health Connect', healthDetail: 'Heart rate and steps', connected: 'Connected', garmin: 'Garmin watch', connect: 'Connect', notificationsAudio: 'Notifications and audio', raceReminders: 'Race reminders', raceReminderDetail: '30, 7 and 1 day before, and race morning', leagues: 'Leagues and challenges',
    total: 'Total', workouts: 'Workouts', races: 'Races', stats: 'Statistics', october: '86.4 km in October', myRaces: 'My races', nextHalf: 'Next: São Paulo Half in 12 days', featuredMedals: 'Featured medals', seeAll: 'See all', peloton: 'Squad', feed: 'Feed', settingsSubtitle: 'Preferences and privacy', profileLevel: 'Intermediate runner · São Paulo, Brazil',
    pelotonTitle: 'Squad', halfGroup: 'São Paulo Half squad', longRun: 'Sunday long run', track: 'Track intervals', distance: 'Distance', time: 'Time', pace: 'Pace', likes: 'kudos', comments: 'Comments', openRoute: 'View route',
    following: 'Following', routeTitle: 'Sunday long run', saveRoute: 'Save route', giveKudos: 'Give kudos', comment1: 'Such a steady pace! Let’s run the half together?', comment2: 'This Villa route is the best.',
    share: 'Share', model: 'Style', map: 'Map', numbers: 'Stats only', photoRoute: 'Photo + route', medal: 'Medal', hideStartEnd: 'Hide start and finish', shareAction: 'Share', exportedRun: 'Morning run · Oct 5', elevation: 'Elevation', save: 'Save',
  },
};
copy.pt.analytics = 'Métricas de uso';
copy.pt.analyticsDescription = 'Eventos automáticos e dados do dispositivo enviados ao Google Analytics. O app não envia GPS preciso.';
copy.en.analytics = 'Usage analytics';
copy.en.analyticsDescription = 'Automatic events and device data shared with Google Analytics. The app does not send precise GPS.';

const t = (language, key) => copy[language]?.[key] ?? copy.pt[key] ?? key;

function Icon({ name, size = 20 }) {
  const paths = {
    back: <path d="m15 18-6-6 6-6"/>, chevron: <path d="m9 18 6-6-6-6"/>, globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>, home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>, play: <path d="m8 5 12 7-12 7V5Z"/>, ruler: <><path d="m4 15 11-11 5 5L9 20z"/><path d="m12 7 2 2m-5 1 2 2m-5 1 2 2"/></>, shield: <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>, eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>, heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8-8.6a5.5 5.5 0 0 0 .8-7.8Z"/>, bookmark: <path d="M6 4h12v17l-6-4-6 4z"/>, search: <><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></>, share: <><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></>, chart: <><path d="M4 19V5m0 14h16"/><path d="m7 15 4-4 3 2 5-6"/></>, calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>, settings: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>, medal: <><path d="m8 3 4 6 4-6h5l-3 7H6L3 3z"/><circle cx="12" cy="15" r="6"/><path d="m10 15 1.5 1.5L14 14"/></>, comment: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>, pin: <><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.globe}</svg>;
}

function Header({ title, onBack, action, language = 'pt' }) {
  return <header className="community-header"><button className="community-back" onClick={onBack} aria-label={language === 'en' ? 'Back' : 'Voltar'}><Icon name="back"/></button><h1>{title}</h1>{action}</header>;
}

function Phone({ children, className = '', onNavigate, language }) {
  const tabs = [['home', 'Home', 'Início'], ['races', 'Races', 'Corridas'], ['prepareWorkout', 'Train', 'Treinar'], ['goals', 'Goals', 'Metas'], ['profile', 'Profile', 'Perfil']];
  return <main className="community-screen"><section className={`community-phone ${className}`}><div className="community-scroll">{children}</div>{onNavigate && <nav className="community-tabs">{tabs.map(([destination, english, portuguese], index) => <button key={`${destination}-${index}`} className={`${index === 2 ? 'train' : ''} ${index === 4 ? 'active' : ''}`} onClick={() => onNavigate(destination)}><Icon name={['home', 'search', 'play', 'globe', 'user'][index]}/>{index !== 2 && <small>{language === 'en' ? english : portuguese}</small>}</button>)}</nav>}<div className="community-home-indicator"/></section></main>;
}

function Toggle({ checked, onChange, label }) {
  return <button className={`community-toggle ${checked ? 'on' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={onChange}><i/></button>;
}

export function LanguageScreen({ language, onSave, onBack }) {
  const [selected, setSelected] = useState(language);
  return <Phone className="language-screen"><Header title={t(language, 'language')} language={language} onBack={onBack}/><p className="community-description">{t(language, 'languageHelp')}</p>
    <section className="community-card language-options">{[['pt', 'PT', 'portuguese', 'portugueseNative'], ['en', 'EN', 'english', 'englishNative']].map(([value, badge, name, native]) => <button key={value} className="language-option" onClick={() => setSelected(value)}><span className={`language-badge ${selected === value ? 'selected' : ''}`}>{badge}</span><span className="community-row-copy"><strong>{t(language, name)}</strong><small>{t(language, native)}</small></span><i className={`radio-check ${selected === value ? 'selected' : ''}`}>{selected === value ? '✓' : ''}</i></button>)}</section>
    <aside className="language-note"><Icon name="globe"/><span>{t(language, 'languageNote')}</span></aside><button className="community-primary language-save" onClick={() => onSave(selected)}>{t(language, 'saveLanguage')}</button></Phone>;
}

export function SettingsScreen({ language, onBack, onLanguage }) {
  const [privacyZone, setPrivacyZone] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => localStorage.getItem('kivo-analytics-consent') === 'granted');
  const [raceReminders, setRaceReminders] = useState(true);
  const [leagues, setLeagues] = useState(false);
  const toggleAnalytics = () => {
    const nextValue = !analyticsEnabled;
    setAnalyticsEnabled(nextValue);
    void setAnalyticsConsent(nextValue);
  };
  return <Phone><Header title={t(language, 'settings')} language={language} onBack={onBack}/>
    <p className="community-section-label">{t(language, 'language')}</p><button className="community-card community-nav-row" onClick={onLanguage}><span className="community-icon"><Icon name="globe"/></span><span className="community-row-copy"><strong>{t(language, 'languageTitle')}</strong><small>{language === 'en' ? 'English' : 'Português (Brasil)'}</small></span><Icon name="chevron"/></button>
    <p className="community-section-label">{t(language, 'units')}</p><button className="community-card community-nav-row"><span className="community-icon"><Icon name="ruler"/></span><span className="community-row-copy"><strong>{t(language, 'distancePace')}</strong><small>{t(language, 'metric')}</small></span><Icon name="chevron"/></button>
    <p className="community-section-label">{t(language, 'privacy')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon"><Icon name="shield"/></span><span className="community-row-copy"><strong>{t(language, 'privacyZone')}</strong><small>{t(language, 'hideStart')}</small></span><Toggle checked={privacyZone} onChange={() => setPrivacyZone((v) => !v)} label={t(language, 'privacyZone')}/></div><div className="community-list-row"><span className="community-icon"><Icon name="eye"/></span><span className="community-row-copy"><strong>{t(language, 'whoSees')}</strong></span><button className="community-value">{t(language, 'friends')}</button></div><div className="community-list-row"><span className="community-icon"><Icon name="chart"/></span><span className="community-row-copy"><strong>{t(language, 'analytics')}</strong><small>{t(language, 'analyticsDescription')}</small></span><Toggle checked={analyticsEnabled} onChange={toggleAnalytics} label={t(language, 'analytics')}/></div></section>
    <p className="community-section-label">{t(language, 'integrations')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon"><span className="pulse-icon">⌁</span></span><span className="community-row-copy"><strong>{t(language, 'health')}</strong><small>{t(language, 'healthDetail')}</small></span><button className="community-value connected">{t(language, 'connected')}</button></div><div className="community-list-row"><span className="community-icon"><span>⌚</span></span><span className="community-row-copy"><strong>{t(language, 'garmin')}</strong></span><button className="community-value">{t(language, 'connect')}</button></div></section>
    <p className="community-section-label">{t(language, 'notificationsAudio')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon">♧</span><span className="community-row-copy"><strong>{t(language, 'raceReminders')}</strong><small>{t(language, 'raceReminderDetail')}</small></span><Toggle checked={raceReminders} onChange={() => setRaceReminders((v) => !v)} label={t(language, 'raceReminders')}/></div><div className="community-list-row"><span className="community-icon">♨</span><span className="community-row-copy"><strong>{t(language, 'leagues')}</strong></span><Toggle checked={leagues} onChange={() => setLeagues((v) => !v)} label={t(language, 'leagues')}/></div></section>
  </Phone>;
}

export function RunnerProfileScreen({ language, onNavigate }) {
  const featuredAchievements = [
    { icon: trophyIcon, label: language === 'en' ? 'First race trophy' : 'Trofeu da primeira prova' },
    { icon: crownIcon, label: language === 'en' ? 'League crown' : 'Coroa da liga' },
    { icon: medalIcon, label: language === 'en' ? 'Personal record medal' : 'Medalha de recorde pessoal' },
    { icon: crownIcon, label: language === 'en' ? 'Challenge crown' : 'Coroa do desafio' },
    { icon: trophyIcon, label: language === 'en' ? 'Race achievement trophy' : 'Trofeu de conquista em prova' },
  ];
  return <Phone className="runner-profile-screen" onNavigate={onNavigate} language={language}><header className="runner-profile-heading"><h1>{t(language, 'profile')}</h1><button className="community-icon settings-shortcut" onClick={() => onNavigate('settings')} aria-label={t(language, 'settings')}><Icon name="settings"/></button></header><div className="runner-profile-avatar">AS</div><h2>Ana Souza</h2><p className="runner-profile-location"><Icon name="pin"/> São Paulo <b>{language === 'en' ? 'Level 12' : 'Nível 12'}</b></p>
    <section className="profile-metrics community-card"><div><small>{t(language, 'total')}</small><strong>1,284 <i>km</i></strong></div><div><small>{t(language, 'workouts')}</small><strong>212</strong></div><div><small>{t(language, 'races')}</small><strong>9</strong></div></section>
    <section className="community-card profile-links"><button className="community-list-row" onClick={() => onNavigate('statistics')}><span className="community-icon"><Icon name="chart"/></span><span className="community-row-copy"><strong>{t(language, 'stats')}</strong><small>{t(language, 'october')}</small></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onNavigate('myRaces')}><span className="community-icon"><Icon name="calendar"/></span><span className="community-row-copy"><strong>{t(language, 'myRaces')}</strong><small>{t(language, 'nextHalf')}</small></span><Icon name="chevron"/></button></section>
    <section className="community-card featured-medals"><header><strong>{t(language, 'featuredMedals')}</strong><button onClick={() => onNavigate('achievements')}>{t(language, 'seeAll')}</button></header><div>{featuredAchievements.map((achievement, index) => <i className={index % 2 === 0 ? 'gold' : ''} key={`${achievement.label}-${index}`} aria-label={achievement.label}><img src={achievement.icon} alt="" /></i>)}</div></section>
    <section className="community-card profile-links bottom-profile-links"><button className="community-list-row" onClick={() => onNavigate('feed')}><span className="community-icon"><Icon name="eye"/></span><span className="community-row-copy"><strong>{t(language, 'peloton')}</strong><small>{t(language, 'feed')}</small></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onNavigate('settings')}><span className="community-icon"><Icon name="settings"/></span><span className="community-row-copy"><strong>{t(language, 'settings')}</strong><small>{t(language, 'settingsSubtitle')}</small></span><Icon name="chevron"/></button></section>
  </Phone>;
}

const activities = [
  { initials: 'MR', name: 'Marina Rocha', color: 'lavender', title: 'routeTitle', date: 'today', km: '18.2', time: '1:46:30', pace: `5'51"`, likes: 32, comments: 4 },
  { initials: 'PL', name: 'Pedro Lima', color: 'orange', title: 'track', date: 'yesterday', km: '8.4', time: '42:16', pace: `5'02"`, likes: 18, comments: 2 },
];

export function FeedScreen({ language, onBack, onRoute }) {
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  return <Phone className="feed-screen"><Header title={t(language, 'pelotonTitle')} language={language} onBack={onBack} action={<button className="community-icon feed-search" aria-label={language === 'en' ? 'Search' : 'Buscar'}><Icon name="search"/></button>}/><p className="feed-subtitle">{t(language, 'halfGroup')}</p><div className="squad-avatars">{[['MR','lavender'],['PL','orange'],['JC','pink'],['RM','gray'],['TS','blue']].map(([name, color]) => <span key={name}><i className={color}>{name}</i><small>{name === 'MR' ? 'Marina' : name}</small></span>)}</div>
    <div className="feed-cards">{activities.map((activity, index) => <article className="community-card feed-card" key={activity.name}><header className="feed-runner"><i className={`feed-avatar ${activity.color}`}>{activity.initials}</i><span><strong>{activity.name}</strong><small>{t(language, activity.date)}</small></span><button aria-label="More options">···</button></header><h2>{t(language, activity.title)}</h2><div className="feed-stats"><span><small>{t(language, 'distance')}</small><strong>{activity.km} <i>km</i></strong></span><span><small>{t(language, 'time')}</small><strong>{activity.time}</strong></span><span><small>{t(language, 'pace')}</small><strong>{activity.pace} <i>/km</i></strong></span></div><button className="feed-route-map" onClick={onRoute} aria-label={t(language, 'openRoute')}><div className="route-map-park"/><svg viewBox="0 0 330 150" preserveAspectRatio="none"><path d={index ? 'M18 120 52 68 120 74 150 34 189 78 244 58 302 30' : 'M70 125 76 38 141 30 148 80 225 91 255 37 277 98 216 111 150 131 86 136'}/></svg></button><footer className="feed-actions"><button className={liked[index] ? 'liked' : ''} onClick={() => setLiked((v) => ({ ...v, [index]: !v[index] }))}><Icon name="heart"/>{activity.likes + (liked[index] ? 1 : 0)} {t(language, 'likes')}</button><button><Icon name="comment"/>{activity.comments}</button><button className={saved[index] ? 'saved' : ''} onClick={() => setSaved((v) => ({ ...v, [index]: !v[index] }))} aria-label={t(language, 'saveRoute')}><Icon name="bookmark"/></button></footer></article>)}</div>
  </Phone>;
}

export function PublicRouteScreen({ language, onBack }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  return <Phone className="public-route-screen"><div className="public-route-map"><button className="map-back" onClick={onBack} aria-label={t(language, 'back')}><Icon name="back"/></button><div className="route-map-park"/><svg viewBox="0 0 393 330" preserveAspectRatio="none"><path d="M77 262 84 87 180 72 188 166 275 188 306 91 330 216 254 241 174 277 97 287"/></svg></div><div className="public-route-content"><div className="public-author"><i className="feed-avatar lavender">MR</i><span><strong>Marina Rocha</strong><small>{t(language, 'today')} · Parque Villa-Lobos</small></span><button>{t(language, 'following')}</button></div><h1>{t(language, 'routeTitle')}</h1><section className="community-card route-stats"><span><small>{t(language, 'distance')}</small><strong>18.2 <i>km</i></strong></span><span><small>{t(language, 'time')}</small><strong>1:46:30</strong></span><span><small>{t(language, 'pace')}</small><strong>5'51" <i>/km</i></strong></span></section><div className="route-actions"><button className={saved ? 'selected' : ''} onClick={() => setSaved((v) => !v)}><Icon name="bookmark"/>{saved ? t(language, 'save') : t(language, 'saveRoute')}</button><button className="community-primary" onClick={() => setLiked((v) => !v)}><Icon name="heart"/>{liked ? '♥ 33' : t(language, 'giveKudos')}</button></div><section className="community-card route-comments"><strong>{t(language, 'comments')}</strong><small>4</small><div><i className="feed-avatar orange">PL</i><p><b>Pedro</b><span>{t(language, 'comment1')}</span></p></div><div><i className="feed-avatar pink">JC</i><p><b>Julia</b><span>{t(language, 'comment2')}</span></p></div></section></div></Phone>;
}

export function ShareCardEditor({ language, onBack, onShare, isPro = false, onProFeature = () => {} }) {
  const [model, setModel] = useState('map');
  const [privacy, setPrivacy] = useState(true);
  const models = [['map', 'map', false], ['numbers', 'numbers', true], ['photo', 'photoRoute', true], ['medal', 'medal', true]];
  return <Phone className="share-editor-screen"><Header title={t(language, 'share')} onBack={onBack}/><div className={`share-preview model-${model}`}><div className="share-brand"><b>K</b> KIVO</div>{model !== 'numbers' && <div className="share-map-art"><div/><svg viewBox="0 0 240 260"><path d="M40 220 45 58 112 47 119 132 175 149 199 72 217 171 159 193 104 226 55 236"/></svg></div>}<div className="share-preview-copy"><strong>8.02 km</strong><span>47:12 · 5'53"/km</span><small>{t(language, 'exportedRun')}</small></div></div><p className="community-section-label">{t(language, 'model')}</p><div className="share-models">{models.map(([value, key, proOnly]) => <button className={`${model === value ? 'selected' : ''} ${proOnly && !isPro ? 'pro-locked' : ''}`} key={value} onClick={() => proOnly && !isPro ? onProFeature('shareTemplate') : setModel(value)}>{t(language, key)}{proOnly && !isPro && <small> PRO</small>}</button>)}</div><section className="community-card share-privacy-row"><span className="community-icon"><Icon name="shield"/></span><span className="community-row-copy"><strong>{t(language, 'hideStartEnd')}</strong><small>{t(language, 'hideStart')}</small></span><Toggle checked={privacy} onChange={() => setPrivacy((v) => !v)} label={t(language, 'hideStartEnd')}/></section><div className="share-editor-actions"><button className="community-icon" aria-label="Instagram">◎</button><button className="community-icon" aria-label="Messages">◌</button><button className="community-icon" aria-label="Download">↓</button><button className="community-primary" onClick={onShare}><Icon name="share"/>{t(language, 'shareAction')}</button></div></Phone>;
}
