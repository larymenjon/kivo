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
    units: 'Units', distancePace: 'Distance and pace', metric: 'Kilometers · min/km', privacy: 'Privacy', privacyZone: 'Privacy zone', hideStart: 'Hides 200 m around home', whoSees: 'Who sees my runs', friends: 'Friends', integrations: 'Connections', health: 'Health Connect', healthDetail: 'Heart rate and steps', connected: 'Connected', garmin: 'Garmin watch', connect: 'Connect', notificationsAudio: 'Notifications and audio', raceReminders: 'Race reminders', raceReminderDetail: '30, 7 and 1 day before, and race morning', leagues: 'Leagues and challenges',
    total: 'Total', workouts: 'Workouts', races: 'Races', stats: 'Statistics', october: '86.4 km in October', myRaces: 'My races', nextHalf: 'Next: São Paulo Half in 12 days', featuredMedals: 'Featured medals', seeAll: 'See all', peloton: 'Squad', feed: 'Feed', settingsSubtitle: 'Preferences and privacy', profileLevel: 'Intermediate runner · São Paulo, Brazil',
    pelotonTitle: 'Squad', halfGroup: 'São Paulo Half squad', longRun: 'Sunday long run', track: 'Track intervals', distance: 'Distance', time: 'Time', pace: 'Pace', likes: 'kudos', comments: 'Comments', openRoute: 'View route',
    following: 'Following', routeTitle: 'Sunday long run', saveRoute: 'Save route', giveKudos: 'Give kudos', comment1: 'Such a steady pace! Let’s run the half together?', comment2: 'This Villa route is the best.',
    share: 'Share', model: 'Template', map: 'Map', numbers: 'Stats only', photoRoute: 'Photo + route', medal: 'Medal', hideStartEnd: 'Hide start and finish', shareAction: 'Share', exportedRun: 'Morning run · Oct 5', elevation: 'Elevation', save: 'Save',
  },
};
copy.pt.analytics = 'Métricas de uso';
copy.pt.analyticsDescription = 'Eventos automáticos e dados do dispositivo enviados ao Google Analytics. O app não envia GPS preciso.';
copy.en.analytics = 'Usage analytics';
copy.en.analyticsDescription = 'Automatic events and device data shared with Google Analytics. The app does not send precise GPS.';

const t = (language, key) => copy[language]?.[key] ?? copy.pt[key] ?? key;

function Icon({ name, size = 20 }) {
  const paths = {
    back: <path d="m15 18-6-6 6-6"/>, footprints: <><path d="M4 16c0-3 1-5 3-5s3 2 3 5-1 4-3 4-3-1-3-4Z"/><path d="M14 11c0-3 1-5 3-5s3 2 3 5-1 4-3 4-3-1-3-4Z"/></>, more: <><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></>, flame: <path d="M12 22a7 7 0 0 0 7-7c0-3-2-5-4-7 0 3-1 4-2 4 0-5-2-8-5-10 1 5-3 8-3 13a7 7 0 0 0 7 7Z"/>, download: <><path d="M12 4v12m0 0-5-5m5 5 5-5"/><path d="M5 20h14"/></>, camera: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></>, chevron: <path d="m9 18 6-6-6-6"/>, globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>, home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></>, play: <path d="m8 5 12 7-12 7V5Z"/>, ruler: <><path d="m4 15 11-11 5 5L9 20z"/><path d="m12 7 2 2m-5 1 2 2m-5 1 2 2"/></>, shield: <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>, eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>, heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8-8.6a5.5 5.5 0 0 0 .8-7.8Z"/>, bookmark: <path d="M6 4h12v17l-6-4-6 4z"/>, search: <><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></>, share: <><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></>, chart: <><path d="M4 19V5m0 14h16"/><path d="m7 15 4-4 3 2 5-6"/></>, calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>, settings: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>, medal: <><path d="m8 3 4 6 4-6h5l-3 7H6L3 3z"/><circle cx="12" cy="15" r="6"/><path d="m10 15 1.5 1.5L14 14"/></>, comment: <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>, pin: <><path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.globe}</svg>;
}

function Header({ title, onBack, action, language = 'pt' }) {
  return <header className="community-header"><button className="community-back" onClick={onBack} aria-label={language === 'en' ? 'Back' : 'Voltar'}><Icon name="back"/></button><h1>{title}</h1>{action}</header>;
}

function Phone({ children, className = '', onNavigate, language, footer }) {
  const tabs = [['home', 'Home', 'Início'], ['races', 'Races', 'Corridas'], ['prepareWorkout', 'Train', 'Treinar'], ['goals', 'Goals', 'Metas'], ['profile', 'Profile', 'Perfil']];
  return <main className="community-screen"><section className={`community-phone ${className}`}><div className="community-scroll">{children}</div>{onNavigate && <nav className="community-tabs">{tabs.map(([destination, english, portuguese], index) => <button key={`${destination}-${index}`} className={`${index === 2 ? 'train' : ''} ${index === 4 ? 'active' : ''}`} onClick={() => onNavigate(destination)}><Icon name={['home', 'search', 'play', 'globe', 'user'][index]}/>{index !== 2 && <small>{language === 'en' ? english : portuguese}</small>}</button>)}</nav>}{footer}<div className="community-home-indicator"/></section></main>;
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

export function SettingsScreen({ language, onBack, onLanguage, onLegal }) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(() => localStorage.getItem('kivo-analytics-consent') === 'granted');
  const [raceReminders, setRaceReminders] = useState(true);
  const [leagues, setLeagues] = useState(false);
  const toggleAnalytics = () => {
    const nextValue = !analyticsEnabled;
    setAnalyticsEnabled(nextValue);
    void setAnalyticsConsent(nextValue);
  };
  return <Phone className="settings-screen"><Header title={t(language, 'settings')} language={language} onBack={onBack}/>
    <p className="community-section-label">{t(language, 'language')}</p><button className="community-card community-nav-row" onClick={onLanguage}><span className="community-icon"><Icon name="globe"/></span><span className="community-row-copy"><strong>{t(language, 'languageTitle')}</strong><small>{language === 'en' ? 'English' : 'Português (Brasil)'}</small></span><Icon name="chevron"/></button>
    <p className="community-section-label">{t(language, 'units')}</p><button className="community-card community-nav-row"><span className="community-icon"><Icon name="ruler"/></span><span className="community-row-copy"><strong>{t(language, 'distancePace')}</strong><small>{t(language, 'metric')}</small></span><Icon name="chevron"/></button>
    <p className="community-section-label">{t(language, 'privacy')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon"><Icon name="shield"/></span><span className="community-row-copy"><strong>{t(language, 'privacyZone')}</strong><small>{language === 'en' ? 'Preview only. No real route is stored or hidden.' : 'Demonstração visual; nenhum trajeto real é salvo ou ocultado.'}</small></span></div><div className="community-list-row"><span className="community-icon"><Icon name="eye"/></span><span className="community-row-copy"><strong>{t(language, 'whoSees')}</strong><small>{language === 'en' ? 'Community screens use sample data.' : 'O feed e o compartilhamento usam dados de demonstração.'}</small></span></div><div className="community-list-row"><span className="community-icon"><Icon name="chart"/></span><span className="community-row-copy"><strong>{t(language, 'analytics')}</strong><small>{t(language, 'analyticsDescription')}</small></span><Toggle checked={analyticsEnabled} onChange={toggleAnalytics} label={t(language, 'analytics')}/></div></section>
    <p className="community-section-label">{t(language, 'integrations')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon"><span className="pulse-icon">⌁</span></span><span className="community-row-copy"><strong>{t(language, 'health')}</strong><small>{language === 'en' ? 'Not connected in this prototype. No health data is read.' : 'Não conectada neste protótipo; nenhum dado de saúde é lido.'}</small></span></div><div className="community-list-row"><span className="community-icon"><span>⌚</span></span><span className="community-row-copy"><strong>{t(language, 'garmin')}</strong></span><span className="community-value">{language === 'en' ? 'Not connected' : 'Não conectado'}</span></div></section>
    <p className="community-section-label">{t(language, 'notificationsAudio')}</p><section className="community-card community-list-card"><div className="community-list-row"><span className="community-icon">♧</span><span className="community-row-copy"><strong>{t(language, 'raceReminders')}</strong><small>{t(language, 'raceReminderDetail')}</small></span><Toggle checked={raceReminders} onChange={() => setRaceReminders((v) => !v)} label={t(language, 'raceReminders')}/></div><div className="community-list-row"><span className="community-icon">♨</span><span className="community-row-copy"><strong>{t(language, 'leagues')}</strong></span><Toggle checked={leagues} onChange={() => setLeagues((v) => !v)} label={t(language, 'leagues')}/></div></section>
    <p className="community-section-label">{language === 'en' ? 'Legal information' : 'Informações legais'}</p><section className="community-card community-list-card"><button className="community-list-row" onClick={() => onLegal('privacy')}><span className="community-row-copy"><strong>{language === 'en' ? 'Privacy notice (draft)' : 'Aviso de privacidade (rascunho)'}</strong></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onLegal('terms')}><span className="community-row-copy"><strong>{language === 'en' ? 'Terms of service (draft)' : 'Termos de uso (rascunho)'}</strong></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onLegal('refunds')}><span className="community-row-copy"><strong>{language === 'en' ? 'Subscriptions and refunds (draft)' : 'Assinaturas e reembolsos (rascunho)'}</strong></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onLegal('about')}><span className="community-row-copy"><strong>{language === 'en' ? 'About and contact' : 'Sobre e contato'}</strong></span><Icon name="chevron"/></button></section>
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
  return <Phone className="runner-profile-screen" onNavigate={onNavigate} language={language}><header className="runner-profile-heading"><h1>{t(language, 'profile')}</h1><button className="community-icon settings-shortcut" onClick={() => onNavigate('settings')} aria-label={t(language, 'settings')}><Icon name="settings"/></button></header><div className="runner-profile-avatar"><span>AS</span></div><h2>Ana Souza</h2><p className="runner-profile-location"><Icon name="pin"/> São Paulo <b>{language === 'en' ? 'Level 12' : 'Nível 12'}</b></p>
    <section className="profile-metrics community-card"><div><small>{t(language, 'total')}</small><strong>1,284 <i>km</i></strong></div><div><small>{t(language, 'workouts')}</small><strong>212</strong></div><div><small>{t(language, 'races')}</small><strong>9</strong></div></section>
    <section className="community-card profile-links"><button className="community-list-row" onClick={() => onNavigate('statistics')}><span className="community-icon"><Icon name="chart"/></span><span className="community-row-copy"><strong>{t(language, 'stats')}</strong><small>{t(language, 'october')}</small></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onNavigate('myRaces')}><span className="community-icon"><Icon name="calendar"/></span><span className="community-row-copy"><strong>{t(language, 'myRaces')}</strong><small>{t(language, 'nextHalf')}</small></span><Icon name="chevron"/></button></section>
    <section className="community-card featured-medals"><header><strong>{t(language, 'featuredMedals')}</strong><button onClick={() => onNavigate('achievements')}>{t(language, 'seeAll')}</button></header><div>{featuredAchievements.map((achievement, index) => <i className={index % 2 === 0 ? 'gold' : ''} key={`${achievement.label}-${index}`} aria-label={achievement.label}><svg viewBox="0 0 54 54" aria-hidden="true"><path d="M27 3 48 15v24L27 51 6 39V15Z"/></svg><img src={achievement.icon} alt="" /></i>)}</div></section>
    <section className="community-card shoe-card"><div className="shoe-row"><span className="community-icon"><Icon name="footprints"/></span><span className="community-row-copy"><strong>Asics Nimbus 26</strong><small>{language === 'en' ? '540 of 700 km' : '540 de 700 km'}</small></span><b>{language === 'en' ? 'Replace soon' : 'Trocar em breve'}</b></div><div className="shoe-progress"><i style={{ width: '77%' }}/></div></section>
    <section className="community-card profile-links bottom-profile-links"><button className="community-list-row" onClick={() => onNavigate('feed')}><span className="community-icon"><Icon name="eye"/></span><span className="community-row-copy"><strong>{t(language, 'peloton')}</strong><small>{t(language, 'feed')}</small></span><Icon name="chevron"/></button><button className="community-list-row" onClick={() => onNavigate('settings')}><span className="community-icon"><Icon name="settings"/></span><span className="community-row-copy"><strong>{t(language, 'settings')}</strong><small>{t(language, 'settingsSubtitle')}</small></span><Icon name="chevron"/></button></section>
  </Phone>;
}

const KIVO_K = <svg viewBox="0 0 132 119" aria-hidden="true"><path d="M0 39.5 27.8 21.2v70.2c0 6.2-2.9 11.9-8 15.5L0 118V39.5Z" fill="#19E9B7"/><path d="M38 47 75.2 8.4C81.2 2.2 89.2 0 97.5 0h32.7c2.3 0 3.2 2.8 1.4 4.3L95.5 35.8c-6.8 5.9-14.2 8.5-23 8.5H38V47Z" fill="#42EFA0"/><path d="M38 52.8h29.5c9.2 0 16.7 3.5 22.8 10.3l40 44.3c1.7 1.8.4 4.1-2 4.1h-25.5c-9.7 0-17.2-3.5-23.8-10.7L38 52.8Z" fill="#48F19D"/></svg>;
const fmt = (language, value) => (language === 'en' ? value : String(value).replace('.', ','));
const Avatar = ({ color, children, className = '' }) => <i className={`feed-avatar ${color} ${className}`}>{children}</i>;
function RouteMap({ className = '', path, viewBox }) {
  const [x, y] = path.match(/-?\d+(\.\d+)?/g).map(Number);
  return <div className={`route-art ${className}`}><i className="route-park"/><svg viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true"><path className="rm-glow" d={path}/><path className="rm-line" d={path}/><path className="rm-halo" d={`M${x} ${y}h.01`}/><path className="rm-dot" d={`M${x} ${y}h.01`}/></svg></div>;
}
const ROUTE_LONG = 'M70 125 76 38 141 30 148 80 225 91 255 37 277 98 216 111 150 131 86 136';
const ROUTE_SHORT = 'M32 119 70 62 130 66 150 37 189 70 244 58 302 30';
const ROUTE_PUBLIC = 'M77 262 84 87 180 72 188 166 275 188 306 91 330 216 254 241 174 277 97 287';
const activities = [
  { initials: 'MR', name: 'Marina Rocha', color: 'lavender', title: 'routeTitle', date: 'today', km: '18.2', time: '1:46:30', pace: `5'51"`, likes: 32, comments: 4 },
  { initials: 'PL', name: 'Pedro Lima', color: 'orange', title: 'track', date: 'yesterday', km: '7.40', time: '38:02', pace: `5'08"`, likes: 18, comments: 2 },
];

const SQUAD = [['MR', 'lavender', 'Marina'], ['PL', 'orange', 'Pedro'], ['JC', 'pink', 'Júlia'], ['RM', 'gray', 'Rafa'], ['TS', 'lavender', 'Tati']];
export function FeedScreen({ language, onBack, onRoute }) {
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  return <Phone className="feed-screen"><Header title={t(language, 'pelotonTitle')} language={language} onBack={onBack} action={<button className="community-icon feed-search" aria-label={language === 'en' ? 'Search' : 'Buscar'}><Icon name="search"/></button>}/><p className="feed-subtitle">{t(language, 'halfGroup')}</p>
    <div className="squad-avatars">{SQUAD.map(([initials, color, name]) => <span key={initials}><b><b><Avatar color={color}>{initials}</Avatar></b></b><small>{name}</small></span>)}</div>
    <div className="feed-cards">{activities.map((activity, index) => <article className="feed-card" key={activity.name}>
      <header className="feed-runner"><Avatar color={activity.color} className="small">{activity.initials}</Avatar><span><strong>{activity.name}</strong><small>{t(language, activity.date)}</small></span><button aria-label="More options"><Icon name="more"/></button></header>
      <div className="feed-body"><h2>{t(language, activity.title)}</h2><div className="feed-metrics"><span><small>{t(language, 'distance')}</small><strong>{fmt(language, activity.km)} <i>km</i></strong></span><span><small>{t(language, 'time')}</small><strong>{activity.time}</strong></span><span><small>{t(language, 'pace')}</small><strong>{activity.pace} <i>/km</i></strong></span></div></div>
      <button className="feed-route-map" onClick={onRoute} aria-label={t(language, 'openRoute')}><RouteMap path={index ? ROUTE_SHORT : ROUTE_LONG} viewBox="0 0 330 150"/></button>
      <footer className="feed-actions"><button className={liked[index] ? 'liked' : ''} onClick={() => setLiked((v) => ({ ...v, [index]: !v[index] }))}><Icon name="flame"/>{activity.likes + (liked[index] ? 1 : 0)} {t(language, 'likes')}</button><button className="muted"><Icon name="comment" size={19}/>{activity.comments}</button><i/><button className={`muted ${saved[index] ? 'saved' : ''}`} onClick={() => setSaved((v) => ({ ...v, [index]: !v[index] }))} aria-label={t(language, 'saveRoute')}><Icon name="bookmark" size={19}/></button></footer>
    </article>)}</div>
  </Phone>;
}

export function PublicRouteScreen({ language, onBack }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(true);
  return <Phone className="public-route-screen"><div className="public-route-map"><RouteMap path={ROUTE_PUBLIC} viewBox="0 0 393 330"/></div><button className="map-back" onClick={onBack} aria-label={t(language, 'back')}><Icon name="back"/></button>
    <div className="public-route-content"><div className="public-author"><Avatar color="lavender" className="big">MR</Avatar><span><strong>Marina Rocha</strong><small>{t(language, 'today').split(' · ')[0]} · Parque Villa-Lobos</small></span><button className={following ? '' : 'off'} onClick={() => setFollowing((value) => !value)}>{following ? t(language, 'following') : (language === 'en' ? 'Follow' : 'Seguir')}</button></div>
      <h1>{t(language, 'routeTitle')}</h1>
      <section className="route-metrics"><span><small>{t(language, 'distance')}</small><strong>{fmt(language, '18.2')} <i>km</i></strong></span><span><small>{t(language, 'time')}</small><strong>1:46:30</strong></span><span><small>{t(language, 'pace')}</small><strong>5'51" <i>/km</i></strong></span></section>
      <div className="route-actions"><button className={saved ? 'selected' : ''} onClick={() => setSaved((v) => !v)}><Icon name="bookmark"/>{saved ? t(language, 'save') : t(language, 'saveRoute')}</button><button className="community-primary" onClick={() => setLiked((v) => !v)}><Icon name="flame"/>{liked ? '33 kudos' : t(language, 'giveKudos')}</button></div>
      <section className="route-comments"><div className="comments-head"><strong>{t(language, 'comments')}</strong><small>4</small></div><div className="comment"><Avatar color="orange" className="mini">PL</Avatar><p><b>Pedro</b><span>{t(language, 'comment1')}</span></p></div><div className="comment"><Avatar color="pink" className="mini">JC</Avatar><p><b>{language === 'en' ? 'Julia' : 'Júlia'}</b><span>{t(language, 'comment2')}</span></p></div></section>
    </div></Phone>;
}

export function ShareCardEditor({ language, onBack, onShare, isPro = false, onProFeature = () => {} }) {
  const [model, setModel] = useState('map');
  const [privacy, setPrivacy] = useState(true);
  const models = [['map', 'map', false], ['numbers', 'numbers', true], ['photo', 'photoRoute', true], ['medal', 'medal', true]];
  const footer = <><div className="share-fade"/><div className="share-editor-actions"><button className="community-icon" aria-label="Instagram"><Icon name="camera"/></button><button className="community-icon" aria-label={language === 'en' ? 'Message' : 'Mensagem'}><Icon name="comment"/></button><button className="community-icon" aria-label="Download"><Icon name="download"/></button><button className="community-primary" onClick={onShare}><Icon name="share"/>{t(language, 'shareAction')}</button></div></>;
  return <Phone className="share-editor-screen" footer={footer}><Header title={t(language, 'share')} onBack={onBack}/>
    <div className="share-stage"><div className={`share-preview model-${model}`}>{model !== 'numbers' && <RouteMap className="share-map-art" path="M40 220 45 58 112 47 119 132 175 149 199 72 217 171 159 193 104 226 55 236" viewBox="0 0 240 260"/>}<div className="share-shade"/><div className="share-brand"><span className="share-k">{KIVO_K}</span><b>KIVO</b></div><div className="share-preview-copy"><strong>{fmt(language, '8.02')} km</strong><span>47:12 · 5'53"/km</span><small>{t(language, 'exportedRun')}</small></div></div></div>
    <p className="community-section-label">{t(language, 'model')}</p>
    <div className="share-models">{models.map(([value, key, proOnly]) => <button className={`${model === value ? 'selected' : ''} ${proOnly && !isPro ? 'pro-locked' : ''}`} key={value} onClick={() => proOnly && !isPro ? onProFeature('shareTemplate') : setModel(value)}>{t(language, key)}{proOnly && !isPro && <small> PRO</small>}</button>)}</div>
    <section className="share-privacy-row"><span className="community-icon"><Icon name="shield"/></span><span className="community-row-copy"><strong>{t(language, 'hideStartEnd')}</strong><small>{t(language, 'hideStart')}</small></span><Toggle checked={privacy} onChange={() => setPrivacy((v) => !v)} label={t(language, 'hideStartEnd')}/></section>
  </Phone>;
}

export function ExportedCardScreen({ language, onClose }) {
  return <main className="community-screen"><section className="community-phone exported-card-screen" onClick={onClose}><RouteMap className="exported-map" path={ROUTE_PUBLIC} viewBox="0 0 393 330"/><div className="exported-shade"/><div className="exported-glow"/>
    <div className="exported-logo"><span>{KIVO_K}</span><b>KIVO</b></div>
    <div className="exported-data"><p>{language === 'en' ? 'Morning run · Oct 5, 2026' : 'Corrida da manhã · 05 out 2026'}</p><div className="exported-km"><strong>{fmt(language, '8.02')}</strong><span>km</span></div><div className="exported-stats"><span><small>{t(language, 'time')}</small><strong>47:12</strong></span><span><small>{t(language, 'pace')}</small><strong>5'53" <i>/km</i></strong></span><span><small>{t(language, 'elevation')}</small><strong>64 <i>m</i></strong></span></div></div>
    <div className="community-home-indicator"/></section></main>;
}
