// Éléments DOM
const loggedOutSection = document.getElementById('logged-out');
const loggedInSection = document.getElementById('logged-in');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userAvatar = document.getElementById('user-avatar');
const userName = document.getElementById('user-name');
const userPlan = document.getElementById('user-plan');
const quotaInfo = document.getElementById('quota-info');
const statusMessage = document.getElementById('status-message');

// Constantes
const BACKEND_URL = 'https://api.reagichap.app';

// Initialisation au chargement de la popup
document.addEventListener('DOMContentLoaded', async () => {
  await checkAuthStatus();
});

// Écouter les mises à jour de quotas depuis le background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'quotaUpdated') {
    console.log('📊 Quota mis à jour:', message.quota);
    updateQuotaDisplay(message.quota);
  }

  if (message.action === 'authSuccess') {
    console.log('✅ Auth success notification received');
    checkAuthStatus(); // Recharger l'interface

    // Mettre à jour le message de statut si visible
    if (statusMessage) {
      statusMessage.textContent = '✅ Connexion réussie !';
      statusMessage.className = 'status';
    }
  }
});

// Vérifier le statut d'authentification
async function checkAuthStatus() {
  const { token, user } = await chrome.storage.local.get(['token', 'user']);

  if (token && user) {
    // Utilisateur connecté
    showLoggedIn(user);
    await loadQuotaInfo();
  } else {
    // Utilisateur non connecté
    showLoggedOut();
  }
}

// Afficher l'interface "non connecté"
function showLoggedOut() {
  loggedOutSection.classList.remove('hidden');
  loggedInSection.classList.add('hidden');
}

// Afficher l'interface "connecté"
function showLoggedIn(user) {
  loggedOutSection.classList.add('hidden');
  loggedInSection.classList.remove('hidden');

  // Afficher les infos utilisateur
  userName.textContent = user.name;
  userPlan.textContent = user.plan.toUpperCase();
  userPlan.className = `plan-badge ${user.plan}`;

  // Afficher l'avatar
  if (user.picture) {
    userAvatar.innerHTML = `<img src="${user.picture}" alt="${user.name}">`;
  } else {
    // Initiales si pas d'avatar
    const initials = user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
    userAvatar.textContent = initials;
  }
}

// Charger les informations de quota
async function loadQuotaInfo() {
  try {
    const { token } = await chrome.storage.local.get(['token']);

    if (!token) return;

    // Demander les quotas au background script
    chrome.runtime.sendMessage({ action: 'getQuota' }, (response) => {
      if (response && response.quota) {
        updateQuotaDisplay(response.quota);
      }
    });
  } catch (error) {
    console.error('Error loading quota:', error);
  }
}

// Mettre à jour l'affichage des quotas
function updateQuotaDisplay(quota) {
  document.getElementById('comments-used').textContent = quota.commentsUsed || 0;
  document.getElementById('comments-quota').textContent = quota.commentsQuota || 10;
  document.getElementById('regen-used').textContent = quota.regenerationsUsed || 0;
  document.getElementById('regen-quota').textContent = quota.regenerationsQuota || 10;

  quotaInfo.classList.remove('hidden');
}

// Gérer le clic sur "Se connecter avec LinkedIn"
loginBtn.addEventListener('click', async () => {
  try {
    statusMessage.textContent = '🔄 Connexion en cours...';
    statusMessage.className = 'status';

    // Obtenir l'ID de l'extension pour la redirection du callback
    const extensionId = chrome.runtime.id;

    // Ouvrir un nouvel onglet OAuth LinkedIn avec l'extension ID
    const authUrl = `${BACKEND_URL}/auth/linkedin?extension_id=${extensionId}`;
    window.open(authUrl, '_blank');

    statusMessage.textContent = '🔄 En attente de l\'authentification...';

    // Le listener global (ligne 21) gérera la mise à jour automatique

  } catch (error) {
    console.error('Login error:', error);
    statusMessage.textContent = '❌ Erreur de connexion';
    statusMessage.className = 'status error';
  }
});

// TEMPORAIRE - Connexion test pour Chrome Web Store review - À RETIRER après validation
const testLoginBtn = document.getElementById('test-login-btn');
if (testLoginBtn) {
  testLoginBtn.addEventListener('click', async () => {
    try {
      statusMessage.textContent = '🔄 Connexion test en cours...';
      statusMessage.className = 'status';

      const response = await fetch(`${BACKEND_URL}/auth/test-login`);
      const data = await response.json();

      if (data.success && data.token) {
        // Stocker le token et les infos utilisateur
        await chrome.storage.local.set({
          token: data.token,
          user: data.user
        });

        statusMessage.textContent = '✅ Connexion test réussie !';
        statusMessage.className = 'status';

        // Rafraîchir l'affichage
        await checkAuthStatus();
      } else {
        throw new Error('Invalid test login response');
      }
    } catch (error) {
      console.error('Test login error:', error);
      statusMessage.textContent = '❌ Erreur connexion test';
      statusMessage.className = 'status error';
    }
  });
}
// FIN TEMPORAIRE

// Gérer le clic sur "Déconnexion"
logoutBtn.addEventListener('click', async () => {
  // Supprimer le token et les infos utilisateur
  await chrome.storage.local.remove(['token', 'user']);

  // Mettre à jour l'interface
  showLoggedOut();

  statusMessage.textContent = '✅ Déconnexion réussie';
  statusMessage.className = 'status';
});
