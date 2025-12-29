'use client'

import React from 'react'
import { Brain, ThumbsUp, MessageCircle, Smile } from 'lucide-react'
import { cn } from '@/lib/utils'

function StepCard({
  number,
  title,
  description,
  children,
}: {
  number: number
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="relative">
      <div className="mb-4 text-center">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white font-bold text-lg mb-2 shadow-lg shadow-orange-500/30">
          {number}
        </div>
        <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-1">
          {title}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
      <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-xl p-4 border border-zinc-200 dark:border-zinc-700">
        {children}
      </div>
    </div>
  )
}

export function LinkedInPostDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Étape 1: Voir le post */}
      <StepCard
        number={1}
        title="Trouvez un post intéressant"
        description="Cliquez sur Commenter pour répondre"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-3 flex items-start gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">John Doe</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">CEO at Tech • 2h</p>
            </div>
          </div>

          <div className="px-3 pb-2">
            <p className="text-sm text-zinc-800 dark:text-zinc-200">
              🚀 Excited to share our latest AI breakthrough! 3x improvement in engagement metrics.
            </p>
          </div>

          <div className="px-3 py-2 flex items-center justify-around border-t border-zinc-200 dark:border-zinc-800">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              <ThumbsUp className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">J'aime</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-100 dark:bg-orange-900/30 ring-2 ring-orange-400 transition-colors relative">
              <MessageCircle className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span className="text-xs font-medium text-orange-700 dark:text-orange-300">Commenter</span>
              <div className="absolute -right-1 -top-1 w-3 h-3 bg-orange-500 rounded-full animate-ping" />
            </button>
          </div>
        </div>
      </StepCard>

      {/* Étape 2: La barre de commentaire apparaît */}
      <StepCard
        number={2}
        title="Cliquez sur le bouton magique"
        description="Le bouton orange dans la barre"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden p-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
              U
            </div>
            <div className="flex-1 relative">
              <input
                placeholder="Ajouter un commentaire..."
                readOnly
                className="w-full px-3 py-2 pr-20 border border-zinc-300 dark:border-zinc-700 rounded-full text-xs bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center relative",
                    "bg-gradient-to-br from-orange-500 to-orange-600",
                    "shadow-lg shadow-orange-500/40 ring-2 ring-orange-400 ring-offset-1 dark:ring-offset-zinc-900 animate-pulse"
                  )}
                >
                  <Brain className="w-3 h-3 text-white" />
                  <div className="absolute -right-1 -top-1 w-3 h-3 bg-orange-500 rounded-full animate-ping" />
                </div>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400">
                  <Smile className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </StepCard>

      {/* Étape 3: Les suggestions apparaissent */}
      <StepCard
        number={3}
        title="3 commentaires générés"
        description="Normal, Question et Punchy"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden p-3">
          <div className="mb-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg p-3 border border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
              <span className="text-[10px] font-semibold uppercase tracking-wide text-orange-800 dark:text-orange-300">
                Suggestions IA
              </span>
            </div>

            <div className="space-y-1.5">
              {[
                { text: "Le passage sur les 6M dimensions, ça casse vraiment l'intuition...", type: "Normal" },
                { text: "Comment vous gérez ça dans des environnements legacy ?", type: "Question" },
                { text: "Game changer 🔥", type: "Punchy" }
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-2 bg-white dark:bg-zinc-900 border-2 border-orange-400 dark:border-orange-600 rounded-lg"
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-[9px] font-semibold text-orange-600 dark:text-orange-400">{item.type}</span>
                  </div>
                  <p className="text-[11px] text-zinc-800 dark:text-zinc-200 line-clamp-1">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
              U
            </div>
            <div className="flex-1 relative">
              <input
                placeholder="Ajouter un commentaire..."
                readOnly
                className="w-full px-3 py-2 pr-20 border border-zinc-300 dark:border-zinc-700 rounded-full text-xs bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center",
                    "bg-gradient-to-br from-orange-500 to-orange-600",
                    "shadow-lg shadow-orange-500/40 ring-2 ring-orange-400 ring-offset-1 dark:ring-offset-zinc-900 animate-pulse"
                  )}
                >
                  <Brain className="w-3 h-3 text-white" />
                </div>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400">
                  <Smile className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </StepCard>

      {/* Étape 4: Sélectionner et commenter */}
      <StepCard
        number={4}
        title="Choisissez et publiez"
        description="Personnalisez si besoin"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden p-3">
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
              U
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="p-3 border-2 border-green-500 dark:border-green-600 rounded-lg bg-green-50 dark:bg-green-950/20 mb-2">
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    Le passage sur les 6M dimensions, ça casse vraiment l'intuition. Curieux de voir les retours terrain. Comment vous l'avez intégré dans vos processus actuels ?
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-full transition-colors">
                    Commenter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StepCard>
    </div>
  )
}
