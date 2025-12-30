export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Conditions d'utilisation - Reagichap</h1>

        <p className="text-gray-600 mb-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Acceptation des conditions</h2>
          <p className="text-gray-700 mb-4">
            En utilisant Reagichap, vous acceptez d'être lié par ces conditions d'utilisation.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Description du service</h2>
          <p className="text-gray-700 mb-4">
            Reagichap est une extension Chrome qui génère des commentaires LinkedIn
            intelligents à l'aide de l'intelligence artificielle.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Quotas d'utilisation</h2>
          <p className="text-gray-700 mb-4">Plan gratuit :</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
            <li>10 commentaires générés par mois</li>
            <li>10 régénérations par mois</li>
          </ul>
          <p className="text-gray-700 mb-4">Plan PRO :</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>1000 commentaires générés par mois</li>
            <li>1000 régénérations par mois</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Utilisation acceptable</h2>
          <p className="text-gray-700 mb-4">Vous vous engagez à :</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Utiliser Reagichap de manière éthique sur LinkedIn</li>
            <li>Ne pas créer plusieurs comptes pour contourner les quotas</li>
            <li>Personnaliser les commentaires générés avant de les publier</li>
            <li>Respecter les conditions d'utilisation de LinkedIn</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Limitation de responsabilité</h2>
          <p className="text-gray-700 mb-4">
            Reagichap est fourni "tel quel". Nous ne garantissons pas que les commentaires
            générés seront toujours pertinents ou appropriés. L'utilisateur est responsable
            du contenu qu'il publie sur LinkedIn.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Modifications</h2>
          <p className="text-gray-700 mb-4">
            Nous nous réservons le droit de modifier ces conditions à tout moment.
            Les modifications prendront effet dès leur publication.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Contact</h2>
          <p className="text-gray-700">
            Email : <a href="mailto:Kouahoyvonmail@gmail.com" className="text-blue-600 hover:underline">Kouahoyvonmail@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
