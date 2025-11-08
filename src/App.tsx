import { useState } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { IntroGame } from './components/IntroGame';
import { PortfolioLayout } from './components/PortfolioLayout';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [showGame, setShowGame] = useState(true);

  return (
    <ThemeProvider defaultTheme="dark">
      {showGame ? (
        <IntroGame onComplete={() => setShowGame(false)} />
      ) : (
        <PortfolioLayout onResetGame={() => setShowGame(true)} />
      )}
      <Toaster position="top-right" />
    </ThemeProvider>
  );
}
