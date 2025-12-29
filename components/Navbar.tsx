
import React, { useState } from 'react';
import { AppTab } from '../types';

interface NavbarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Inicio', value: AppTab.HOME },
    { label: 'Nosotros', value: AppTab.ABOUT },
    { label: 'Servicios', value: AppTab.SERVICES },
    { label: 'Equipo', value: AppTab.TEAM },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab(AppTab.HOME)}
        >
          <div className="flex items-center justify-center size-10 rounded-lg bg-blue-600 text-white transition-transform group-hover:scale-110">
            <span className="material-symbols-outlined text-3xl">psychology</span>
          </div>
          <h2 className="text-slate-900 text-xl font-extrabold tracking-tight hidden sm:block">Mente Sana</h2>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => setActiveTab(link.value)}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                activeTab === link.value ? 'text-blue-600 font-bold' : 'text-slate-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center rounded-lg h-10 px-5 bg-blue-600 hover:bg-blue-700 transition-all text-white text-sm font-bold tracking-wide shadow-lg shadow-blue-600/20 active:scale-95">
            Agendar Cita
          </button>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden flex items-center justify-center text-slate-700 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setActiveTab(link.value);
                  setIsMenuOpen(false);
                }}
                className={`text-left text-lg font-medium p-2 rounded-lg ${
                  activeTab === link.value ? 'bg-blue-50 text-blue-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg shadow-lg">
              Agendar Cita
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
