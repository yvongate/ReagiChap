console.log('🔧 Background script loaded');

const BACKEND_URL = 'https://api.reagichap.app';

// Détecter l'installation de l'extension
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Première installation → Ouvrir directement l'authentification LinkedIn
    const extensionId = chrome.runtime.id;
    chrome.tabs.create({
      url: `${BACKEND_URL}/auth/linkedin?extension_id=${extensionId}`
    });

    // Ajouter un badge pour attirer l'attention
    chrome.action.setBadgeText({ text: '1' });
    chrome.action.setBadgeBackgroundColor({ color: '#0073b1' });
  }
});

// Gérer le badge selon le statut de connexion
chrome.storage.local.get(['token'], ({ token }) => {
  if (!token) {
    chrome.action.setBadgeText({ text: '1' });
    chrome.action.setBadgeBackgroundColor({ color: '#0073b1' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
});

// Écouter les changements de connexion
chrome.storage.onChanged.addListener((changes) => {
  if (changes.token) {
    if (changes.token.newValue) {
      // Vient de se connecter → Retirer le badge
      chrome.action.setBadgeText({ text: '' });
    } else {
      // Vient de se déconnecter → Ajouter le badge
      chrome.action.setBadgeText({ text: '1' });
      chrome.action.setBadgeBackgroundColor({ color: '#0073b1' });
    }
  }
});

// Stocker les quotas en mémoire pour accès rapide
let currentQuota = null;

// Écouter les messages du content script et de la popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('📨 Message reçu:', request);

  // Générer des commentaires
  if (request.action === 'generateComments') {
    // Récupérer le token avant de faire la requête
    chrome.storage.local.get(['token'], ({ token }) => {
      if (!token) {
        sendResponse({
          error: 'Vous devez vous connecter avec LinkedIn pour utiliser Reagichap',
          authRequired: true
        });
        return;
      }

      // Faire l'appel au backend avec le JWT
      fetch(`${BACKEND_URL}/api/comments/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          postContent: request.postContent,
          isRegeneration: request.isRegeneration || false
        }),
      })
        .then(async response => {
          console.log('📡 Réponse backend:', response.status);

          // Si erreur d'authentification (401)
          if (response.status === 401) {
            // Token invalide ou expiré, déconnecter l'utilisateur
            await chrome.storage.local.remove(['token', 'user']);
            sendResponse({
              error: 'Session expirée, veuillez vous reconnecter',
              authRequired: true
            });
            return;
          }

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
          if (!data) return; // Si quota exceeded ou auth error, data est undefined

          console.log('✅ Suggestions générées:', data.suggestions.length);
          console.log('📊 Quota restant:', data.quota);

          // Sauvegarder les quotas
          currentQuota = data.quota;

          // Notifier le content script (panneau latéral) des nouveaux quotas
          if (sender.tab && sender.tab.id) {
            chrome.tabs.sendMessage(sender.tab.id, {
              action: 'quotaUpdated',
              quota: data.quota
            }).catch(err => {
              console.log('Could not update content script quota:', err);
            });
          }

          // Notifier la popup des nouveaux quotas
          chrome.runtime.sendMessage({
            action: 'quotaUpdated',
            quota: data.quota
          }).catch(err => {
            // Ignorer si la popup n'est pas ouverte
            console.log('Popup not open, quota will be updated on next open');
          });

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
    });

    // Retourner true pour indiquer qu'on va répondre de manière asynchrone
    return true;
  }

  // Récupérer les quotas (pour la popup)
  if (request.action === 'getQuota') {
    // Si on a les quotas en cache, les renvoyer directement
    if (currentQuota) {
      sendResponse({ quota: currentQuota });
      return true;
    }

    // Sinon, faire une requête au backend
    chrome.storage.local.get(['token'], ({ token }) => {
      if (!token) {
        sendResponse({ error: 'Non authentifié' });
        return;
      }

      fetch(`${BACKEND_URL}/api/quota`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
        .then(response => response.json())
        .then(data => {
          currentQuota = data.quota;
          sendResponse({ quota: data.quota });
        })
        .catch(error => {
          console.error('Error fetching quota:', error);
          sendResponse({ error: error.message });
        });
    });

    return true;
  }

  // Authentification réussie (envoyé par auth-success.html)
  if (request.action === 'authSuccess') {
    console.log('✅ Authentification réussie:', request.user);

    // Notifier toutes les vues ouvertes (popup, etc.)
    chrome.runtime.sendMessage({
      action: 'authSuccess',
      user: request.user
    });

    sendResponse({ success: true });
    return true;
  }

  // Stocker les données d'authentification (envoyé par la page de callback du backend)
  if (request.action === 'storeAuth') {
    console.log('🔐 Storing auth data from external page:', request.user);

    // Stocker le token et les infos utilisateur
    chrome.storage.local.set({
      token: request.token,
      user: request.user
    }, () => {
      console.log('✅ Auth data stored successfully');

      // Notifier toutes les vues ouvertes (popup, etc.)
      chrome.runtime.sendMessage({
        action: 'authSuccess',
        user: request.user
      }).catch(err => {
        // Ignorer les erreurs si aucun listener
        console.log('No listeners for authSuccess message');
      });

      sendResponse({ success: true });
    });

    return true; // Async response
  }
});

// Écouter les messages externes (depuis localhost:3000 via externally_connectable)
chrome.runtime.onMessageExternal.addListener((request, sender, sendResponse) => {
  console.log('📨 Message externe reçu:', request, 'from:', sender.url);

  // Stocker les données d'authentification (envoyé par la page de callback du backend)
  if (request.action === 'storeAuth') {
    console.log('🔐 Storing auth data from external page:', request.user);

    // Stocker le token et les infos utilisateur
    chrome.storage.local.set({
      token: request.token,
      user: request.user
    }, () => {
      console.log('✅ Auth data stored successfully');
      console.log('Token:', request.token);
      console.log('User:', request.user);

      // Notifier toutes les vues ouvertes (popup, etc.)
      chrome.runtime.sendMessage({
        action: 'authSuccess',
        user: request.user
      }).catch(err => {
        // Ignorer les erreurs si aucun listener
        console.log('No listeners for authSuccess message');
      });

      sendResponse({ success: true });
    });

    return true; // Async response
  }

  sendResponse({ success: false, error: 'Unknown action' });
  return true;
});

console.log('✅ Background script prêt à recevoir des messages');
