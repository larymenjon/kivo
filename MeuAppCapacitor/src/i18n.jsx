/* eslint react-refresh/only-export-components: off */
import { cloneElement, createContext, isValidElement, useContext } from 'react';

export const LocaleContext = createContext('pt');
export const useLocale = () => useContext(LocaleContext);

const english = {
  'Próximo': 'Next', 'Pular': 'Skip', 'Encontre sua próxima largada': 'Find your next starting line', 'Acompanhe seu progresso': 'Track your progress', 'Desafie seus limites': 'Push your limits', 'Busque corridas pela data e pela distância, marque no calendário e o Kivo faz a contagem até o dia da prova.': 'Find races by date and distance, add them to your calendar, and Kivo will count down to race day.', 'Veja seu histórico de provas, marcas pessoais e evolução ao longo do tempo.': 'Track your race history, personal records, and progress over time.', 'Participe de desafios semanais, ganhe conquistas e compartilhe suas vitórias com amigos.': 'Join weekly challenges, earn achievements, and share your wins with friends.', 'São Paulo, SP': 'São Paulo, Brazil', 'Como você corre hoje?': 'What does your running look like?', 'Começando agora': 'Just getting started', 'Até 5 km, quero criar o hábito': 'Up to 5 km; building a habit', 'Intermediária': 'Intermediate', 'Corro 10K e quero baixar o tempo': 'I run 10Ks and want to get faster', 'Avançada': 'Advanced', 'Meia e maratona no calendário': 'Half marathons and marathons on my calendar', 'Distância favorita': 'Favorite distance', 'Meta semanal': 'Weekly goal', 'Cidade': 'City', 'Concluir': 'Finish',
  'Bem-vinda ao Kivo': 'Welcome to Kivo', 'Entre para salvar seus treinos, metas e provas.': 'Sign in to save your workouts, goals, and races.', 'Continuar com Google': 'Continue with Google', 'Continuar com Apple': 'Continue with Apple', 'ou com e-mail': 'or with email', 'E-mail': 'Email', 'Senha': 'Password', 'Esqueci minha senha': 'Forgot password?', 'Entrar': 'Sign in', 'Ao continuar você aceita os Termos de Uso e a Política de Privacidade.': 'By continuing, you agree to the Terms of Use and Privacy Policy.',
  'Voltar': 'Back', 'Adicionar meta': 'Add goal', 'Metas': 'Goals', 'Início': 'Home', 'Corridas': 'Races', 'Treinar': 'Train', 'Perfil': 'Profile',
  'Desafios e ligas': 'Challenges & leagues', 'Desafio do mês': 'Monthly challenge', '100 km em outubro': '100 km in October', 'Faltam 26 dias · 3.218 pessoas participando': '26 days left · 3,218 people participating', 'Liga São Paulo · Ouro': 'São Paulo League · Gold', 'Top 3 sobem de divisão · termina em 2d 14h': 'Top 3 advance · ends in 2d 14h', 'Toque para participar da liga': 'Tap to join the league', 'Você': 'You', 'O 1º lugar da liga ganha a medalha física do mês.': 'First place in the league wins this month’s physical medal.', 'Ver minhas conquistas': 'View my achievements',
  'Conquistas': 'Achievements', 'Nível 12 · Ritmo constante': 'Level 12 · Steady pace', '660 XP para o nível 13': '660 XP to level 13', 'Suas medalhas': 'Your medals', 'Primeira 5K': 'First 5K', '100 km no mês': '100 km in a month', 'Recorde 5K': '5K record', 'Madrugadora': 'Early bird', '7 semanas': '7 weeks', 'Primeira meia': 'First half marathon', 'Maratonista': 'Marathoner', 'Trilheira': 'Trail runner', 'Liga Ouro': 'Gold league', 'Medalha física de outubro': 'October physical medal', 'Complete 100 km e receba em casa': 'Complete 100 km and get it delivered', 'Ver recordes pessoais': 'View personal records',
  'Recordes': 'Records', 'Novo': 'New', 'Maior distância': 'Longest distance', 'Km mais rápido': 'Fastest kilometer', 'Maior ganho de elevação': 'Most elevation gain', 'Considere trocar em uns 160 km': 'Consider replacing in about 160 km', 'Treinos de outubro': 'October workouts', 'Filtrar': 'Filter', 'Corrida da manhã': 'Morning run', 'Ver estatísticas completas': 'View full statistics',
  'Estatísticas': 'Statistics', 'Outubro': 'October', 'Km por semana': 'Kilometers per week', 'média 21,6 km': 'average 21.6 km', 'Treinos': 'Workouts', 'Tempo': 'Time', 'Evolução do pace': 'Pace progress', 'Frequência na semana': 'Weekly frequency', '4 de 7 dias': '4 of 7 days',
  'Minhas corridas': 'My races', 'Próximas': 'Upcoming', 'Concluídas': 'Completed', 'Próximas largadas': 'Upcoming races', 'Corridas concluídas': 'Completed races', 'Adicionar corrida': 'Add race', 'Mês anterior': 'Previous month', 'Próximo mês': 'Next month',
  'Desbloqueada': 'Unlocked', 'dias para a largada': 'days until race day', 'Preparo': 'Training plan', 'Preparação': 'Training plan', 'Semana 6 de 8': 'Week 6 of 8', 'Plano até a prova': 'Plan until race day', 'km por semana': 'km per week', 'Checklist pré-prova': 'Pre-race checklist', 'Ver dia da prova': 'View race day',
  'Novo treino': 'New workout', 'Livre': 'Free run', 'Sem meta, só correr': 'No goal, just run', 'Distância': 'Distance', 'Meta em km': 'Distance goal', 'Meta em minutos': 'Time goal', 'Intervalado': 'Intervals', 'Tiros e descanso': 'Intervals and recovery', 'Distância alvo': 'Target distance', 'Diminuir distância': 'Decrease distance', 'Aumentar distância': 'Increase distance', 'Pace alvo': 'Target pace', 'Aviso se ficar 15” acima': 'Alert if 15 sec over target', 'Sinal de GPS': 'GPS signal', 'Pronto para gravar': 'Ready to record', 'Aviso de pace por voz': 'Voice pace alerts', 'A cada 1 km': 'Every 1 km', 'Música': 'Music', 'Conecte seu app de música': 'Connect your music app', 'Conectar': 'Connect', 'Largar': 'Start',
  'Gravando · meta 8 km': 'Recording · 8 km goal', 'Bloquear tela': 'Lock screen', 'Pace atual': 'Current pace', 'Pace médio': 'Average pace', 'Batimentos': 'Heart rate', 'Atualizar localização': 'Refresh location', 'Toque para localizar': 'Tap to locate', 'GPS indisponível': 'GPS unavailable',
  'Novo recorde nos 5K': 'New 5K record', 'Corrida da manhã · 05 out': 'Morning run · Oct 5', 'Calorias': 'Calories', 'Ritmo': 'Pace', 'mais rápido no km 6': 'fastest at km 6', 'Salvar': 'Save', 'Compartilhar': 'Share', 'Compartilhar conquista': 'Share achievement', 'Conquista desbloqueada': 'Achievement unlocked', 'Agora não': 'Not now', 'Widgets Android': 'Android widgets', 'Widgets e notificação na tela inicial do Android': 'Android home screen widgets and notifications',
  'Perto de você': 'Near you', 'Ver todas': 'See all', 'Corridas próximas': 'Nearby races', 'Data a confirmar': 'Date to be confirmed', 'Meia Maratona de SP': 'São Paulo Half Marathon', 'Ibirapuera': 'Ibirapuera Park', '18,4': '18.4', 'Faltam 1,6 km. Um trote leve fecha a semana.': '1.6 km to go. An easy run will wrap up the week.', 'Treino leve': 'Easy run', 'Ontem · 6,2 km': 'Yesterday · 6.2 km', 'Longão de domingo': 'Sunday long run', 'Dom · 14 km': 'Sun · 14 km',
  'Buscar por nome ou cidade': 'Search by name or city', 'Buscar corridas': 'Find races', 'Filtros': 'Filters', 'Limpar': 'Clear', 'Quando': 'When', 'Este fim de semana': 'This weekend', 'Este mês': 'This month', 'Próximos 3 meses': 'Next 3 months', 'Escolher datas': 'Choose dates', 'Data inicial': 'Start date', 'Data final': 'End date', 'Raio de distância': 'Search radius', 'Tipo': 'Type', 'Preço até': 'Price up to', 'inclui kit': 'includes race kit', 'Ver': 'View', 'Abrir mapa': 'Open map', 'Abrir detalhes da corrida': 'Open race details', 'Salvar corrida': 'Save race', 'Inscrições abertas · informações do evento': 'Registration open · event details', 'Data': 'Date', 'Largada': 'Start time', 'Local': 'Location', 'Kit + medalha': 'Race kit + medal', 'Kit': 'Race kit', 'Ver valores': 'View prices', 'Percurso e altimetria': 'Course and elevation', 'Abrir rota no Maps': 'Open route in Maps', 'Inscrever-se': 'Register', 'Ver no Maps': 'View on Maps', 'Cidade pesquisada': 'Searched city', 'Distâncias': 'Distances', 'Até': 'Up to', 'Ver lista': 'View list', 'Mapa · localização aproximada': 'Map · approximate location', 'Nenhuma corrida encontrada': 'No races found', 'Mapa · Pro': 'Map · Pro', 'Vou correr': 'I am in', 'Adicionada ao calendário': 'Added to calendar', 'Ainda não há provas ativas.': 'No active races yet.', 'Buscar provas': 'Find races',
};

export function translateText(value, language = 'pt') {
  if (language !== 'en' || typeof value !== 'string') return value;
  const leading = value.match(/^\s*/)?.[0] ?? '';
  const trailing = value.match(/\s*$/)?.[0] ?? '';
  const core = value.slice(leading.length, value.length - trailing.length);
  return `${leading}${english[core] ?? core}${trailing}`;
}

export function translateNode(node, language = 'pt') {
  if (language !== 'en' || node == null || typeof node === 'boolean' || typeof node === 'number') return node;
  if (typeof node === 'string') return translateText(node, language);
  if (Array.isArray(node)) return node.map((child) => translateNode(child, language));
  if (!isValidElement(node)) return node;
  const props = { ...node.props };
  for (const name of ['aria-label', 'title', 'placeholder', 'alt']) {
    if (typeof props[name] === 'string') props[name] = translateText(props[name], language);
  }
  if (props.children != null) props.children = translateNode(props.children, language);
  return cloneElement(node, props);
}

export function Localized({ children }) {
  return translateNode(children, useLocale());
}
