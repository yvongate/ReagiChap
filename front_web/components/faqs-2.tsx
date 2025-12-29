'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQsTwo() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'Comment fonctionne Reagichap ?',
            answer: 'Reagichap est une extension Chrome qui analyse le contenu d\'un post LinkedIn et génère instantanément 3 commentaires professionnels. Il suffit de cliquer sur le bouton magique (icône orange) sur n\'importe quel post : l\'IA génère automatiquement 3 types de commentaires différents (Normal, Question et Punchy). Vous choisissez celui qui vous convient et vous pouvez le personnaliser avant de publier.',
        },
        {
            id: 'item-2',
            question: 'Les commentaires sont-ils vraiment indétectables ?',
            answer: 'Oui ! Reagichap utilise une IA avancée qui génère des commentaires 100% humains. Contrairement aux outils génériques, nous analysons le contexte du post, votre profil et le ton de la conversation pour créer des commentaires naturels et personnalisés. Personne ne pourra distinguer vos commentaires Reagichap d\'un commentaire écrit manuellement.',
        },
        {
            id: 'item-3',
            question: 'Combien de temps prend la génération d\'un commentaire ?',
            answer: 'En moyenne 3 secondes ! Reagichap analyse le post et génère un commentaire pertinent quasi-instantanément. Vous pouvez commenter 10-15 posts par jour en seulement 15 minutes, contre plusieurs heures si vous le faisiez manuellement.',
        },
        {
            id: 'item-4',
            question: 'Est-ce que Reagichap est gratuit ?',
            answer: 'Reagichap offre un forfait gratuit avec un nombre limité de commentaires par mois pour que vous puissiez tester l\'extension. Pour une utilisation illimitée et accéder à toutes les fonctionnalités premium, des forfaits payants abordables sont disponibles.',
        },
        {
            id: 'item-5',
            question: 'Vais-je vraiment développer mon réseau professionnel avec ça ?',
            answer: 'Absolument ! La clé du networking sur LinkedIn est la régularité et la qualité des interactions. Reagichap vous permet de commenter régulièrement des posts pertinents dans votre secteur, ce qui augmente votre visibilité auprès des recruteurs, mentors et professionnels influents. Nos utilisateurs rapportent 10x plus de visibilité sur leur profil et des connexions significatives avec des leaders de leur industrie.',
        },
        {
            id: 'item-6',
            question: 'Est-ce compatible avec tous les posts LinkedIn ?',
            answer: 'Oui, Reagichap fonctionne sur tous les types de posts LinkedIn : articles, vidéos, sondages, posts texte, etc. L\'extension analyse automatiquement le contenu et adapte le style de commentaire en fonction du contexte.',
        },
    ]

    return (
        <section className="py-16 md:py-24">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl text-slate-900">Questions Fréquentes</h2>
                    <p className="text-muted-foreground mt-4 text-balance">Tout ce que vous devez savoir sur Reagichap pour développer votre réseau LinkedIn efficacement</p>
                </div>

                <div className="mx-auto mt-12 max-w-xl">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-card w-full rounded-2xl border border-blue-100 px-8 py-3 shadow-sm">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dashed">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6 px-8">
                        Vous avez d'autres questions ? Contactez notre{' '}
                        <Link
                            href="https://wa.me/002250777021954"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 font-medium hover:underline">
                            équipe support
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}
