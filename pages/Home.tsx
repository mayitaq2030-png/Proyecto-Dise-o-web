
import React, { useState } from 'react';
import { AppTab } from '../types';

interface HomeProps {
  onNavigate: (tab: AppTab) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const services = [
    { title: 'Terapia Individual', desc: 'Un espacio personal enfocado en el autoconocimiento y resolución de conflictos.', icon: 'person', color: 'blue' },
    { title: 'Terapia de Pareja', desc: 'Herramientas prácticas para mejorar la comunicación y fortalecer el vínculo.', icon: 'diversity_3', color: 'indigo' },
    { title: 'Manejo de Ansiedad', desc: 'Técnicas efectivas de mindfulness para reducir el estrés y recuperar la calma.', icon: 'self_improvement', color: 'teal' },
    { title: 'Evaluaciones', desc: 'Diagnósticos profesionales y test psicométricos para un tratamiento adecuado.', icon: 'assignment', color: 'amber' },
  ];

  const faqs = [
    { q: '¿Cuánto dura cada sesión de terapia?', a: 'Las sesiones individuales duran 50-60 minutos. Las de pareja pueden durar hasta 90 minutos.' },
    { q: '¿Aceptan seguros médicos?', a: 'Trabajamos con reembolso. Emitimos factura detallada para tu aseguradora.' },
    { q: '¿Cómo es la primera consulta?', a: 'Es una sesión de valoración para conocernos y definir objetivos terapéuticos.' },
    { q: '¿Ofrecen terapia online?', a: 'Sí, mediante videollamada segura con la misma calidad que la presencial.' },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="bg-white py-12 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 flex flex-col gap-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-600">
              <span className="size-2 rounded-full bg-blue-600 animate-pulse"></span>
              Consulta Disponible Hoy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] text-slate-900">
              Tu bienestar emocional es <span className="text-blue-600">nuestra prioridad</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Encuentra el equilibrio y la paz mental con nuestros especialistas en psicología clínica. Ofrecemos un espacio seguro, confidencial y libre de juicios para ti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="h-14 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-600/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                Agendar Primera Cita
                <span className="material-symbols-outlined">calendar_month</span>
              </button>
              <button 
                onClick={() => onNavigate(AppTab.SERVICES)}
                className="h-14 px-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold transition-all"
              >
                Conoce más
              </button>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <img 
                    key={i} 
                    src={`https://picsum.photos/100/100?random=${i}`} 
                    className="size-10 rounded-full border-2 border-white" 
                    alt="Pacientes"
                  />
                ))}
                <div className="size-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-black text-blue-700">+500</div>
              </div>
              <p className="text-sm font-medium text-slate-500">Pacientes ayudados este mes</p>
            </div>
          </div>
          <div className="flex-1 order-1 lg:order-2 w-full">
            <div className="relative aspect-[4/5] md:aspect-square w-full rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmlwdB7rVwbb_0GpVeRH1XoubXMOgaOvUVKQb4KAekxs91B-NldUNDpCZNVQfeAumd4Jr5u-MZguFKmjSk1fGeHGgkVourdZDkF7pGRuGl0E90j47zfj9rDdIhk5rpXNqib1PoFnLxYYXhZ56qLaoqN4YXDePry83lODiixHJKW5qylX5eiBuVICqD4cXeTwMzRzjK9w49E6odjahvqYbQ43VnXIFHM4uyC15JXgiVFreD-r_vYPanZxc4qIFHgybndWHxxVeBQpg"
                className="w-full h-full object-cover"
                alt="Psicóloga profesional"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section Overview */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Nuestros Servicios</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Ofrecemos un enfoque integral y personalizado, adaptando nuestras terapias a las necesidades específicas de cada paciente.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, idx) => (
              <div key={idx} className="group bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
                <div className={`size-14 rounded-xl mb-6 flex items-center justify-center bg-blue-50 text-blue-600 transition-transform group-hover:scale-110`}>
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialist Tease */}
      <section className="bg-white py-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeudtbhJDWaxwWTv9E_cUNTt93LTUBfMhE7KE6N24xOOadpQCgqX18Yl1uMHpbaWBL0ctU17eIjX9GT4c6EYh9xwjLNyqsHtep1XBLekdwBkVuhiF4aKr347A9MwAixaQkA7WGKD-nPmGwcirvllQjurl818qsvQNtxZrn9XuO7f-eA-UvNyRhTP_jgelXSyu1JWkGR41_exWWkqUktPNnqM4tAlfGgwfsXB74HU-kijmH70nWTPNrkXoRwP5o5dj4TcQVc6YP_n8"
                className="w-full h-full object-cover"
                alt="Dra Elena Gomez"
              />
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="text-2xl font-black">Dra. Elena Gómez</p>
                <p className="opacity-80">Psicóloga Clínica, MSc.</p>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">
                Más de 15 años acompañando procesos de sanación
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed italic border-l-4 border-blue-600 pl-6">
                "Creo firmemente que cada persona tiene la capacidad innata de sanar y crecer. Mi enfoque combina la calidez humana con técnicas basadas en evidencia científica."
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="text-blue-600"><span className="material-symbols-outlined">favorite</span></div>
                  <div>
                    <h4 className="font-bold">Enfoque Humanista</h4>
                    <p className="text-xs text-slate-500">Centrado en la empatía y respeto incondicional.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-blue-600"><span className="material-symbols-outlined">videocam</span></div>
                  <div>
                    <h4 className="font-bold">Modalidad Híbrida</h4>
                    <p className="text-xs text-slate-500">Sesiones presenciales y online.</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 flex flex-wrap gap-2">
                {['Psicología Clínica', 'Cognitivo-Conductual', 'Mindfulness'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blue-600 py-24 text-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-3xl font-black">Lo que dicen nuestros pacientes</h2>
            <p className="opacity-80">Historias reales de superación y cambio</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sofía M.', text: 'Llegué con mucha ansiedad. La Dra. me dio herramientas para recuperar el control. Eternamente agradecida.', sub: 'Paciente desde 2022' },
              { name: 'Carlos R.', text: 'La terapia de pareja nos salvó. Aprendimos a escucharnos de verdad. El ambiente es acogedor.', sub: 'Terapia de Pareja' },
              { name: 'Ana P.', text: 'Un espacio seguro sin juicios. La modalidad online facilita mucho continuar mis sesiones.', sub: 'Terapia Online' }
            ].map((t, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 flex flex-col gap-6">
                <span className="material-symbols-outlined text-4xl opacity-40">format_quote</span>
                <p className="text-lg italic leading-relaxed flex-grow">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-white/20 overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${idx+10}`} className="w-full h-full object-cover" alt={t.name} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-[10px] opacity-70">{t.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-[800px] mx-auto px-4 md:px-10">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Preguntas Frecuentes</h2>
            <p className="text-slate-500">Resolvemos tus dudas antes de tu primera visita.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900">{faq.q}</span>
                  <span className={`material-symbols-outlined transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
                <div className={`px-6 overflow-hidden transition-all duration-300 ${openFaq === idx ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-blue-600 py-24 text-center">
        <div className="max-w-[800px] mx-auto px-4 md:px-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">¿Listo para dar el primer paso hoy?</h2>
          <p className="text-xl text-blue-100">No tienes que pasar por esto solo. Agenda tu cita y comienza tu camino hacia el bienestar.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="h-16 px-10 rounded-2xl bg-white text-blue-600 font-bold text-lg shadow-2xl hover:bg-slate-50 transition-all active:scale-95">
              Agendar Cita Ahora
            </button>
            <button className="h-16 px-10 rounded-2xl bg-blue-700 text-white font-bold text-lg flex items-center justify-center gap-3 hover:bg-blue-800 transition-all">
              <span className="material-symbols-outlined">call</span>
              555-0123
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
