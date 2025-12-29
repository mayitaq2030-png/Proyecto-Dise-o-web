
import React, { useState } from 'react';
import { AppTab } from '../types';

interface TeamProps {
  onNavigate: (tab: AppTab) => void;
}

const Team: React.FC<TeamProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState('Todos');

  const specialists = [
    { name: 'Dra. Ana López', role: 'Psicología Clínica', exp: 12, desc: 'Especialista en terapia cognitivo-conductual con enfoque en ansiedad y depresión.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJbaAMg1Ot1rE8bstufqii5HBkPKU7Wz8E-kj2rOIZoOq70QTlKp2eWxb_BediFuM0GstpIzjbjdCSDVLPDT_q5Dp8VSj-Fom5TnY2bMU4ygxscOmMcd3kmG5h1Q-BaLP3BDMG35WRYc_Qfu9BZXCx5FAhbP_Rzs7M2A_K51PVf51ii8nhxZ_QmPEi6S9vkQw7z4cQJxe1DagBfovi6R1I9VVbVa_G8FWXakdeAhlyE6gqdXF9b4KKic7zF-3-PIMKjt5-0u77pQs', icon: 'verified' },
    { name: 'Dr. Carlos Ruiz', role: 'Psiquiatría', exp: 18, desc: 'Experto en diagnóstico y tratamiento farmacológico de trastornos del estado de ánimo.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0CceMlhSM-dYNHnr6yFrXNDyBpKi-bPlt3ZcnWn_YJ7HbtXN6r1jxll5sVgfWTUEYhM9jGZDiU2eHK_tAyB-mHVVpUBTmAqYxh8AHK-EMx1apJXSbOM00hS4lPKd_q6b8VNEirwoTI3QZzWn3KQpt30plAAZAg0aNdqfMsVRvwxH-G699yOH3w_tlw1xos21ZUEhC5wH_wK1Q45iEn-wOQVJ5vdz4lLvOxXzV7_Q9yIDwF4kClvPggwDOONzrd_5UN6vBF2lpYSI', icon: 'medical_services' },
    { name: 'Lic. María González', role: 'Terapia de Pareja', exp: 8, desc: 'Dedicada a fortalecer los vínculos afectivos y mejorar la comunicación. Método Gottman.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMvGVXRF5YhKC-RA54_dK0U3r4X3-5VH_z1ziAxiODglIMn20H41CJRaR8dxjqcPpUPBphN3n7aCepRXPSEFlLBOe1hjc-USyZ6QXjVcqXP5pnD5xGs6U-Uy-5oAHleWbS_VUt7RrK8aaKZRXrILHC3_bwkc9tk37M7XAScrQ8jKQ4POQKnmClr1Twsc9bU04hh8UR4tdx5nwoU6xi4b9dLRbg_cr2j0CWWI6iYFvZM_cNPH8eaxXg2CfX1abPUnKl58eCyFSToC0', icon: 'diversity_3' },
    { name: 'Dr. Pedro Sánchez', role: 'Psicología Infantil', exp: 15, desc: 'Especializado en desarrollo emocional de niños y adolescentes. Enfoque lúdico.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqkuHkGqYgIAU4iCCfD7Rm2TmLlyd_prJ0QFZy2d2-1ibSEIRHVA8nrb-6Dr3bq8Ksf0-H6hUtnckTeqdngqAd0oXVbKNKe4XBC4Zjg4mjqv2QKk9G_6gxxhOGLXKlzoT__33wgSeoPe01u0bNpoWVESpWWJzEDKM22LoWvSyVq6YGhm3s3MkKKljnPsk6wyu1ustLUvBPL1Oa8SaMVCSdGcy-iE9222nGgpKLuD2Q4ODEdKABjN7oTw-F85UzrpHsVXOzBR0K_LQ', icon: 'child_care' },
    { name: 'Lic. Elena Torres', role: 'Mindfulness & Estrés', exp: 6, desc: 'Combina psicología tradicional con técnicas de atención plena para reducir el estrés laboral.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkChlywy8vOdpesEEMdNrX8deFd45lG8L9MnRJyMJKS6G8PDTNwvg2ZzYYpVuTWFHOgXLVaWzk1k2ozkg378-jNyzhNn20oIhx4XgLLrULjJxEJhNhi4DlqJ6GS0CXu4D0os3CED8BGwGjMFTwway_latGMHJfLFrIFTyZBlLTUrclx9dckIjldiufmXAX3Nhal7zniZNKFunnOrlMI2b5saXLvmN0Yi-ullCtzBWuDIo8Ucz02aminpfw3axIdU-AkixNir7PoPk', icon: 'self_improvement' },
    { name: 'Dr. Roberto Gómez', role: 'Neuropsicología', exp: 20, desc: 'Especialista en evaluación y rehabilitación cognitiva tras daño cerebral o deterioro.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_yZc2_36-fcbBEYBgpHorjUuojmM6EzzRdKVICY7yj1KAT3h1jkz9TNhXu8I6qp0GVC_R3ZpfCaKa0h6eO4iA-Af4QZE9xZl5zWUyA8x8hnW8W10gyAIWSC8ahsydXzhHvi-BHTGwCDoLK9stfKtrz43EFD8wXcAKjy4oNB_8b2vuitXtHSwTWcnOC0jhunEMf-Rvk32cExWgWI-5cursNK1h1pxwaoHIWe-kaHjvNO555XtsRArEzmtMvNPL-0Yc7_ORqHvrz6s', icon: 'psychology_alt' }
  ];

  const categories = ['Todos', 'Psicología Clínica', 'Psiquiatría', 'Terapia de Pareja', 'Psicología Infantil', 'Neuropsicología'];

  const filtered = filter === 'Todos' ? specialists : specialists.filter(s => s.role === filter || (filter === 'Neuropsicología' && s.role === 'Neuropsicología'));

  return (
    <div className="animate-in slide-in-from-right duration-700">
      {/* Team Hero */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="relative rounded-3xl overflow-hidden h-[400px] flex items-center justify-center">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeL5tdXXsSPaofxAGeiH_MXGezAXH1Fyt_WX81g0uz22naWMKB4XOgwjiwOf8HdojDJNUe4ld3HXzBEMF8MNdfDCOpiolXJWOXnoJmMrvqQngMEqEcsYsf789nKO3e9-CXdxKgkagxffeGZKsLTq49CoRh-lS8awVEGFeDnRZBJpBXwrNa74gYo4hs8Mn66E_6-jrBF_kXubN1ubisSUrAvNVtowecSNgEnWRBQZQnyN4cCLST16g0P5rviK5eDOb9J51KtYfayk8"
              className="absolute inset-0 w-full h-full object-cover brightness-[40%] grayscale-[30%]"
              alt="Equipo médico"
            />
            <div className="relative z-10 text-center text-white px-4 max-w-[800px] space-y-6">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Conozca a los especialistas dedicados a su bienestar</h1>
              <p className="text-xl opacity-90 leading-relaxed font-medium">Un equipo multidisciplinario de psicólogos y psiquiatras listos para escucharle y guiarle en su proceso personal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="bg-white py-10 sticky top-[64px] z-30 border-b border-slate-100 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <h3 className="font-bold text-slate-800 mb-6">Filtrar por especialidad</h3>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`h-10 px-6 rounded-full font-bold text-sm transition-all whitespace-nowrap ${
                  filter === cat ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((s, idx) => (
              <div key={idx} className="group flex flex-col rounded-3xl border border-slate-100 bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
                <div className="h-64 overflow-hidden relative">
                  <img src={s.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={s.name} />
                  <div className="absolute -bottom-6 right-6 size-12 rounded-full bg-white shadow-xl flex items-center justify-center text-blue-600 z-10 border border-slate-50">
                    <span className="material-symbols-outlined text-2xl">{s.icon}</span>
                  </div>
                </div>
                <div className="p-8 pt-10 space-y-4 flex-grow flex flex-col">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{s.name}</h3>
                    <p className="text-blue-600 font-bold text-sm uppercase tracking-wide">{s.role}</p>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed flex-grow">{s.desc}</p>
                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{s.exp} años exp.</span>
                    <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                      Ver Perfil <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10 text-center">
          <div className="max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-4xl font-black text-slate-900">Por qué confiar en nuestro equipo</h2>
            <p className="text-slate-500 text-lg">Seleccionamos a nuestros profesionales no solo por su excelencia académica, sino por su calidad humana.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Certificados y Colegiados', desc: 'Todos nuestros profesionales cuentan con licencias activas y formación continua.', icon: 'verified_user' },
              { title: 'Empatía Absoluta', desc: 'Creamos un espacio seguro libre de juicios donde usted es lo más importante.', icon: 'favorite' },
              { title: 'Trabajo Colaborativo', desc: 'Analizamos casos complejos en equipo para ofrecer la mejor perspectiva clínica.', icon: 'groups' }
            ].map((v, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm space-y-6">
                <div className="size-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-4xl">{v.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special CTA */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4 md:px-10">
          <div className="bg-blue-600 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
            <div className="absolute top-0 right-0 size-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10 max-w-2xl space-y-4">
              <h2 className="text-3xl md:text-4xl font-black leading-tight">¿No estás seguro con quién acudir?</h2>
              <p className="text-lg opacity-90 font-medium">Contáctanos para una breve orientación inicial. Te ayudaremos a encontrar al especialista que mejor se adapte a tus necesidades.</p>
            </div>
            <button className="relative z-10 h-16 px-10 rounded-2xl bg-white text-blue-600 font-bold text-lg hover:bg-slate-50 transition-all shadow-2xl active:scale-95 whitespace-nowrap">
              Contactar ahora
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
