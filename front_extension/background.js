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
      body: JSON.stringify({ postContent: request.postContent }),
    })
      .then(response => {
        console.log('📡 Réponse backend:', response.status);
        if (!response.ok) {
          throw new Error(`Backend error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log('✅ Suggestions générées:', data.suggestions.length);
        sendResponse({ suggestions: data.suggestions });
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
