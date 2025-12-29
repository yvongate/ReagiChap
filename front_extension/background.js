console.log('🔧 Background script loaded');

const BACKEND_URL = 'http://localhost:3000';

// Écouter les messages du content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('📨 Message reçu:', request);

  if (request.action === 'generateComments') {
    // Faire l'appel au backend (pas de CSP ici !)
    fetch(`${BACKEND_URL}/api/comments/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        postContent: request.postContent,
        isRegeneration: request.isRegeneration || false
      }),
    })
      .then(async response => {
        console.log('📡 Réponse backend:', response.status);

        // Si erreur de quota (403)
        if (response.status === 403) {
          const errorData = await response.json();
          console.error('⛔ Quota atteint:', errorData);
          sendResponse({
            error: errorData.message || 'Quota atteint',
            quotaExceeded: true,
            quotaType: errorData.type,
            quota: errorData.quota,
          });
          return;
        }

        if (!response.ok) {
          throw new Error(`Backend error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        if (!data) return; // Si quota exceeded, data est undefined

        console.log('✅ Suggestions générées:', data.suggestions.length);
        console.log('📊 Quota restant:', data.quota);
        sendResponse({
          suggestions: data.suggestions,
          quota: data.quota,
        });
      })
      .catch(error => {
        console.error('❌ Erreur backend:', error);
        sendResponse({
          error: error.message || 'Erreur lors de la génération des commentaires'
        });
      });

    // Retourner true pour indiquer qu'on va répondre de manière asynchrone
    return true;
  }
});

console.log('✅ Background script prêt à recevoir des messages');
