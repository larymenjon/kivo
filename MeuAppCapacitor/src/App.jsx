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
  ProfileHubScreen, RaceDayScreen, RecordsScreen, StatisticsScreen,
  WidgetsPreviewScreen, WorkoutSummaryScreen,
} from './components/FeatureScreens'

function App() {
  const [screen, setScreen] = useState('splash')
  const [cameFromProfile, setCameFromProfile] = useState(false)
  const [onboardingPage, setOnboardingPage] = useState(0)
  const [runnerCity, setRunnerCity] = useState('São Paulo, SP')
  const [previousScreen, setPreviousScreen] = useState('home')

  const navigate = (nextScreen) => {
    setPreviousScreen(screen)
    setScreen(nextScreen)
  }

  if (screen === 'splash') return <SplashScreen onStart={() => setScreen('onboarding')} />
  if (screen === 'onboarding') return <Onboarding initialPage={onboardingPage} onComplete={(page) => { setOnboardingPage(page); setScreen('runnerProfile') }} />
  if (screen === 'runnerProfile') return <RunnerProfile initialCity={runnerCity} onBack={() => setScreen('onboarding')} onComplete={({ city }) => { setRunnerCity(city); setCameFromProfile(true); setScreen('login') }} />
  if (screen === 'login') return <LoginScreen onBack={() => setScreen(cameFromProfile ? 'runnerProfile' : 'splash')} onLogin={() => setScreen('home')} />
  if (screen === 'races') return <RaceSearchFlow initialCity={runnerCity} onBack={() => setScreen('home')} onNavigate={navigate} />
  if (screen === 'goals') return <GoalsScreen onBack={null} onNavigate={navigate} />
  if (screen === 'challenges') return <ChallengesScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />
  if (screen === 'achievements') return <AchievementsScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />
  if (screen === 'records') return <RecordsScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />
  if (screen === 'statistics') return <StatisticsScreen onBack={() => setScreen(previousScreen)} />
  if (screen === 'myRaces') return <MyRacesScreen onBack={null} onNavigate={navigate} />
  if (screen === 'countdown') return <CountdownScreen onBack={() => setScreen(previousScreen)} onRaceDay={() => navigate('raceDay')} />
  if (screen === 'raceDay') return <RaceDayScreen onBack={() => setScreen(previousScreen)} onNavigate={navigate} />
  if (screen === 'prepareWorkout') return <PrepareWorkoutScreen onBack={() => setScreen(previousScreen)} onStart={() => navigate('liveWorkout')} />
  if (screen === 'liveWorkout') return <LiveWorkoutScreen onFinish={() => navigate('workoutSummary')} />
  if (screen === 'workoutSummary') return <WorkoutSummaryScreen onBack={() => setScreen(previousScreen)} onAchievement={() => navigate('medal')} onShare={() => navigator.share?.({ title: 'Corrida da manhã', text: 'Meu treino de hoje no Kivo: 8,02 km em 47:12.' })} />
  if (screen === 'medal') return <MedalUnlockedScreen onClose={() => setScreen(previousScreen)} onShare={() => navigator.share?.({ title: 'Novo recorde nos 5K', text: 'Conquista desbloqueada no Kivo!' })} />
  if (screen === 'widgets') return <WidgetsPreviewScreen onBack={() => setScreen(previousScreen)} />
  if (screen === 'profile') return <ProfileHubScreen onBack={null} onNavigate={navigate} />
  return <HomeScreen city={runnerCity} onBrowseRaces={() => navigate('races')} onNavigate={navigate} />
}

export default App
