export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Politique de confidentialité - Reagichap</h1>

        <p className="text-gray-600 mb-8">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Informations collectées</h2>
          <p className="text-gray-700 mb-4">
            Reagichap collecte les informations suivantes via LinkedIn OAuth :
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Votre ID LinkedIn unique</li>
            <li>Votre adresse email</li>
            <li>Votre nom complet</li>
            <li>Votre photo de profil LinkedIn</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">2. Utilisation des données</h2>
          <p className="text-gray-700 mb-4">
            Vos données sont utilisées uniquement pour :
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Créer et gérer votre compte Reagichap</li>
            <li>Générer des commentaires LinkedIn personnalisés</li>
            <li>Gérer vos quotas d'utilisation (plan gratuit ou PRO)</li>
            <li>Améliorer notre service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Stockage des données</h2>
          <p className="text-gray-700 mb-4">
            Vos données sont stockées de manière sécurisée sur Supabase (PostgreSQL cloud)
            dans la région EU (Europe).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Partage des données</h2>
          <p className="text-gray-700 mb-4">
            Nous ne vendons ni ne partageons vos données personnelles avec des tiers.
            Vos informations LinkedIn restent confidentielles.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">5. Vos droits</h2>
          <p className="text-gray-700 mb-4">
            Conformément au RGPD, vous avez le droit de :
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Accéder à vos données personnelles</li>
            <li>Demander la suppression de votre compte</li>
            <li>Modifier vos informations</li>
            <li>Exporter vos données</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Cookies</h2>
          <p className="text-gray-700 mb-4">
            Reagichap utilise uniquement des cookies essentiels pour le fonctionnement
            de l'extension Chrome (stockage local du token d'authentification).
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Contact</h2>
          <p className="text-gray-700 mb-4">
            Pour toute question concernant cette politique de confidentialité ou vos données :
          </p>
          <p className="text-gray-700">
            Email : <a href="mailto:privacy@reagichap.com" className="text-blue-600 hover:underline">privacy@reagichap.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
