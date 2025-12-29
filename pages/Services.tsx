
import React, { useState } from 'react';
import { AppTab } from '../types';

interface ServicesProps {
  onNavigate: (tab: AppTab) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState('Todos');

  const categories = ['Todos', 'Adultos', 'Parejas', 'Niños y Adolescentes', 'Evaluaciones'];

  const allServices = [
    { title: 'Terapia Individual', cat: 'Adultos', desc: 'Un espacio confidencial para explorar tus pensamientos y emociones. Ideal para ansiedad o depresión.', icon: 'person', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkzHBEKWygFxbCsMPhaUvPV45bwx_qjqqaJnIBjkYxmZIskd77bhLx9mRrRWa7BVmkZta2v0XPdBUd0-mU2sIp0Oz1O6mn1H7vLZfcK8D3vtKrII30-SZ2cr8gVr9zGxWbaIMVOR9Hhj2EughYLA8U4JLwCOjYe2g2uWpX9ZgEyFvoqw2BH9LZsor6_kIoeb-H4l7l57_rJ80IATfhIjSZLRw7DCOxYSAFbt5Qk9FDnjjOkM_k1ZpnZJVqljIHlNl90iFyWqZl_jA' },
    { title: 'Terapia de Pareja', cat: 'Parejas', desc: 'Herramientas efectivas para mejorar la comunicación, resolver conflictos y fortalecer el vínculo.', icon: 'diversity_3', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbB2hzOd15db_29VhlITsHUdIyprRkuZhcRfELFxZoTzQRFNZJtyrBb-Cu0khp8TWxXcmLeiVF6DbrbP2tOLLQctFw1yH6NMsgjvHu_m03lj-ydQ1mg_E13C5fu377LuHZdkGkEdejMO4LdaN_26AePVQvzO7PUccNcukt18qtqpf8SV-oLRBy8NTJQcqx1HzZFWmYlKQSisA7n62u-TWCTSUpFK9kSKhccKHg3y5OOQ3yHWBB49mPsa-_DOsEqQxGmwfBFD4RC5A' },
    { title: 'Infanto-Juvenil', cat: 'Niños y Adolescentes', desc: 'Atención especializada para niños. Abordamos problemas de conducta, aprendizaje y gestión emocional.', icon: 'child_care', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKx2to9N2uffI1BT344kTLr6gc1tgpUFRZ0sbrVU9UIXx1GAY009CrxozCTP0O0zqdCYWRY4HUlcxPyVTjZZv22CIMS9DxRdXjgGBIt3Wxj5CtNiiakLDrXVH6ZCOsvJ7xSK1DIx9jFJyMSdw9Ss4uf1l_hYLehCiji02yhKTnuQsLQlXbH1659oDyUFf0z8U0QgtHxSURLOv-kJ76VpEpGUB3rPDvz1zNZDfmG3hHxOKEdwoO7r9R0xNyANVrYa0BoEnHwKrNKs0' },
    { title: 'Evaluaciones', cat: 'Evaluaciones', desc: 'Pruebas psicométricas y diagnósticos clínicos precisos para orientar el tratamiento adecuado.', icon: 'assignment', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCACsL7qrA8Ek7JEaXFwhsaS2oBrNuFQNTDYHnNEgez0bEQxK06H3EjvApRB60S9X64sg1fmnkvhQfQ7Pi9f0XdJIUVi6zxtMLMznt9h25N8YPO7w3zZj2hYiXqZhoDuzWiVyCEeaEFMQBaJqsqZdxqLxtZ37-4p2X5MHZ8liqCtg1zVfWerpGhF_3a5PXiIVAlbKtjFEnyBau60JotC9HF-ZEwn_MYEmMtLbzTlpHJu4f8jQzP8LtaHA1MDRpwETVuQkdTkFBUN4w' },
    { title: 'Terapia Grupal', cat: 'Adultos', desc: 'Encuentra apoyo en comunidad. Grupos temáticos guiados por expertos en diversos temas sociales.', icon: 'groups', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDxvsF6tE1jY-TyZzh-uIQ5ZZ5lfLsh8iS2ycSaGmUpDDZ1kfVarKbY3hj72VXhTA5E-Sa4LbAFIkab3c4JbRitY-kMDG59qTfP8H70FLJ0w2Bfexmk7ypon-ScZI2tuxGby4zKgPzSgvRg3tW8aPA6E5tRGenvtViAAWYqqPPGHJnun0zGhutBlYZH3im-kIJtqA1pzhaDsjyeD2AHCpEUZ5ztJ8FFr_ZWmvkLXxKO0356i6M2suKRzzjPfHdBeaGaEB0GcvUL_U' },
    { title: 'Consulta Online', cat: 'Adultos', desc: 'La misma calidad de atención desde la comodidad de tu hogar. Plataforma segura y confidencial.', icon: 'videocam', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFap2NP-IGSMurlLn0GZ_OzhgPY0bG3evrXlLDruJbvEP7gHHYPDNOnkh5WxxDfEpTwSThWMOxO1-I_8vpxnBtyvOXSNnHYG8pS8o1-IEDgcO4CdFzDBwJdl1iKS4CWZGgC9uZyLzbvci6ci9nBcDdZTHYeL7l0u4zbUUFdwJwUMagUPIGwI4UpkR2jRaW3wHlgeVWUaog9Lsw4EEZS_aUHjW6WeA-kCBDQfSYwplbK48luM0lVhr4T4k2O0RPuduSR5Yt_MKDVAk' }
  ];

  const filtered = filter === 'Todos' ? allServices : allServices.filter(s => s.cat === filter);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Salud mental integral para cada etapa de tu vida</h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-xl">
              Descubre nuestros enfoques terapéuticos diseñados para ayudarte a recuperar el equilibrio. Ofrecemos espacios seguros, confidenciales y profesionales.
            </p>
            <div className="flex gap-4">
              <button className="h-14 px-10 rounded-2xl bg-blue-600 text-white font-bold shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all">Agendar Consulta</button>
              <button onClick={() => onNavigate(AppTab.TEAM)} className="h-14 px-10 rounded-2xl bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 transition-all">Ver Especialistas</button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJg_btxMR4y8SVVz5wSsaW-lnlWLOA_EIbzvPPiwwvKILWX9ZgQpYOqLN7BgbU0shZzgcNDEQwVaGzgchxLSNyCsDiikwRkuynRC5iarZ8t5UYT7wC9mFZ-E5NQupqJ3Gi52uJJ4IVD9jQbmwpZ2aZsnpbpMWwnrvI7k5q0i6PNgLFTbx77N_1DkfVTx2ELwnRWrbdiU7sLRwiKki6XP3-7cHP2_Z751XIw4Yk324eU0wwk48_0g2XPxHrdkP4O9Fi6LSwDDQmgEE"
                className="w-full h-full object-cover"
                alt="Consultorio tranquilo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-slate-50 py-10 sticky top-[64px] z-30 shadow-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 min-w-max pb-2 md:pb-0">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`h-10 px-6 rounded-full font-bold text-sm transition-all whitespace-nowrap ${
                  filter === cat ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((s, idx) => (
              <div key={idx} className="group flex flex-col rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="h-56 relative overflow-hidden">
                  <img src={s.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={s.title} />
                  <div className="absolute top-4 right-4 size-10 rounded-full bg-white/90 flex items-center justify-center text-blue-600 shadow-lg backdrop-blur-sm">
                    <span className="material-symbols-outlined">{s.icon}</span>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-grow flex flex-col">
                  <h3 className="text-2xl font-black text-slate-900">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">{s.desc}</p>
                  <button className="pt-4 flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all">
                    Más información <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefit Banner */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1 space-y-10">
            <h2 className="text-4xl font-black text-slate-900 leading-tight">¿Por qué elegir MenteSana?</h2>
            <div className="space-y-8">
              {[
                { title: 'Enfoque Basado en Evidencia', desc: 'Técnicas validadas científicamente para asegurar resultados.', icon: 'psychology' },
                { title: 'Confidencialidad Absoluta', desc: 'Cumplimos con los más altos estándares éticos y legales.', icon: 'security' },
                { title: 'Trato Humano y Empático', desc: 'Te acompañamos con calidez en cada paso del proceso.', icon: 'favorite' }
              ].map((b, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="size-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-3xl">{b.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-slate-900 mb-2">{b.title}</h4>
                    <p className="text-slate-500 leading-relaxed text-sm">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-square w-full rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYNE3R2HqXwNimKYrXxQNgi5mlm5tTjm4bLkLfT9QVGnAF0oZCT5sks3ccuUkkqWxfO0YM5Yue8INBpbtEchJfGm8WVSfDz7P3b37daTL10GtVsKXszB4C2bBoGU99lX6iYKMUnEdCB0T8wTHMmpNoB2vvgMReqQW-eaTYh8u-hhstJCxetpMCyJBsRQfPF_u522e79AEoM6LSQkg_qPDObPCmP78DwqcxwS_aZzTSXPXFtDfWfw9Fz2TKivCWuDnC4DtU2ex1YGI" 
                className="w-full h-full object-cover" 
                alt="Zen"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl z-20 border border-slate-100 hidden md:block">
              <p className="text-4xl font-black text-blue-600">500+</p>
              <p className="font-bold text-slate-700">Pacientes recuperados</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
