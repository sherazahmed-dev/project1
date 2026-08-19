import React, { useState } from 'react';
import LoginScreen from './src/screens/auth/LoginScreen';
import DashboardScreen from './src/screens/dashboard/DashboardScreen';
import ProfileScreen from './src/screens/profile/ProfileScreen';
import LastMonthReportScreen from './src/screens/report/LastMonthReportScreen';
import SettingsScreen from './src/screens/settings/SettingsScreen';

type Screen = 'dashboard' | 'profile' | 'report' | 'settings';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState<Screen>('dashboard');

  if (!isLoggedIn) return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  if (screen === 'profile') return <ProfileScreen onBack={() => setScreen('dashboard')} />;
  if (screen === 'report') return <LastMonthReportScreen onBack={() => setScreen('dashboard')} />;
  if (screen === 'settings') return <SettingsScreen onBack={() => setScreen('dashboard')} />;
  return <DashboardScreen onOpenProfile={() => setScreen('profile')} onOpenReport={() => setScreen('report')} onOpenSettings={() => setScreen('settings')} />;
}
