import { useState } from 'react'
import Onboarding from './components/Onboarding'
import SplashScreen from './components/SplashScreen'
import RunnerProfile from './components/RunnerProfile'
import LoginScreen from './components/LoginScreen'
import HomeScreen from './components/HomeScreen'
import RaceSearchFlow from './components/RaceSearchFlow'
import {
  AchievementsScreen, ChallengesScreen, CountdownScreen, GoalsScreen,
  LiveWorkoutScreen, MedalUnlockedScreen, MyRacesScreen, PrepareWorkoutScreen,
  RaceDayScreen, RecordsScreen, StatisticsScreen,
  WidgetsPreviewScreen, WorkoutSummaryScreen,
} from './components/FeatureScreens'
import { ExportedCardScreen, FeedScreen, LanguageScreen, PublicRouteScreen, RunnerProfileScreen, SettingsScreen, ShareCardEditor } from './components/CommunityScreens'
import { LocaleContext } from './i18n'
import SubscriptionPaywall from './components/SubscriptionPaywall'
import LegalScreen from './components/LegalScreen'
import { KIVO_PLANS } from './subscriptions'

function App() {
  const [screen, setScreen] = useState('splash')
  const [language, setLanguage] = useState(() => localStorage.getItem('kivo-language') === 'en' ? 'en' : 'pt')
  const [cameFromProfile, setCameFromProfile] = useState(false)
  const [onboardingPage, setOnboardingPage] = useState(0)
  const [runnerCity, setRunnerCity] = useState('São Paulo, SP')
  const [previousScreen, setPreviousScreen] = useState('home')
  const [paywallReason, setPaywallReason] = useState('secondRace')
  const [legalPage, setLegalPage] = useState('privacy')
  const [activeRaces, setActiveRaces] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kivo-active-races') || '[]') } catch { return [] }
  })
  const subscriptionTier = 'free' // Prototype default; production entitlement must come from a verified RevenueCat webhook.
  const plan = KIVO_PLANS[subscriptionTier]
  const isPro = subscriptionTier === 'pro'

  const navigate = (nextScreen) => {
    setPreviousScreen(screen)
    setScreen(nextScreen)
  }
  const withLocale = (content) => <LocaleContext.Provider value={language}>{content}</LocaleContext.Provider>
  const requestPro = (reason) => { setPaywallReason(reason); navigate('paywall') }
  const addRaceToCalendar = (race) => {
    if (activeRaces.some((savedRace) => savedRace.id === race.id)) return true
    if (activeRaces.length >= plan.activeRaceLimit) { requestPro('secondRace'); return false }
    const nextRaces = [...activeRaces, race]
    setActiveRaces(nextRaces)
    localStorage.setItem('kivo-active-races', JSON.stringify(nextRaces))
    return true
  }

  if (screen === 'splash') return withLocale(<SplashScreen onStart={() => setScreen('onboarding')} />)
  if (screen === 'onboarding') return withLocale(<Onboarding initialPage={onboardingPage} onComplete={(page) => { setOnboardingPage(page); setScreen('runnerProfile') }} />)
  if (screen === 'runnerProfile') return withLocale(<RunnerProfile initialCity={runnerCity} onBack={() => setScreen('onboarding')} onComplete={({ city }) => { setRunnerCity(city); setCameFromProfile(true); setScreen('login') }} />)
  if (screen === 'login') return withLocale(<LoginScreen onBack={() => setScreen(cameFromProfile ? 'runnerProfile' : 'splash')} onLogin={() => setScreen('home')} onLegal={(page) => { setLegalPage(page); navigate('legal') }} />)
  if (screen === 'legal') return <LegalScreen page={legalPage} language={language} onBack={() => setScreen(previousScreen)} />
  if (screen === 'paywall') return <SubscriptionPaywall language={language} reason={paywallReason} onBack={() => setScreen(previousScreen)} />
  if (screen === 'races') return withLocale(<RaceSearchFlow initialCity={runnerCity} onBack={() => setScreen('home')} onNavigate={navigate} isPro={isPro} onProFeature={requestPro} onAddRace={addRaceToCalendar} />)
  if (screen === 'goals') return withLocale(<GoalsScreen onBack={null} onNavigate={navigate} />)
  if (screen === 'challenges') return withLocale(<ChallengesScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />)
  if (screen === 'achievements') return withLocale(<AchievementsScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />)
  if (screen === 'records') return withLocale(<RecordsScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />)
  if (screen === 'statistics') return withLocale(<StatisticsScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />)
  if (screen === 'myRaces') return withLocale(<MyRacesScreen onBack={null} onNavigate={navigate} activeRaces={activeRaces} />)
  if (screen === 'countdown') return withLocale(<CountdownScreen onBack={() => setScreen(previousScreen)} onRaceDay={() => navigate('raceDay')} />)
  if (screen === 'raceDay') return withLocale(<RaceDayScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />)
  if (screen === 'prepareWorkout') return withLocale(<PrepareWorkoutScreen onBack={() => setScreen(previousScreen)} onStart={() => navigate('liveWorkout')} isPro={isPro} onProFeature={requestPro} />)
  if (screen === 'liveWorkout') return withLocale(<LiveWorkoutScreen onFinish={() => navigate('workoutSummary')} />)
  if (screen === 'workoutSummary') return withLocale(<WorkoutSummaryScreen onBack={() => setScreen(previousScreen)} onAchievement={() => navigate('medal')} onShare={() => navigate('cardEditor')} />)
  if (screen === 'medal') return withLocale(<MedalUnlockedScreen onClose={() => setScreen(previousScreen)} onShare={() => navigator.share?.({ title: 'Novo recorde nos 5K', text: 'Conquista desbloqueada no Kivo!' })} />)
  if (screen === 'widgets') return withLocale(<WidgetsPreviewScreen onBack={() => setScreen(previousScreen)} />)
  if (screen === 'profile') return <RunnerProfileScreen language={language} onNavigate={navigate} />
  if (screen === 'settings') return <SettingsScreen language={language} onBack={() => setScreen('profile')} onLanguage={() => navigate('language')} onLegal={(page) => { setLegalPage(page); navigate('legal') }} />
  if (screen === 'language') return <LanguageScreen language={language} onBack={() => setScreen('settings')} onSave={(nextLanguage) => { setLanguage(nextLanguage); localStorage.setItem('kivo-language', nextLanguage); setScreen('settings') }} />
  if (screen === 'feed') return <FeedScreen language={language} onBack={() => setScreen('profile')} onRoute={() => navigate('publicRoute')} />
  if (screen === 'publicRoute') return <PublicRouteScreen language={language} onBack={() => setScreen('feed')} />
  if (screen === 'cardEditor') return <ShareCardEditor language={language} isPro={isPro} onProFeature={requestPro} onBack={() => setScreen(previousScreen)} onShare={() => { navigator.share?.({ title: language === 'en' ? 'Morning run' : 'Corrida da manhã', text: '8.02 km · Kivo' })?.catch?.(() => {}); navigate('exportedCard') }} />
  if (screen === 'exportedCard') return <ExportedCardScreen language={language} onClose={() => setScreen('feed')} />
  return withLocale(<HomeScreen city={runnerCity} language={language} onBrowseRaces={() => navigate('races')} onNavigate={navigate} />)
}

export default App
