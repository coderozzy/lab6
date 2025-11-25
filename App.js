import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import WelcomeScreen from './screens/WelcomeScreen';
import GameScreen from './screens/GameScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Welcome');

  const navigateToGame = () => {
    setCurrentScreen('Game');
  };

  const navigateToWelcome = () => {
    setCurrentScreen('Welcome');
  };

  return (
    <LanguageProvider>
      <ThemeProvider>
        <StatusBar style="auto" />
        {currentScreen === 'Welcome' ? (
          <WelcomeScreen onStartGame={navigateToGame} />
        ) : (
          <GameScreen onBack={navigateToWelcome} />
        )}
      </ThemeProvider>
    </LanguageProvider>
  );
}
