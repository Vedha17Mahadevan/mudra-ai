import React, { useEffect, useState } from 'react';
import HeritageNavbar from './components/HeritageNavbar';
import HeritageFooter from './components/HeritageFooter';
import HomePage from './components/HomePage';
import DanceFormsPage from './components/DanceFormsPage';
import DanceFormDetailPage from './components/DanceFormDetailPage';
import HistoryHeritagePage from './components/HistoryHeritagePage';
import BharatanatyamPage from './components/BharatanatyamPage';
import ExploreMudrasSelectPage from './components/ExploreMudrasSelectPage';
import MudraLibraryPage from './components/MudraLibraryPage';
import MudraDetailPage from './components/MudraDetailPage';
import IdentifyMudraPanel from './components/IdentifyMudraPanel';
import SplashScreen from './components/SplashScreen';
import BackToTopButton from './components/BackToTopButton';
import { LightboxProvider } from './components/ImageLightbox';
import HowToUsePage from './components/HowToUsePage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import AboutProjectPage from './components/AboutProjectPage';
import AiModelsSourcesPage from './components/AiModelsSourcesPage';
import ContactFeedbackPage from './components/ContactFeedbackPage';
import danceFormsContent from './data/mudra_dance_forms_content.json';

function parseRouteFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home', danceForm: null };
  if (clean === '/dance-forms') return { page: 'dance-forms', danceForm: null };
  if (clean.startsWith('/dance-forms/')) {
    const id = clean.slice('/dance-forms/'.length);
    const form = danceFormsContent.forms.find((f) => f.id === id) || null;
    if (form) return { page: 'dance-form-detail', danceForm: form };
    return { page: 'dance-forms', danceForm: null };
  }
  if (clean === '/bharatanatyam') return { page: 'bharatanatyam', danceForm: null };
  if (clean === '/explore-mudras') return { page: 'explore-mudras', danceForm: null };
  if (clean === '/how-to-use') return { page: 'how-to-use', danceForm: null };
  if (clean === '/privacy-policy') return { page: 'privacy-policy', danceForm: null };
  if (clean === '/about') return { page: 'about', danceForm: null };
  if (clean === '/ai-models-sources') return { page: 'ai-models-sources', danceForm: null };
  if (clean === '/contact') return { page: 'contact', danceForm: null };
  if (clean === '/history-heritage') return { page: 'history-heritage', danceForm: null };
  if (clean === '/library') return { page: 'library', danceForm: null };
  if (clean === '/identify') return { page: 'identify', danceForm: null };
  return { page: 'home', danceForm: null };
}

function pathForPage(page, danceForm = null) {
  if (page === 'home') return '/';
  if (page === 'dance-forms') return '/dance-forms';
  if (page === 'dance-form-detail' && danceForm) return `/dance-forms/${danceForm.id}`;
  if (page === 'bharatanatyam') return '/bharatanatyam';
  if (page === 'explore-mudras') return '/explore-mudras';
  if (page === 'how-to-use') return '/how-to-use';
  if (page === 'privacy-policy') return '/privacy-policy';
  if (page === 'about') return '/about';
  if (page === 'ai-models-sources') return '/ai-models-sources';
  if (page === 'contact') return '/contact';
  if (page === 'history-heritage') return '/history-heritage';
  if (page === 'library') return '/library';
  if (page === 'identify') return '/identify';
  return '/';
}

export default function App() {
  const initial = parseRouteFromPath(window.location.pathname);
  const [showSplash, setShowSplash] = useState(true);
  const [activePage, setActivePage] = useState(initial.page);
  const [selectedMudra, setSelectedMudra] = useState(null);
  const [selectedDanceForm, setSelectedDanceForm] = useState(initial.danceForm);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromPath(window.location.pathname);
      setActivePage(next.page);
      setSelectedDanceForm(next.danceForm);
      if (next.page !== 'mudra-detail') {
        setSelectedMudra(null);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page) => {
    setActivePage(page);
    if (page !== 'mudra-detail') setSelectedMudra(null);
    if (page !== 'dance-form-detail') setSelectedDanceForm(null);
    const targetPath = pathForPage(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDanceForm = (form) => {
    setSelectedDanceForm(form);
    setActivePage('dance-form-detail');
    const targetPath = pathForPage('dance-form-detail', form);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectMudra = (mudra) => {
    setSelectedMudra(mudra);
    setActivePage('mudra-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LightboxProvider>
    <div className="min-h-screen flex flex-col">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <HeritageNavbar activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'dance-forms' && (
          <DanceFormsPage
            onNavigate={handleNavigate}
            onSelectDanceForm={handleSelectDanceForm}
          />
        )}
        {activePage === 'dance-form-detail' && selectedDanceForm && (
          <DanceFormDetailPage
            form={selectedDanceForm}
            onBack={() => handleNavigate('dance-forms')}
            onNavigate={handleNavigate}
          />
        )}
        {activePage === 'explore-mudras' && <ExploreMudrasSelectPage onNavigate={handleNavigate} />}
        {activePage === 'how-to-use' && <HowToUsePage onNavigate={handleNavigate} />}
        {activePage === 'privacy-policy' && <PrivacyPolicyPage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutProjectPage onNavigate={handleNavigate} />}
        {activePage === 'ai-models-sources' && <AiModelsSourcesPage onNavigate={handleNavigate} />}
        {activePage === 'contact' && <ContactFeedbackPage onNavigate={handleNavigate} />}
        {activePage === 'bharatanatyam' && <BharatanatyamPage onNavigate={handleNavigate} />}
        {activePage === 'history-heritage' && <HistoryHeritagePage onNavigate={handleNavigate} />}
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
      <BackToTopButton />
    </div>
    </LightboxProvider>
  );
}
