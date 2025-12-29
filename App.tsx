
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Team from './pages/Team';
import AIHelper from './components/AIHelper';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);

  // Simple "Router" based on state
  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return <Home onNavigate={setActiveTab} />;
      case AppTab.ABOUT:
        return <About onNavigate={setActiveTab} />;
      case AppTab.SERVICES:
        return <Services onNavigate={setActiveTab} />;
      case AppTab.TEAM:
        return <Team onNavigate={setActiveTab} />;
      default:
        return <Home onNavigate={setActiveTab} />;
    }
  };

  // Smooth scroll to top when changing tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={setActiveTab} />
      
      {/* Floating AI Helper - Making it dynamic */}
      <AIHelper />
    </div>
  );
};

export default App;
