'use client'

import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Example() {
  return (
    <section className="w-full py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <div className="text-center max-w-3xl mx-auto mb-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
          Chaque commentaire crée une opportunité
        </h1>
        <p className="text-lg text-slate-600">
          Reagichap vous aide à construire votre réseau professionnel, une interaction à la fois
        </p>
      </div>

      {/* 3 Feature Columns - Design original en colonnes avec timeline */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid md:grid-cols-3 gap-8">

          {/* Feature 1 - Commentaires 100% humains */}
          <div className="group relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-blue-300 to-transparent rounded-full"></div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-100 hover:border-blue-200">
              <div className="mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 18V5"></path>
                    <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
                    <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"></path>
                    <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"></path>
                    <path d="M18 18a4 4 0 0 0 2-7.464"></path>
                    <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"></path>
                    <path d="M6 18a4 4 0 0 1-2-7.464"></path>
                    <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Commentaires Authentiques</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Créez de vraies connexions. Des commentaires humains qui attirent l'attention des recruteurs et professionnels de votre secteur.
                </p>
              </div>

              {/* Visual Example */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border-2 border-blue-200 mb-6">
                <div className="flex items-start gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-slate-800 mb-1">Sophie Martin</div>
                    <div className="text-xs text-slate-700 leading-relaxed">
                      Le passage sur les 6M dimensions, ça casse vraiment l'intuition. Curieux de voir les retours terrain.
                    </div>
                  </div>
                </div>
              </div>

              {/* Pain Point vs Solution */}
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="4">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </div>
                  <span className="text-slate-600">Commentaires robots = zéro crédibilité</span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-slate-800 font-medium">Construisez votre marque personnelle</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 - Génération instantanée */}
          <div className="group relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-green-400 via-green-200 to-transparent rounded-full"></div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-100 hover:border-green-200">
              <div className="mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Restez Visible</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Commentez régulièrement sans y passer des heures. Développez votre présence professionnelle efficacement.
                </p>
              </div>

              {/* Visual Example */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 flex flex-col items-center gap-3">
                <button className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 18V5"></path>
                    <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
                    <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"></path>
                    <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"></path>
                    <path d="M18 18a4 4 0 0 0 2-7.464"></path>
                    <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"></path>
                    <path d="M6 18a4 4 0 0 1-2-7.464"></path>
                    <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"></path>
                  </svg>
                </button>
                <div className="flex items-center gap-2 text-green-600">
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  <span className="text-xs font-medium">Génération...</span>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">3s</div>
                  <div className="text-xs text-slate-600">en moyenne</div>
                </div>
              </div>

              {/* Pain Point vs Solution */}
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="4">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </div>
                  <span className="text-slate-600">Invisible = pas d'opportunités</span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-slate-800 font-medium">Visible = recruteurs, mentors, opportunités</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3 - Engagement garanti */}
          <div className="group relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-slate-300 via-slate-100 to-transparent rounded-full"></div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-100 hover:border-slate-200">
              <div className="mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center mb-4 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    <line x1="9" y1="10" x2="15" y2="10"></line>
                    <line x1="12" y1="7" x2="12" y2="13"></line>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Créez des Relations</h3>
                <p className="text-sm text-slate-600 mb-6">
                  Des commentaires qui démarrent des conversations. Chaque interaction peut devenir une opportunité de carrière.
                </p>
              </div>

              {/* Visual Example */}
              <div className="space-y-3 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 border border-blue-200">
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-400 flex-shrink-0"></div>
                    <div className="text-xs text-slate-700">Super post! Curieux de voir les retours terrain.</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-6">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                  </svg>
                  <div className="text-xs text-blue-600 font-medium">Invite à répondre</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-3 border border-green-200">
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-green-400 flex-shrink-0"></div>
                    <div className="text-xs text-slate-700">Nos tests confirment! On a mesuré...</div>
                  </div>
                </div>
              </div>

              {/* Pain Point vs Solution */}
              <div className="space-y-3">
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="4">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </div>
                  <span className="text-slate-600">Commentaires génériques = ignorés</span>
                </div>
                <div className="flex items-start gap-2 text-xs">
                  <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-slate-800 font-medium">Conversations → Connexions → Opportunités</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">3 types</div>
              <div className="text-sm opacity-90">De commentaires selon vos besoins</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10x</div>
              <div className="text-sm opacity-90">Plus de visibilité sur votre profil</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15min</div>
              <div className="text-sm opacity-90">Par jour pour rester actif</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
