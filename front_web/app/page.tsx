import { HeroSection } from "@/components/hero-section-1";
import { CardStack } from "@/components/ui/card-stack";
import { LinkedInPostDemo } from "@/components/linkedin-post-demo";
import FeatureSections from "@/components/feature-sections";
import Pricing from "@/components/pricing";
import FAQsTwo from "@/components/faqs-2";
import FooterSection from "@/components/footer";

export default function Home() {
  const linkedInComments = [
    {
      id: 1,
      name: "Sophie Martin",
      designation: "Business Developer",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              SM
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Sophie Martin</div>
              <div className="text-xs text-slate-500">Business Developer</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Le passage sur les 6M dimensions, ça casse vraiment l'intuition. Curieux de voir les retours terrain.
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            5 réactions • 2 réponses
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-blue-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-blue-700 font-medium">Reagichap - Normal</span>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      name: "Thomas Dubois",
      designation: "Consultant en Stratégie",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              TD
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Thomas Dubois</div>
              <div className="text-xs text-slate-500">Consultant en Stratégie</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Super insights ! Comment vous gérez ça concrètement dans des environnements avec beaucoup de legacy code ?
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            8 réactions • 3 réponses
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-green-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-green-700 font-medium">Reagichap - Question</span>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      name: "Marie Laurent",
      designation: "Chef de Projet Digital",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              ML
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Marie Laurent</div>
              <div className="text-xs text-slate-500">Chef de Projet Digital</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed font-semibold">
            Game changer 🔥
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            12 réactions • 1 réponse
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-slate-700 font-medium">Reagichap - Punchy</span>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      name: "Alexandre Chen",
      designation: "UX Designer",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              AC
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Alexandre Chen</div>
              <div className="text-xs text-slate-500">UX Designer</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Le parallèle avec l'expérience utilisateur est fascinant. La simplicité apparente masque souvent une complexité énorme. À voir comment ça se traduit en production.
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            6 réactions • 2 réponses
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-blue-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-blue-700 font-medium">Reagichap - Normal</span>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      name: "Léa Bennis",
      designation: "Data Scientist",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-red-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              LB
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Léa Bennis</div>
              <div className="text-xs text-slate-500">Data Scientist</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            Intéressant ! Vous utilisez quelle approche pour gérer l'explosion dimensionnelle ? PCA, t-SNE ou autre chose ?
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            9 réactions • 4 réponses
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-green-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-green-700 font-medium">Reagichap - Question</span>
          </div>
        </div>
      ),
    },
    {
      id: 6,
      name: "Karim Meziane",
      designation: "Product Owner",
      content: (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 h-full flex flex-col">
          {/* Header LinkedIn style */}
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              KM
            </div>
            <div className="flex-1">
              <div className="font-semibold text-slate-800">Karim Meziane</div>
              <div className="text-xs text-slate-500">Product Owner</div>
            </div>
          </div>

          {/* Comment */}
          <div className="flex-1 mb-4">
          <p className="text-sm text-slate-700 leading-relaxed font-semibold">
            Exactement ce qu'on cherchait ! 💯
          </p>
          </div>

          {/* Engagement */}
          <div className="text-xs text-slate-500 mb-3 pb-3 border-b border-slate-100">
            15 réactions • 2 réponses
          </div>

          {/* Generated Badge */}
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M12 18V5"></path>
                <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
              </svg>
            </div>
            <span className="text-xs text-slate-700 font-medium">Reagichap - Punchy</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Card Stack Section */}
      <section className="py-20 bg-gradient-to-b from-background to-orange-50/20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Vous voyez tous ces commentaires sur LinkedIn ?
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Tellement humains, professionnels et engageants... La plupart du temps, ils sont générés par Reagichap.
              <span className="block mt-2 text-orange-600 font-medium">Et personne ne peut faire la différence.</span>
            </p>
          </div>

          <div className="flex justify-center items-center">
            <CardStack items={linkedInComments} />
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-600 text-sm max-w-2xl mx-auto">
              Ces commentaires créent de vraies connexions professionnelles et développent votre réseau.
              Chaque commentaire est une opportunité de vous faire remarquer par des recruteurs, des mentors ou des futurs collaborateurs.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Types de Commentaires Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              3 types de commentaires générés automatiquement
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Un seul clic sur <span className="text-orange-600 font-semibold">le bouton magique</span>, et Reagichap génère 3 commentaires adaptés à différents objectifs de networking
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Type 1: Normal */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">N</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Normal</h3>
                <p className="text-sm text-slate-600">Commentaires réfléchis et professionnels</p>
              </div>
              <div className="bg-white rounded-xl p-4 mb-4 text-sm text-slate-700 italic">
                "Le passage sur les 6M dimensions, ça casse vraiment l'intuition. Curieux de voir les retours terrain."
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Idéal pour:</strong> Se faire remarquer par des experts du secteur</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Networking:</strong> Démontre votre compréhension du sujet</span>
                </div>
              </div>
            </div>

            {/* Type 2: Question */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 border-2 border-green-200 hover:shadow-xl transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">Q</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Question</h3>
                <p className="text-sm text-slate-600">Engagez la conversation directement</p>
              </div>
              <div className="bg-white rounded-xl p-4 mb-4 text-sm text-slate-700 italic">
                "Super insights ! Comment vous gérez ça dans des environnements avec beaucoup de legacy code ?"
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Idéal pour:</strong> Créer des échanges avec des mentors potentiels</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Networking:</strong> Maximise les chances de réponse</span>
                </div>
              </div>
            </div>

            {/* Type 3: Punchy */}
            <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-3xl p-8 border-2 border-slate-200 hover:shadow-xl transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-500 to-gray-500 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">P</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Punchy</h3>
                <p className="text-sm text-slate-600">Courts et percutants</p>
              </div>
              <div className="bg-white rounded-xl p-4 mb-4 text-sm text-slate-700 italic font-bold">
                "Game changer 🔥"
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Idéal pour:</strong> Montrer votre soutien rapidement</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-slate-600"><strong>Networking:</strong> Rester visible avec peu d'effort</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LinkedIn Demo Section */}
      <section id="comment-ca-marche" className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez en 4 étapes simples comment Reagichap vous aide à générer
              des commentaires LinkedIn professionnels et engageants en quelques secondes.
            </p>
          </div>

          <LinkedInPostDemo />
        </div>
      </section>

      {/* Feature Sections */}
      <section id="features" className="bg-background">
        <FeatureSections />
      </section>

      {/* Pricing Section */}
      <div id="pricing">
        <Pricing />
      </div>

      {/* FAQs Section */}
      <div id="faq">
        <FAQsTwo />
      </div>

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
