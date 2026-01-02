'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [duration, setDuration] = useState(6);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [influencers, setInfluencers] = useState<any[]>([]);

  const ADMIN_PASSWORD = 'yvonlebg est le meilleur'; // Simple password

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      loadInfluencers();
    } else {
      setMessage('❌ Mot de passe incorrect');
    }
  };

  const loadInfluencers = async () => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://reagichap-backend.onrender.com';
      const response = await fetch(`${backendUrl}/admin/influencers`, {
        headers: {
          'x-admin-secret': 'reagichap-admin-2025',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setInfluencers(data);
      }
    } catch (error) {
      console.error('Erreur chargement influencers:', error);
    }
  };

  const handleGrantInfluencer = async () => {
    if (!email) {
      setMessage('⚠️ Email requis');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://reagichap-backend.onrender.com';

      const response = await fetch(`${backendUrl}/admin/grant-influencer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-secret': 'reagichap-admin-2025',
        },
        body: JSON.stringify({
          email,
          duration: parseInt(duration.toString()),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ ${data.message}`);
        setEmail('');
        loadInfluencers(); // Recharger la liste
      } else {
        setMessage(`❌ ${data.message || 'Erreur'}`);
      }
    } catch (error) {
      console.error('Erreur:', error);
      setMessage('❌ Erreur lors de l\'activation');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Reagichap</CardTitle>
            <CardDescription>Connexion administrateur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            />
            <Button onClick={handleLogin} className="w-full">
              Se connecter
            </Button>
            {message && (
              <p className="text-sm text-red-600">{message}</p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Panel Admin - Influenceurs
          </h1>
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="bg-white"
          >
            Se déconnecter
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulaire d'activation */}
          <Card>
            <CardHeader>
              <CardTitle>Activer un Influenceur</CardTitle>
              <CardDescription>
                Accorder 32 commentaires/jour + 1000/mois pendant une durée limitée
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email de l'influenceur
                </label>
                <Input
                  type="email"
                  placeholder="influenceur@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Durée (mois)
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value={1}>1 mois</option>
                  <option value={3}>3 mois</option>
                  <option value={6}>6 mois</option>
                  <option value={12}>12 mois</option>
                </select>
              </div>

              <Button
                onClick={handleGrantInfluencer}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600"
              >
                {loading ? 'Activation...' : 'Activer l\'influenceur'}
              </Button>

              {message && (
                <div className={`p-3 rounded-md ${message.startsWith('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {message}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Liste des influenceurs */}
          <Card>
            <CardHeader>
              <CardTitle>Influenceurs Actifs</CardTitle>
              <CardDescription>
                {influencers.length} influenceur{influencers.length > 1 ? 's' : ''}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {influencers.length === 0 ? (
                <p className="text-gray-500 text-sm">Aucun influenceur actif</p>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {influencers.map((inf, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${inf.isExpired ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-sm">{inf.name || inf.email}</p>
                          <p className="text-xs text-gray-600">{inf.email}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${inf.isExpired ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                          {inf.isExpired ? 'Expiré' : 'Actif'}
                        </span>
                      </div>
                      <div className="mt-2 text-xs text-gray-600">
                        <p>Expire le: {new Date(inf.expiresAt).toLocaleDateString('fr-FR')}</p>
                        <p>Quotas aujourd'hui: {inf.dailyCommentsUsed}/{inf.dailyCommentsQuota} commentaires</p>
                        <p>Quotas ce mois: {inf.monthlyCommentsUsed}/{inf.monthlyCommentsQuota} commentaires</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>ℹ️ Comment ça marche ?</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>1️⃣ L'influenceur s'inscrit normalement sur Reagichap (plan beta)</li>
              <li>2️⃣ Il te donne son email LinkedIn</li>
              <li>3️⃣ Tu saisis son email ici et choisis la durée</li>
              <li>4️⃣ Il passe automatiquement à 32 commentaires/jour + 1000/mois</li>
              <li>5️⃣ Après expiration, il retourne automatiquement au plan beta (10/jour, 300/mois)</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
