
import React from 'react';
import { AppTab } from '../types';

interface FooterProps {
  onNavigate: (tab: AppTab) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-blue-500 text-3xl">psychology</span>
              <span className="text-xl font-bold">Mente Sana</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Tu espacio seguro para el crecimiento personal y la salud mental. Profesionales comprometidos con tu bienestar emocional desde hace más de una década.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-lg">Enlaces</h4>
            <div className="flex flex-col gap-3">
              <button onClick={() => onNavigate(AppTab.HOME)} className="text-left hover:text-blue-400 transition-colors text-sm">Inicio</button>
              <button onClick={() => onNavigate(AppTab.ABOUT)} className="text-left hover:text-blue-400 transition-colors text-sm">Sobre Nosotros</button>
              <button onClick={() => onNavigate(AppTab.SERVICES)} className="text-left hover:text-blue-400 transition-colors text-sm">Servicios</button>
              <button onClick={() => onNavigate(AppTab.TEAM)} className="text-left hover:text-blue-400 transition-colors text-sm">Nuestro Equipo</button>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-lg">Contacto</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-blue-500 text-lg">location_on</span>
                <span>Av. Reforma 123, Ciudad de México</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-blue-500 text-lg">mail</span>
                <span>contacto@mentesana.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="material-symbols-outlined text-blue-500 text-lg">call</span>
                <span>+52 55 1234 5678</span>
              </div>
            </div>
          </div>

          {/* Social / Hours */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-bold text-lg">Horario</h4>
            <div className="text-sm text-slate-400 space-y-1">
              <p>Lun - Vie: 9:00 AM - 8:00 PM</p>
              <p>Sáb: 9:00 AM - 2:00 PM</p>
            </div>
            <div className="flex gap-3 mt-4">
              {['facebook', 'instagram', 'linkedin'].map((icon) => (
                <a key={icon} href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-all text-white group">
                  <span className="material-symbols-outlined text-xl group-hover:scale-110">public</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 Mente Sana Consultorio Psicológico. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
