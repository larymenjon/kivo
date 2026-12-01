import { useEffect, useMemo, useState } from 'react';
import { Localized, useLocale } from '../i18n';
import {
  googleMapsDirectionsUrl,
  googleMapsSearchUrl,
  openExternalUrl,
  openOsmEmbed,
  searchRaces,
} from '../services/raceService';
import './RaceSearchFlow.css';

const initialFilters = { period: 'month', radiusKm: 30, distance: '21K', type: 'Rua', maxPrice: 200, startDate: '', endDate: '' };
const distances = ['5K', '10K', '21K', '42K', 'Trail', 'Kids'];
const raceTypes = ['Rua', 'Trilha', 'Noturna', 'Solidária', 'Revezamento'];

function Svg({ children, size = 20, strokeWidth = 1.8, className, ...rest }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{children}</svg>;
}
function SearchIcon({ size = 18 }) { return <Svg size={size} strokeWidth={2}><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></Svg>; }
function SlidersIcon() { return <Svg><path d="M4 6h9M17 6h3M4 18h3M11 18h9"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="18" r="2"/><path d="M4 12h3M11 12h9"/><circle cx="9" cy="12" r="0"/></Svg>; }
function Chevron({ direction = 'right' }) { return <Svg className={direction === 'left' ? 'race-chevron left' : 'race-chevron'} strokeWidth={2}><path d="m9 18 6-6-6-6"/></Svg>; }
function HeartIcon() { return <Svg strokeWidth={2}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></Svg>; }
function ShareIcon() { return <Svg strokeWidth={2}><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h14M19 12v7a2 2 0 0 1-2 2H7" opacity="0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></Svg>; }
function PinIcon({ size = 14 }) { return <Svg size={size} strokeWidth={2}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></Svg>; }
function CalendarIcon({ size = 18 }) { return <Svg size={size} strokeWidth={2}><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></Svg>; }
function ClockIcon({ size = 18 }) { return <Svg size={size} strokeWidth={2}><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.5 2"/></Svg>; }
function ListIcon() { return <Svg size={16} strokeWidth={2}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></Svg>; }
function LinkIcon() { return <Svg strokeWidth={2}><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></Svg>; }
function CloseIcon() { return <Svg strokeWidth={2}><path d="M18 6 6 18M6 6l12 12"/></Svg>; }
function HomeIcon() { return <Svg size={22}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/></Svg>; }
function TargetIcon() { return <Svg size={22}><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/></Svg>; }
function UserIcon() { return <Svg size={22}><circle cx="12" cy="8" r="4.5"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></Svg>; }
function PlayIcon() { return <Svg size={22} strokeWidth={2}><path d="M7 4.5v15l12.5-7.5Z"/></Svg>; }

function DateLabel({ date }) {
  const language = useLocale();
  if (!date) return 'Data a confirmar';
  return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`)).replace('.', '');
}

function RaceStatusBar() {
  return <div className="race-status-bar"><span>9:41</span><span className="race-status-icons"><i/><i/><i/><b/></span></div>;
}

function BottomTabs({ onHome, onList, onTrain, onNavigate }) {
  return <Localized><nav className="race-bottom-tabs" aria-label="Navegação principal">
    <button onClick={onHome}><HomeIcon/><small>Início</small></button>
    <button className="selected" onClick={onList}><SearchIcon size={22}/><small>Corridas</small></button>
    <button className="race-tab-train" aria-label="Preparar treino" onClick={onTrain}><PlayIcon/></button>
    <button onClick={() => onNavigate?.('goals')}><TargetIcon/><small>Metas</small></button>
    <button onClick={() => onNavigate?.('profile')}><UserIcon/><small>Perfil</small></button>
  </nav></Localized>;
}

function RaceArtwork({ event, compact = false }) {
  return <div className={`race-artwork ${event.tone ?? 'green'} ${compact ? 'compact' : ''}`}>
    {event.image && <img src={event.image} alt=""/>}
    <div className="race-artwork-stripes"/>
    <svg viewBox="0 0 353 150" preserveAspectRatio="none" aria-hidden="true"><path d="M8 125C56 70 81 96 132 78s62-54 96-32 41 32 71 5 34-36 49-23"/></svg>
  </div>;
}

function RaceCard({ event, onSelect, compact = false }) {
  const language = useLocale();
  const date = new Date(`${event.date || new Date().toISOString().slice(0, 10)}T12:00:00`);
  const dateDay = new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'pt-BR', { day: '2-digit' }).format(date);
  const dateMonth = new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'pt-BR', { month: 'short' }).format(date).replace('.', '').toUpperCase();
  const kmText = event.distanceFromUser ? `${event.distanceFromUser} km de você` : '';
  const place = [event.venue || event.city, kmText].filter(Boolean).join(' · ');
  const compactMeta = [`${Number(dateDay)} ${dateMonth.toLowerCase()}`, event.time, kmText].filter(Boolean).join(' · ');
  const tags = (event.distances ?? [event.distance || '21K']).slice(0, 3);
  return <Localized><article className={`race-result-card ${compact ? 'compact' : ''}`}>
    <button className="race-card-main" onClick={() => onSelect(event)}>
      <div className="race-card-art-wrap"><RaceArtwork event={event}/><span className="race-date-tile"><strong>{dateDay}</strong><small>{dateMonth}</small></span></div>
      <span className="race-result-info">
        <strong>{event.name}</strong>
        {compact
          ? <small className="race-meta-text">{compactMeta}</small>
          : <span className="race-meta"><PinIcon/><small>{place}</small></span>}
        <span className="race-distance-tags">{tags.map((distance) => <i key={distance}>{distance}</i>)}</span>
      </span>
    </button>
    {compact ? <button className="compact-open" aria-label="Abrir detalhes da corrida" onClick={() => onSelect(event)}><Chevron/></button> : <button className="race-favorite" type="button" aria-label="Salvar corrida" onClick={(click) => click.currentTarget.classList.toggle('saved')}><HeartIcon/></button>}
  </article></Localized>;
}

function FiltersScreen({ filters, setFilters, resultCount, onClose, onApply }) {
  const set = (key, value) => setFilters((previous) => ({ ...previous, [key]: value }));
  const periodItems = [['weekend', 'Este fim de semana'], ['month', 'Este mês'], ['threeMonths', 'Próximos 3 meses']];
  return <Localized><main className="race-screen">
    <section className="race-phone race-filter-phone"><RaceStatusBar/>
      <header className="filter-header"><button className="filter-close" aria-label="Fechar filtros" onClick={onClose}><CloseIcon/></button><h1>Filtros</h1><button className="filter-clear" onClick={() => setFilters({ ...initialFilters, period: '', distance: '', type: '', maxPrice: '' })}>Limpar</button></header>
      <div className="filter-scroll">
        <p className="filter-section-title">Quando</p>
        <div className="filter-chip-row">
          {periodItems.map(([value, label]) => <button key={value} className={`filter-chip ${filters.period === value ? 'selected' : ''}`} onClick={() => set('period', filters.period === value ? '' : value)}>{label}</button>)}
          <button className={`filter-chip ${filters.period === 'custom' ? 'selected' : ''}`} onClick={() => set('period', 'custom')}>Escolher datas</button>
        </div>
        {filters.period === 'custom' && <div className="filter-dates"><input type="date" aria-label="Data inicial" value={filters.startDate} onChange={(event) => set('startDate', event.target.value)}/><input type="date" aria-label="Data final" value={filters.endDate} onChange={(event) => set('endDate', event.target.value)}/></div>}

        <p className="filter-section-title">Raio de distância</p>
        <input className="radius-slider" type="range" min="5" max="200" step="5" value={filters.radiusKm} style={{ '--range-progress': `${((filters.radiusKm - 5) / 195) * 100}%` }} onChange={(event) => set('radiusKm', Number(event.target.value))} aria-label="Raio de distância"/>
        <div className="radius-labels"><span>5 km</span><strong>{filters.radiusKm} km</strong><span>200 km</span></div>

        <p className="filter-section-title">Distância</p>
        <div className="filter-chip-row">{distances.map((distance) => <button key={distance} className={`filter-chip ${filters.distance === distance ? 'selected' : ''}`} onClick={() => set('distance', filters.distance === distance ? '' : distance)}>{distance}</button>)}</div>

        <p className="filter-section-title">Tipo</p>
        <div className="filter-chip-row">{raceTypes.map((type) => <button key={type} className={`filter-chip ${filters.type === type ? 'selected' : ''}`} onClick={() => set('type', filters.type === type ? '' : type)}>{type}</button>)}</div>

        <label className="filter-section-title" htmlFor="max-race-price">Preço até</label>
        <div className="price-input"><span>R$</span><input id="max-race-price" type="number" min="0" value={filters.maxPrice} onChange={(event) => set('maxPrice', event.target.value)}/><small>inclui kit</small></div>
      </div>
      <button className="filter-apply" onClick={onApply}>Ver {resultCount} corridas</button>
      <div className="race-home-indicator"/>
    </section>
  </main></Localized>;
}

function RaceDetail({ event, onBack, onAddRace }) {
  const [inCalendar, setInCalendar] = useState(false);
  const mapLink = googleMapsSearchUrl(event);
  const directionsLink = googleMapsDirectionsUrl(event);
  return <Localized><main className="race-screen"><section className="race-phone race-detail-phone"><RaceStatusBar/>
    <div className="detail-hero"><RaceArtwork event={event}/></div>
    <div className="detail-top-actions"><button aria-label="Voltar" onClick={onBack}><Chevron direction="left"/></button><span/><button aria-label="Compartilhar" onClick={() => navigator.share?.({ title: event.name, url: event.registrationUrl || mapLink })}><ShareIcon/></button><button aria-label="Salvar corrida" onClick={(click) => click.currentTarget.classList.toggle('saved')}><HeartIcon/></button></div>
    <div className="detail-content"><span className="registration-badge">Inscrições abertas · informações do evento</span><h1>{event.name}</h1>
      <section className="detail-facts"><div><span className="fact-icon"><CalendarIcon/></span><small>Data</small><strong><DateLabel date={event.date}/></strong></div><div><span className="fact-icon"><ClockIcon/></span><small>Largada</small><strong>{event.time || 'A confirmar'}</strong></div><div><span className="fact-icon"><PinIcon size={18}/></span><small>Local</small><strong>{event.venue || event.city}</strong></div></section>
      <section className="detail-prices">{(event.distances ?? [event.distance || '21K', '10K', '5K']).map((distance, index) => <div className="detail-price-row" key={distance}><span><strong>{distance}</strong><small>{index < 2 ? 'Kit + medalha' : 'Kit'}</small></span><b>{event.price != null ? `R$ ${Math.max(49, event.price - index * 30)}` : 'Ver valores'}</b></div>)}</section>
      <button type="button" className="detail-route" onClick={() => openExternalUrl(directionsLink)} aria-label="Abrir rota no Maps"><h2>Percurso e altimetria</h2><div className="detail-route-map"><RaceArtwork event={event}/></div></button>
    </div>
    <div className="detail-fade"/>
    <div className="detail-bottom-actions"><button className="detail-map-button" aria-label={event.registrationUrl ? 'Abrir inscrição' : 'Ver no Maps'} onClick={() => openExternalUrl(event.registrationUrl || mapLink)}><LinkIcon/></button><button className="detail-register-button" onClick={() => setInCalendar(onAddRace?.(event) ?? true)}><CalendarIcon size={20}/>{inCalendar ? 'Adicionada ao calendário' : 'Vou correr'}</button></div>
    <div className="race-home-indicator"/>
  </section></main></Localized>;
}

function RacesMap({ events, city, filters, selectedEvent, onSelect, onList }) {
  const event = selectedEvent ?? events[0];
  const embedUrl = openOsmEmbed(event);
  return <Localized><div className="race-map-view">
    {embedUrl ? <iframe title="Mapa das corridas" src={embedUrl} loading="lazy"/> : <div className="map-placeholder"><div className="fake-map-roads"/><span className="fake-park"/><div className="fake-map-pin one"/><div className="fake-map-pin two"/><div className="fake-map-pin three"/><div className="fake-map-pin four"/><div className="fake-map-pin center"><i/></div></div>}
    <div className="map-search"><SearchIcon/><input value={city} readOnly aria-label="Cidade pesquisada"/></div>
    <div className="map-filter-chips"><span className={filters.period ? 'on' : ''}>{filters.period === 'weekend' ? 'Este fim de semana' : filters.period === 'threeMonths' ? 'Próximos 3 meses' : 'Este mês'}</span><span className={filters.distance ? 'on' : ''}>{filters.distance || 'Distâncias'}</span><span>Até {filters.radiusKm} km</span></div>
    <button className="map-list-toggle" onClick={onList}><ListIcon/>Ver lista</button>
    {event && <RaceCard event={event} compact onSelect={onSelect}/>}
    <span className="map-attribution">{embedUrl ? '© OpenStreetMap contributors' : 'Mapa · localização aproximada'}</span>
  </div></Localized>;
}

export default function RaceSearchFlow({ initialCity = 'São Paulo, SP', onBack, onNavigate, isPro = false, onProFeature = () => {}, onAddRace }) {
  const language = useLocale();
  const en = language === 'en';
  const [screen, setScreen] = useState('list');
  const [view, setView] = useState('list');
  const [city, setCity] = useState(initialCity);
  const [debouncedCity, setDebouncedCity] = useState(initialCity);
  const [filters, setFilters] = useState(initialFilters);
  const [result, setResult] = useState({ events: [], source: 'demo' });
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedCity(city), 550);
    return () => window.clearTimeout(timer);
  }, [city]);

  useEffect(() => {
    if (!debouncedCity.trim()) return undefined;
    const controller = new AbortController();
    const loadRaces = async () => {
      if (controller.signal.aborted) return;
      setLoading(true);
      setError('');
      try {
        const nextResult = await searchRaces({ city: debouncedCity, filters, signal: controller.signal });
        if (!controller.signal.aborted) setResult(nextResult);
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') setError(requestError.message || 'Não foi possível buscar corridas.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    Promise.resolve().then(loadRaces);
    return () => controller.abort();
  }, [debouncedCity, filters]);

  const events = debouncedCity.trim() ? result.events : [];
  const isSearching = loading && Boolean(debouncedCity.trim());
  const mapSearchUrl = useMemo(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`corridas ${city}`)}`, [city]);
  const applyFilters = () => setScreen('list');

  if (screen === 'filters') return <FiltersScreen filters={filters} setFilters={setFilters} resultCount={events.length} onClose={() => setScreen('list')} onApply={applyFilters}/>;
  if (screen === 'detail' && selectedEvent) return <RaceDetail event={selectedEvent} onBack={() => setScreen('list')} onAddRace={onAddRace}/>;

  return <Localized><main className="race-screen"><section className="race-phone race-search-phone">
    <RaceStatusBar/>
    {view === 'list' ? <div className="race-list-content">
      <header className="race-list-header"><button className="race-back-button" aria-label="Voltar para início" onClick={onBack}><Chevron direction="left"/></button><h1>Corridas</h1><button className="open-filters" aria-label="Abrir filtros" onClick={() => setScreen('filters')}><SlidersIcon/></button></header>
      <label className="race-search-field"><SearchIcon/><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Buscar por nome ou cidade" aria-label="Buscar por nome ou cidade"/></label>
      <div className="race-applied-chips">
        <button className={filters.period === 'month' ? 'on' : ''} onClick={() => setFilters((current) => ({ ...current, period: current.period === 'month' ? '' : 'month' }))}>Este mês</button>
        <button className={filters.distance ? 'on' : ''} onClick={() => setFilters((current) => ({ ...current, distance: current.distance === '21K' ? '' : '21K' }))}>{filters.distance || 'Distância'}</button>
        <button onClick={() => setFilters((current) => ({ ...current, radiusKm: current.radiusKm === 30 ? 50 : 30 }))}>{en ? 'Within' : 'Até'} {filters.radiusKm} km</button>
        <button className={filters.type ? 'on' : ''} onClick={() => setFilters((current) => ({ ...current, type: current.type ? '' : 'Rua' }))}>{filters.type || 'Tipo'}</button>
      </div>
      <div className="race-view-switch"><button className={view === 'list' ? 'selected' : ''} onClick={() => setView('list')}>Lista</button><button onClick={() => isPro ? setView('map') : onProFeature('raceMap')}>{isPro ? 'Mapa' : 'Mapa · Pro'}</button></div>
      <div className="race-count-row"><span>{isSearching ? 'Buscando corridas…' : (en ? `${events.length} ${events.length === 1 ? 'race' : 'races'} within ${filters.radiusKm} km` : `${events.length} ${events.length === 1 ? 'corrida' : 'corridas'} em até ${filters.radiusKm} km`)}</span>{result.source === 'demo' && <small>Exemplos</small>}</div>
      {error && <div className="race-error">{error}</div>}
      {result.source === 'demo' && <p className="demo-note">Exemplos de interface. Configure uma fonte de eventos para carregar resultados reais.</p>}
      <section className="race-results-list">{events.map((event) => <RaceCard key={event.id} event={event} onSelect={(race) => { setSelectedEvent(race); setScreen('detail'); }}/>)}</section>
      {!isSearching && !error && events.length === 0 && <div className="no-race-results"><span>⌕</span><strong>Nenhuma corrida encontrada</strong><p>Tente outra cidade ou ajuste os filtros.</p><button onClick={() => openExternalUrl(mapSearchUrl)}>Buscar no Google Maps</button></div>}
    </div> : <RacesMap events={events} city={city} filters={filters} selectedEvent={selectedEvent} onSelect={(race) => { setSelectedEvent(race); setScreen('detail'); }} onList={() => setView('list')}/>}
    <div className="race-fade"/>
    <BottomTabs onHome={onBack} onList={() => setView('list')} onTrain={() => onNavigate?.('prepareWorkout')} onNavigate={onNavigate}/>
    <div className="race-home-indicator"/>
  </section></main></Localized>;
}
