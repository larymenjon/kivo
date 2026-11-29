import { useEffect, useMemo, useState } from 'react';
import { Localized, useLocale } from '../i18n';
import homeAsset from '../assets/home.svg';
import playAsset from '../assets/play.svg';
import targetAsset from '../assets/target.svg';
import userAsset from '../assets/user.svg';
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
const tabAssets = { home: homeAsset, play: playAsset, target: targetAsset, user: userAsset };

function SearchIcon({ size = 20 }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="7.2"/><path d="m16 16 5 5"/></svg>; }
function FilterIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3m4 0h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>; }
function Chevron({ direction = 'right' }) { return <svg className={direction === 'left' ? 'race-chevron left' : 'race-chevron'} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>; }
function HeartIcon({ filled = false }) { return <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>; }
function ShareIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>; }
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
    <button onClick={onHome}><img src={tabAssets.home} alt=""/><small>Início</small></button>
    <button className="selected" onClick={onList}><SearchIcon/><small>Corridas</small></button>
    <button className="race-tab-train" onClick={onTrain}><img src={tabAssets.play} alt=""/></button>
    <button onClick={() => onNavigate?.('goals')}><img src={tabAssets.target} alt=""/><small>Metas</small></button>
    <button onClick={() => onNavigate?.('profile')}><img src={tabAssets.user} alt=""/><small>Perfil</small></button>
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
  return <Localized><article className={`race-result-card ${compact ? 'compact' : ''}`}>
    <button className="race-card-main" onClick={() => onSelect(event)}>
      <div className="race-card-art-wrap"><RaceArtwork event={event}/><span className="race-date-tile"><strong>{dateDay}</strong><small>{dateMonth}</small></span></div>
      <span className="race-result-info"><strong>{event.name}</strong><small>{event.venue}{event.city ? ` · ${event.city}` : ''}{event.distanceFromUser ? ` · ${event.distanceFromUser} km de você` : ''}</small><span className="race-distance-tags">{(event.distances ?? [event.distance || '21K']).slice(0, 3).map((distance) => <i key={distance}>{distance}</i>)}</span></span>
    </button>
    {compact ? <button className="compact-open" aria-label="Abrir detalhes da corrida" onClick={() => onSelect(event)}><Chevron/></button> : <button className="race-favorite" type="button" aria-label="Salvar corrida" onClick={(click) => click.currentTarget.classList.toggle('saved')}><HeartIcon/></button>}
  </article></Localized>;
}

function FiltersScreen({ filters, setFilters, resultCount, onClose, onApply }) {
  const set = (key, value) => setFilters((previous) => ({ ...previous, [key]: value }));
  const periodItems = [['weekend', 'Este fim de semana'], ['month', 'Este mês'], ['threeMonths', 'Próximos 3 meses']];
  return <Localized><main className="race-screen">
    <section className="race-phone race-filter-phone"><RaceStatusBar/>
      <header className="filter-header"><button className="filter-close" aria-label="Fechar filtros" onClick={onClose}>×</button><h1>Filtros</h1><button className="filter-clear" onClick={() => setFilters({ ...initialFilters, period: '', distance: '', type: '', maxPrice: '' })}>Limpar</button></header>
      <div className="filter-scroll">
        <label className="filter-section-title">Quando</label>
        <div className="filter-chip-row">{periodItems.slice(0, 2).map(([value, label]) => <button key={value} className={`filter-chip ${filters.period === value ? 'selected' : ''}`} onClick={() => set('period', filters.period === value ? '' : value)}>{label}</button>)}</div>
        <div className="filter-chip-row">{periodItems.slice(2).map(([value, label]) => <button key={value} className={`filter-chip ${filters.period === value ? 'selected' : ''}`} onClick={() => set('period', filters.period === value ? '' : value)}>{label}</button>)}<button className={`filter-chip ${filters.period === 'custom' ? 'selected' : ''}`} onClick={() => set('period', 'custom')}>Escolher datas</button></div>
        {filters.period === 'custom' && <div className="filter-dates"><input type="date" aria-label="Data inicial" value={filters.startDate} onChange={(event) => set('startDate', event.target.value)}/><input type="date" aria-label="Data final" value={filters.endDate} onChange={(event) => set('endDate', event.target.value)}/></div>}

        <label className="filter-section-title radius-title">Raio de distância</label>
        <input className="radius-slider" type="range" min="5" max="200" step="5" value={filters.radiusKm} style={{ '--range-progress': `${((filters.radiusKm - 5) / 195) * 100}%` }} onChange={(event) => set('radiusKm', Number(event.target.value))} aria-label="Raio de distância"/>
        <div className="radius-labels"><span>5 km</span><strong>{filters.radiusKm} km</strong><span>200 km</span></div>

        <label className="filter-section-title distance-title">Distância</label>
        <div className="filter-chip-row">{distances.slice(0, 5).map((distance) => <button key={distance} className={`filter-chip short ${filters.distance === distance ? 'selected' : ''}`} onClick={() => set('distance', filters.distance === distance ? '' : distance)}>{distance}</button>)}</div>
        <div className="filter-chip-row"><button className={`filter-chip short ${filters.distance === 'Kids' ? 'selected' : ''}`} onClick={() => set('distance', filters.distance === 'Kids' ? '' : 'Kids')}>Kids</button></div>

        <label className="filter-section-title type-title">Tipo</label>
        <div className="filter-chip-row wrap">{raceTypes.map((type) => <button key={type} className={`filter-chip ${filters.type === type ? 'selected' : ''}`} onClick={() => set('type', filters.type === type ? '' : type)}>{type}</button>)}</div>

        <label className="filter-section-title price-title" htmlFor="max-race-price">Preço até</label>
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
    <div className="detail-hero"><RaceArtwork event={event}/><div className="detail-top-actions"><button aria-label="Voltar" onClick={onBack}><Chevron direction="left"/></button><span/><button aria-label="Compartilhar" onClick={() => navigator.share?.({ title: event.name, url: event.registrationUrl || mapLink })}><ShareIcon/></button><button aria-label="Salvar corrida" onClick={(click) => click.currentTarget.classList.toggle('saved')}><HeartIcon/></button></div></div>
    <div className="detail-content"><span className="registration-badge">Inscrições abertas · informações do evento</span><h1>{event.name}</h1>
      <section className="detail-facts"><div><span className="fact-icon">▦</span><small>Data</small><strong><DateLabel date={event.date}/></strong></div><div><span className="fact-icon">◷</span><small>Largada</small><strong>{event.time || 'A confirmar'}</strong></div><div><span className="fact-icon">⌖</span><small>Local</small><strong>{event.venue || event.city}</strong></div></section>
      <section className="detail-prices">{(event.distances ?? [event.distance || '21K', '10K', '5K']).map((distance, index) => <div className="detail-price-row" key={distance}><span><strong>{distance}</strong><small>{index < 2 ? 'Kit + medalha' : 'Kit'}</small></span><strong>{event.price != null ? `R$ ${Math.max(49, event.price - index * 30)}` : 'Ver valores'}</strong></div>)}</section>
      <button className="detail-add-race" onClick={() => setInCalendar(onAddRace?.(event) ?? true)}>{inCalendar ? 'Adicionada ao calendário' : 'Vou correr'}</button><section className="detail-route"><h2>Percurso e altimetria</h2><RaceArtwork event={event}/></section>
    </div>
    <div className="detail-bottom-actions"><button className="detail-map-button" aria-label="Abrir rota no Maps" onClick={() => openExternalUrl(directionsLink)}>↗</button><button className="detail-register-button" onClick={() => event.registrationUrl ? openExternalUrl(event.registrationUrl) : openExternalUrl(mapLink)}><span>▦</span>{event.registrationUrl ? 'Inscrever-se' : 'Ver no Maps'}</button></div>
    <div className="race-home-indicator"/>
  </section></main></Localized>;
}

function RacesMap({ events, city, filters, selectedEvent, onSelect, onList }) {
  const event = selectedEvent ?? events[0];
  const embedUrl = openOsmEmbed(event);
  return <Localized><div className="race-map-view">
    {embedUrl ? <iframe title="Mapa das corridas" src={embedUrl} loading="lazy"/> : <div className="map-placeholder"><div className="fake-map-roads"/><span className="fake-park"/><div className="fake-map-pin center"/><div className="fake-map-pin one"/><div className="fake-map-pin two"/><div className="fake-map-pin three"/></div>}
    <div className="map-search"><SearchIcon/><input value={city} readOnly aria-label="Cidade pesquisada"/></div>
    <div className="map-filter-chips"><span>{filters.period === 'month' ? 'Este mês' : filters.period === 'weekend' ? 'Este fim de semana' : 'Próximos 3 meses'}</span><span>{filters.distance || 'Distâncias'}</span><span>Até {filters.radiusKm} km</span></div>
    <button className="map-list-toggle" onClick={onList}>☷ Ver lista</button>
    {event && <RaceCard event={event} compact onSelect={onSelect}/>}
    <span className="map-attribution">{embedUrl ? '© OpenStreetMap contributors' : 'Mapa · localização aproximada'}</span>
  </div></Localized>;
}

export default function RaceSearchFlow({ initialCity = 'São Paulo, SP', onBack, onNavigate, isPro = false, onProFeature = () => {}, onAddRace }) {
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
      <header className="race-list-header"><button className="race-back-button" aria-label="Voltar para início" onClick={onBack}><Chevron direction="left"/></button><h1>Corridas</h1><button className="open-filters" aria-label="Abrir filtros" onClick={() => setScreen('filters')}><FilterIcon/></button></header>
      <label className="race-search-field"><SearchIcon/><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Buscar por nome ou cidade" aria-label="Buscar por nome ou cidade"/><button aria-label="Abrir mapa" onClick={() => isPro ? setView('map') : onProFeature('raceMap')}>⌖</button></label>
      <div className="race-applied-chips"><button onClick={() => { setFilters((current) => ({ ...current, period: current.period === 'month' ? '' : 'month' })); }}>Este mês</button><button onClick={() => setFilters((current) => ({ ...current, distance: current.distance === '21K' ? '' : '21K' }))}>{filters.distance || 'Distância'}</button><button onClick={() => setFilters((current) => ({ ...current, radiusKm: current.radiusKm === 30 ? 50 : 30 }))}>Até {filters.radiusKm} km</button><button className="optional-chip" onClick={() => setFilters((current) => ({ ...current, type: current.type ? '' : 'Rua' }))}>{filters.type || 'Tipo'}</button></div>
      <div className="race-view-switch"><button className={view === 'list' ? 'selected' : ''} onClick={() => setView('list')}>Lista</button><button onClick={() => isPro ? setView('map') : onProFeature('raceMap')}>{isPro ? 'Mapa' : 'Mapa · Pro'}</button></div>
      <div className="race-count-row"><span>{isSearching ? 'Buscando corridas…' : `${events.length} ${events.length === 1 ? 'corrida' : 'corridas'} em até ${filters.radiusKm} km`}</span>{result.source === 'demo' && <small>Exemplos</small>}</div>
      {error && <div className="race-error">{error}</div>}
      {result.source === 'demo' && <p className="demo-note">Exemplos de interface. Configure uma fonte de eventos para carregar resultados reais.</p>}
      <section className="race-results-list">{events.map((event) => <RaceCard key={event.id} event={event} onSelect={(race) => { setSelectedEvent(race); setScreen('detail'); }}/>)}</section>
      {!isSearching && !error && events.length === 0 && <div className="no-race-results"><span>⌕</span><strong>Nenhuma corrida encontrada</strong><p>Tente outra cidade ou ajuste os filtros.</p><button onClick={() => openExternalUrl(mapSearchUrl)}>Buscar no Google Maps</button></div>}
    </div> : <RacesMap events={events} city={city} filters={filters} selectedEvent={selectedEvent} onSelect={(race) => { setSelectedEvent(race); setScreen('detail'); }} onList={() => setView('list')}/>}
    <BottomTabs onHome={onBack} onList={() => setView('list')} onTrain={() => onNavigate?.('prepareWorkout')} onNavigate={onNavigate}/>
    <div className="race-home-indicator"/>
  </section></main></Localized>;
}
