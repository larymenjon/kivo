const raceEventTerms = /corrid|running|maraton|trail|race|run\b|circuito das estações/i;

const dateInDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

const demoRaces = [
  { id: 'demo-1', name: 'Meia Maratona de SP', date: dateInDays(2), time: '06:30', venue: 'Parque Ibirapuera', city: 'São Paulo', state: 'SP', distance: '21K', type: 'Rua', price: 189, registrationUrl: '', latitude: -23.5882, longitude: -46.6584, tone: 'green' },
  { id: 'demo-2', name: 'Corrida Noturna 10K', date: dateInDays(8), time: '19:00', venue: 'Parque Villa-Lobos', city: 'São Paulo', state: 'SP', distance: '10K', type: 'Noturna', price: 89, registrationUrl: '', latitude: -23.5467, longitude: -46.7242, tone: 'blue' },
  { id: 'demo-3', name: 'Circuito das Estações', date: dateInDays(24), time: '07:00', venue: 'Cidade Universitária', city: 'São Paulo', state: 'SP', distance: '5K', type: 'Rua', price: 129, registrationUrl: '', latitude: -23.5587, longitude: -46.7303, tone: 'gold' },
  { id: 'demo-4', name: 'Desafio Trail da Serra', date: dateInDays(42), time: '07:30', venue: 'Parque Estadual da Cantareira', city: 'São Paulo', state: 'SP', distance: 'Trail', type: 'Trilha', price: 149, registrationUrl: '', latitude: -23.4482, longitude: -46.6341, tone: 'violet' },
];

function normalizeEvent(event, index) {
  const venue = event._embedded?.venues?.[0] ?? event.venue ?? {};
  const location = venue.location ?? event.location ?? {};
  const classification = event.type ?? event.raceType ?? '';
  const price = event.priceRanges?.[0]?.min ?? event.price ?? null;
  return {
    id: String(event.id ?? event.eventId ?? `event-${index}`),
    name: event.name ?? event.title ?? 'Corrida',
    date: event.dates?.start?.localDate ?? event.date ?? '',
    time: event.dates?.start?.localTime ?? event.time ?? '',
    venue: venue.name ?? event.venueName ?? event.venue ?? 'Local a confirmar',
    address: [venue.address?.line1, venue.city?.name, venue.state?.stateCode].filter(Boolean).join(', ') || event.address || '',
    city: venue.city?.name ?? event.city ?? '',
    state: venue.state?.stateCode ?? event.state ?? '',
    distance: event.distance ?? event.distanceCategory ?? '',
    type: classification,
    price: price == null ? null : Number(price),
    registrationUrl: event.url ?? event.registrationUrl ?? '',
    image: event.images?.find((image) => image.ratio === '16_9')?.url ?? event.image ?? '',
    latitude: Number(location.latitude ?? event.latitude) || null,
    longitude: Number(location.longitude ?? event.longitude) || null,
    source: event.source ?? 'provider',
  };
}

function filterEvents(events, filters) {
  const now = new Date();
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const threeMonthsEnd = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());
  const weekendEnd = new Date(now);
  weekendEnd.setDate(now.getDate() + ((6 - now.getDay() + 7) % 7 || 7));

  return events.filter((event) => {
    if (!raceEventTerms.test(event.name)) return false;
    if (filters.distance && event.distance && !event.distance.toLowerCase().includes(filters.distance.toLowerCase())) return false;
    if (filters.type && event.type && !event.type.toLowerCase().includes(filters.type.toLowerCase())) return false;
    if (filters.maxPrice !== '' && filters.maxPrice != null && event.price != null && event.price > Number(filters.maxPrice)) return false;
    if (event.distanceFromUser != null && Number(event.distanceFromUser) > Number(filters.radiusKm)) return false;
    if (event.date) {
      const eventDate = new Date(`${event.date}T00:00:00`);
      if (eventDate < new Date(now.toDateString())) return false;
      if (filters.period === 'month' && eventDate >= monthEnd) return false;
      if (filters.period === 'weekend' && eventDate > weekendEnd) return false;
      if (filters.period === 'threeMonths' && eventDate > threeMonthsEnd) return false;
      if (filters.period === 'custom' && filters.startDate && eventDate < new Date(`${filters.startDate}T00:00:00`)) return false;
      if (filters.period === 'custom' && filters.endDate && eventDate > new Date(`${filters.endDate}T23:59:59`)) return false;
    }
    return true;
  });
}

export async function searchRaces({ city, filters, signal }) {
  const queryCity = city.trim();
  const radiusKm = Number(filters.radiusKm) || 30;
  const aggregatorUrl = import.meta.env.VITE_RACE_EVENTS_API_URL;
  const ticketmasterKey = import.meta.env.VITE_TICKETMASTER_API_KEY;

  if (aggregatorUrl) {
    const url = new URL(aggregatorUrl);
    url.searchParams.set('city', queryCity);
    url.searchParams.set('radiusKm', String(radiusKm));
    url.searchParams.set('distance', filters.distance);
    url.searchParams.set('type', filters.type);
    url.searchParams.set('period', filters.period);
    url.searchParams.set('maxPrice', String(filters.maxPrice ?? ''));
    url.searchParams.set('startDate', filters.startDate ?? '');
    url.searchParams.set('endDate', filters.endDate ?? '');
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Busca de corridas indisponível (${response.status}).`);
    const payload = await response.json();
    const rows = payload.events ?? payload.items ?? payload._embedded?.events ?? [];
    return { events: filterEvents(rows.map(normalizeEvent), filters), source: 'aggregator' };
  }

  if (ticketmasterKey) {
    const url = new URL('https://app.ticketmaster.com/discovery/v2/events.json');
    url.searchParams.set('apikey', ticketmasterKey);
    url.searchParams.set('city', queryCity.split(',')[0].trim());
    url.searchParams.set('countryCode', 'BR');
    url.searchParams.set('keyword', 'corrida');
    url.searchParams.set('radius', String(radiusKm));
    url.searchParams.set('unit', 'km');
    url.searchParams.set('size', '50');
    url.searchParams.set('sort', 'date,asc');
    url.searchParams.set('startDateTime', `${new Date().toISOString().slice(0, 10)}T00:00:00Z`);
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Busca de eventos indisponível (${response.status}).`);
    const payload = await response.json();
    const events = (payload._embedded?.events ?? []).map((event, index) => normalizeEvent({ ...event, source: 'Ticketmaster' }, index));
    return { events: filterEvents(events, filters), source: 'ticketmaster' };
  }

  const isSaoPaulo = /s[aã]o\s*paulo/i.test(queryCity);
  if (!isSaoPaulo) return { events: [], source: 'demo' };
  const examples = demoRaces.map((event) => ({ ...event, source: 'demo' }));
  return { events: filterEvents(examples, filters), source: 'demo' };
}

export function googleMapsSearchUrl(event) {
  const place = [event.name, event.venue, event.city, event.state].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

export function googleMapsDirectionsUrl(event) {
  const destination = [event.venue, event.city, event.state].filter(Boolean).join(', ');
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function openExternalUrl(url) {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openOsmEmbed(event) {
  if (!event?.latitude || !event?.longitude) return '';
  const lat = Number(event.latitude);
  const lon = Number(event.longitude);
  const bbox = [lon - 0.035, lat - 0.022, lon + 0.035, lat + 0.022].join(',');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
}
