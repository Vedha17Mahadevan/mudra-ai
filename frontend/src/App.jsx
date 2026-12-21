import React, { useState } from 'react';
import HeritageNavbar from './components/HeritageNavbar';
import HeritageFooter from './components/HeritageFooter';
import HomePage from './components/HomePage';
import DanceFormsPage from './components/DanceFormsPage';
import BharatanatyamPage from './components/BharatanatyamPage';
import MudraLibraryPage from './components/MudraLibraryPage';
import MudraDetailPage from './components/MudraDetailPage';
import IdentifyMudraPanel from './components/IdentifyMudraPanel';
import SplashScreen from './components/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activePage, setActivePage] = useState('home');
  const [selectedMudra, setSelectedMudra] = useState(null);

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page !== 'mudra-detail') {
      setSelectedMudra(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMudra = (mudra) => {
    setSelectedMudra(mudra);
    setActivePage('mudra-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <HeritageNavbar activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'dance-forms' && <DanceFormsPage onNavigate={handleNavigate} />}
        {activePage === 'bharatanatyam' && <BharatanatyamPage onNavigate={handleNavigate} />}
        {activePage === 'library' && (
          <MudraLibraryPage onSelectMudra={handleSelectMudra} onNavigate={handleNavigate} />
        )}
        {activePage === 'identify' && (
          <IdentifyMudraPanel onSelectMudra={handleSelectMudra} onNavigate={handleNavigate} />
        )}
        {activePage === 'mudra-detail' && selectedMudra && (
          <MudraDetailPage
            mudra={selectedMudra}
            onBack={() => handleNavigate('library')}
            onNavigate={handleNavigate}
          />
        )}
      </main>
      <HeritageFooter onNavigate={handleNavigate} />
    </div>
  );
}
