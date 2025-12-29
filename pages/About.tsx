
import React from 'react';
import { AppTab } from '../types';

interface AboutProps {
  onNavigate: (tab: AppTab) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in slide-in-from-bottom duration-700">
      {/* Hero Banner */}
      <section className="relative h-[450px] w-full flex items-center justify-center overflow-hidden">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcrHckn5x9MjkhKVm8Qy85xqe2x2iLHtgUZpMkalTIvJZJ1-Igz-NcPoJYJ7IBigUbgLXPBkL7t1Y1YlnOnDD6bKrYDrUMd0xqBS6Y8syFF_CfiS12wBrrJeMRIVw4GnbAUbSGlrkYr7Z0UuWJoRGYEsd7oEQqAURKyWrdggcqsUK2vFL1u-9ckV3EDBHST7RyhNmf7CoZRsSwj9j2cQeYZo3r8LXlhBwEMddbsVecgg6CUSFjwb81H7iYcvVeL3SgxHALQBVrvD0"
          className="absolute inset-0 w-full h-full object-cover grayscale-[20%] brightness-[40%]"
          alt="Oficina de terapia"
        />
        <div className="relative z-10 text-center text-white px-4 max-w-[800px] space-y-6">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight">Acerca de Nosotros</h1>
          <p className="text-xl md:text-2xl font-medium opacity-90 leading-relaxed">
            Tu bienestar emocional es nuestra prioridad. Construimos un espacio seguro y confidencial donde cada historia es escuchada y valorada.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="flex-1 relative">
              <div className="absolute -top-6 -left-6 size-full bg-blue-100 rounded-3xl -rotate-3 z-0"></div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBk9vhSx4ULkdwGf8VYpkMFc4zrSVrbztj8WBiwUDZ26QRg7wt7jhfIcDhbsm1UPrhik14e2X7AxwjXS0jTkKAnvGW6x0ONbtCC9B_xMwhLlMwrfu2c_Qr_v5FQoTOjTcBu6AaREo0BsY1WLOsSs6wvzg9mech0pc_IOqxxnqPMeZPpaKdCbMAoGJ875s4aaVcNfsWR31c5iRFheydixmdI4at2mNacQWk85oK3sEnQVZbBGTeFdZJsQeN-RqDMFlpEpAQio4BNEy0"
                className="relative z-10 w-full rounded-3xl shadow-2xl"
                alt="Terapia en progreso"
              />
            </div>
            <div className="flex-1 space-y-8">
              <div className="space-y-2">
                <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Nuestra Filosofía</span>
                <h2 className="text-4xl font-black text-slate-900 leading-tight">Humanismo y Ciencia al servicio de tu salud</h2>
              </div>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Creemos firmemente en el poder de la escucha activa y la empatía. Nuestro enfoque terapéutico no solo busca tratar síntomas, sino comprender a la persona en su totalidad.
                </p>
                <p>
                  Combinamos la calidez humana con técnicas basadas en evidencia científica para ofrecer un acompañamiento efectivo, ético y personalizado para cada paciente.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Atención Personalizada', 'Espacios Seguros', 'Confidencialidad', 'Ética Profesional'].map(item => (
                  <li key={item} className="flex items-center gap-3 font-bold text-slate-800">
                    <span className="material-symbols-outlined text-blue-600">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Nuestros Pilares Fundamentales</h2>
            <p className="text-slate-500 text-lg">La base ética y profesional sobre la que construimos cada proceso terapéutico.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Misión', desc: 'Proporcionar herramientas psicológicas accesibles para mejorar la calidad de vida, fomentando el autoconocimiento.', icon: 'flag' },
              { title: 'Visión', desc: 'Ser reconocidos como el centro referente en salud mental integral, innovando en métodos y excelencia humana.', icon: 'visibility' },
              { title: 'Valores', desc: 'Empatía profunda, confidencialidad absoluta, respeto por la diversidad y profesionalismo ético.', icon: 'favorite' }
            ].map((pillar, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-6 group hover:shadow-xl transition-all">
                <div className="size-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-4xl">{pillar.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900">{pillar.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row gap-20 items-center">
            <div className="w-full md:w-1/3 grid grid-cols-1 gap-6">
              <div className="bg-blue-600 p-10 rounded-3xl text-white text-center shadow-xl shadow-blue-600/20">
                <p className="text-6xl font-black mb-2">15+</p>
                <p className="font-bold text-lg">Años de Experiencia</p>
                <p className="text-xs opacity-70 mt-2 text-blue-100">Combinada de nuestro equipo directivo.</p>
              </div>
              <div className="bg-slate-900 p-10 rounded-3xl text-white text-center shadow-xl shadow-slate-900/20">
                <p className="text-6xl font-black mb-2">500+</p>
                <p className="font-bold text-lg">Pacientes Ayudados</p>
                <p className="text-xs opacity-70 mt-2 text-slate-400">Historias de éxito y superación real.</p>
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-8">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">Nuestro Enfoque Terapéutico</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                No creemos en soluciones de "talla única". Nuestro equipo multidisciplinario integra diversas corrientes psicológicas para adaptarse a ti.
              </p>
              <div className="space-y-8">
                {[
                  { title: 'Terapia Cognitivo-Conductual', desc: 'Identifica y cambia patrones de pensamiento negativos.', icon: 'psychology' },
                  { title: 'Enfoque Humanista', desc: 'Centrado en el potencial individual y la auto-realización.', icon: 'spa' },
                  { title: 'Terapia Sistémica', desc: 'Ideal para entender dinámicas familiares y de pareja.', icon: 'family_restroom' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="size-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-900">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border-l-4 border-blue-600 italic text-slate-600">
                "Todos nuestros profesionales cuentan con Maestría en Psicología Clínica y certificación vigente."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="bg-blue-600 py-20 text-center">
        <div className="max-w-[800px] mx-auto px-4 md:px-10 space-y-8">
          <h2 className="text-3xl md:text-5xl font-black text-white">¿Listo para dar el primer paso?</h2>
          <p className="text-lg text-blue-100">No tienes que recorrer este camino solo. Agenda una consulta inicial hoy mismo.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="h-14 px-10 rounded-2xl bg-white text-blue-600 font-bold hover:bg-slate-100 transition-all">Agendar Cita</button>
            <button className="h-14 px-10 rounded-2xl bg-transparent border-2 border-white text-white font-bold hover:bg-white/10 transition-all">Contactar</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
