console.log('🚀 Reagichap extension loaded');

// ========================================
// BANDEAU DE BIENVENUE (si non connecté)
// ========================================

// Vérifier si l'utilisateur est connecté
chrome.storage.local.get(['token', 'welcomePromptDismissed'], ({ token, welcomePromptDismissed }) => {
  // Si déjà connecté, ne rien faire
  if (token) return;

  // Si le prompt a été dismissé récemment (< 24h), ne rien faire
  if (welcomePromptDismissed && Date.now() < welcomePromptDismissed) return;

  // Afficher le bandeau de bienvenue
  showWelcomeBanner();
});

function showWelcomeBanner() {
  const banner = document.createElement('div');
  banner.id = 'reagichap-welcome-banner';
  banner.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #0073b1 0%, #005885 100%);
    color: white;
    padding: 16px;
    text-align: center;
    z-index: 999999;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    animation: slideDown 0.3s ease-out;
  `;

  banner.innerHTML = `
    <style>
      @keyframes slideDown {
        from { transform: translateY(-100%); }
        to { transform: translateY(0); }
      }
      #reagichap-connect-btn {
        background: white;
        color: #0073b1;
        border: none;
        padding: 10px 24px;
        border-radius: 20px;
        font-weight: 600;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
        margin: 0 8px;
      }
      #reagichap-connect-btn:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(255,255,255,0.3);
      }
      #reagichap-close-btn {
        background: transparent;
        color: white;
        border: 1px solid white;
        padding: 8px 16px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
        margin: 0 8px;
      }
      #reagichap-close-btn:hover {
        background: rgba(255,255,255,0.1);
      }
    </style>
    <div style="max-width: 900px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
      <div style="display: flex; align-items: center; gap: 15px; flex: 1; min-width: 300px;">
        <span style="font-size: 28px;">🧠</span>
        <div style="text-align: left;">
          <strong style="font-size: 17px; display: block;">Reagichap est installé !</strong>
          <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.95;">
            Connectez-vous pour générer des commentaires LinkedIn intelligents avec l'IA
          </p>
        </div>
      </div>
      <div style="display: flex; gap: 8px; align-items: center;">
        <button id="reagichap-connect-btn">
          Se connecter maintenant
        </button>
        <button id="reagichap-close-btn">
          Plus tard
        </button>
      </div>
    </div>
  `;

  document.body.prepend(banner);

  // Ajuster le body pour éviter que le contenu soit caché sous le bandeau
  document.body.style.paddingTop = banner.offsetHeight + 'px';

  // Bouton "Se connecter"
  document.getElementById('reagichap-connect-btn').addEventListener('click', () => {
    // Envoyer un message au background pour ouvrir la popup
    chrome.runtime.sendMessage({ action: 'openExtensionPopup' }, (response) => {
      // La popup ne peut pas s'ouvrir programmatiquement pour des raisons de sécurité Chrome
      // On affiche donc un message explicatif
      banner.innerHTML = `
        <div style="max-width: 700px; margin: 0 auto; text-align: center;">
          <span style="font-size: 28px; display: block; margin-bottom: 10px;">👆</span>
          <strong style="font-size: 17px; display: block; margin-bottom: 8px;">
            Cliquez sur l'icône Reagichap en haut à droite
          </strong>
          <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.95;">
            Cherchez l'icône 🧩 dans votre barre Chrome, puis cliquez sur "Se connecter avec LinkedIn"
          </p>
        </div>
      `;

      // Ajouter une animation sur le badge
      setTimeout(() => {
        banner.remove();
        document.body.style.paddingTop = '0';
      }, 5000);
    });
  });

  // Bouton "Plus tard"
  document.getElementById('reagichap-close-btn').addEventListener('click', () => {
    banner.remove();
    document.body.style.paddingTop = '0';
    // Ne plus afficher pendant 24h
    chrome.storage.local.set({
      welcomePromptDismissed: Date.now() + (24 * 60 * 60 * 1000)
    });
  });
}

// ========================================
// STYLES DE L'EXTENSION
// ========================================

// Icônes SVG style Lucide React
const ICONS = {
  user: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  fileText: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  chevronRight: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
};

// Injecter les styles directement dans la page
const styleElement = document.createElement('style');
styleElement.textContent = `
  .ai-brain-button {
    background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%) !important;
    color: white !important;
    border: none !important;
    border-radius: 50% !important;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08) !important;
    transition: all 0.2s ease !important;
    width: 32px !important;
    height: 32px !important;
    min-width: 32px !important;
    min-height: 32px !important;
    padding: 0 !important;
    margin: 0 4px 0 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    vertical-align: middle !important;
    flex-shrink: 0 !important;
    position: relative !important;
    top: 3px !important;
  }
  .ai-brain-button:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(255, 107, 53, 0.4) !important;
  }
  .ai-brain-button svg { color: white; width: 16px !important; height: 16px !important; }

  /* Bouton Bookmark pour sauvegarder les posts */
  .reagichap-bookmark-button {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 8px !important;
    cursor: pointer !important;
    border: none !important;
    background: transparent !important;
    transition: all 0.2s ease !important;
    color: #ff6b35 !important;
  }
  .reagichap-bookmark-button:hover {
    background-color: rgba(255, 107, 53, 0.1) !important;
    border-radius: 4px !important;
  }
  .reagichap-bookmark-button.saved {
    color: #0073b1 !important;
  }
  .reagichap-bookmark-button.saved:hover {
    background-color: rgba(0, 115, 177, 0.1) !important;
  }
  .reagichap-bookmark-button svg {
    width: 20px !important;
    height: 20px !important;
  }

  /* Modal de sélection de thème */
  .reagichap-theme-modal {
    position: fixed !important;
    top: 50% !important;
    left: 50% !important;
    transform: translate(-50%, -50%) !important;
    background: white !important;
    border-radius: 12px !important;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2) !important;
    z-index: 999999 !important;
    width: 400px !important;
    max-width: 90vw !important;
    max-height: 80vh !important;
    overflow-y: auto !important;
    padding: 24px !important;
  }
  .reagichap-modal-overlay {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    background: rgba(0, 0, 0, 0.5) !important;
    z-index: 999998 !important;
  }
  .reagichap-modal-header {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    margin-bottom: 20px !important;
  }
  .reagichap-modal-title {
    font-size: 18px !important;
    font-weight: 600 !important;
    color: #333 !important;
  }
  .reagichap-modal-close {
    background: transparent !important;
    border: none !important;
    font-size: 24px !important;
    cursor: pointer !important;
    color: #666 !important;
    padding: 0 !important;
    width: 32px !important;
    height: 32px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    border-radius: 50% !important;
  }
  .reagichap-modal-close:hover {
    background: rgba(0, 0, 0, 0.05) !important;
  }
  .reagichap-theme-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 8px !important;
  }
  .reagichap-theme-item {
    padding: 12px 16px !important;
    border: 1px solid #e0e0e0 !important;
    border-radius: 8px !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
  }
  .reagichap-theme-item:hover {
    background: #f5f5f5 !important;
    border-color: #0073b1 !important;
  }
  .reagichap-theme-item.selected {
    background: #e7f3ff !important;
    border-color: #0073b1 !important;
  }
  .reagichap-theme-name {
    font-size: 14px !important;
    font-weight: 500 !important;
    color: #333 !important;
  }
  .reagichap-theme-count {
    font-size: 12px !important;
    color: #666 !important;
  }
  .reagichap-modal-actions {
    display: flex !important;
    gap: 12px !important;
    margin-top: 20px !important;
  }
  .reagichap-modal-btn {
    flex: 1 !important;
    padding: 10px 16px !important;
    border-radius: 8px !important;
    border: none !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
  }
  .reagichap-modal-btn-primary {
    background: #0073b1 !important;
    color: white !important;
  }
  .reagichap-modal-btn-primary:hover {
    background: #005885 !important;
  }
  .reagichap-modal-btn-primary:disabled {
    background: #ccc !important;
    cursor: not-allowed !important;
  }
  .reagichap-modal-btn-secondary {
    background: #f5f5f5 !important;
    color: #333 !important;
  }
  .reagichap-modal-btn-secondary:hover {
    background: #e0e0e0 !important;
  }
  .reagichap-modal-loading {
    text-align: center !important;
    padding: 20px !important;
    color: #666 !important;
  }
  .reagichap-modal-error {
    background: #ffebee !important;
    color: #c62828 !important;
    padding: 12px !important;
    border-radius: 8px !important;
    margin-bottom: 16px !important;
    font-size: 14px !important;
  }

  .ai-refresh-button {
    background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%) !important;
    color: white !important;
    border: none !important;
    border-radius: 50% !important;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08) !important;
    transition: all 0.2s ease !important;
    width: 28px !important;
    height: 28px !important;
    min-width: 28px !important;
    min-height: 28px !important;
    padding: 0 !important;
    margin-left: 8px !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
  }
  .ai-refresh-button:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4) !important;
  }
  .ai-refresh-button svg { color: white; width: 14px !important; height: 14px !important; }
  .ai-suggestions-container { margin-bottom: 12px; }
  .ai-suggestions-wrapper { background: #fef8f5; border-radius: 8px; padding: 12px; animation: fadeIn 0.3s ease-out; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
  .ai-suggestions-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .ai-suggestions-title { font-size: 12px; font-weight: 600; color: #666; text-transform: uppercase; letter-spacing: 0.5px; }
  .ai-suggestions-close { width: 24px; height: 24px; border-radius: 50%; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; color: #999; padding: 0; }
  .ai-suggestions-close:hover { background: rgba(0, 0, 0, 0.05); color: #333; }
  .ai-suggestions-loading { display: flex; align-items: center; gap: 12px; padding: 20px; justify-content: center; color: #ff6b35; font-size: 14px; font-weight: 500; }
  .ai-spinner { animation: spin 0.8s linear infinite; width: 24px; height: 24px; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .ai-suggestions-error { background: #fee2e2; border: 1px solid #fecaca; color: #991b1b; padding: 12px; border-radius: 6px; font-size: 13px; }
  .ai-quota-exceeded { background: #fff3e0; border: 2px solid #ff6b35; color: #e65100; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6; }
  .ai-quota-exceeded strong { color: #ff6b35; display: block; margin-bottom: 8px; font-size: 15px; }
  .ai-quota-exceeded .upgrade-link { display: inline-block; margin-top: 12px; padding: 8px 16px; background: #ff6b35; color: white; text-decoration: none; border-radius: 6px; font-weight: 600; transition: all 0.2s; }
  .ai-quota-exceeded .upgrade-link:hover { background: #f7931e; transform: translateY(-1px); }
  .ai-suggestions-list { display: flex; flex-direction: column; gap: 8px; }
  .ai-suggestion-item { background: white; border: 2px solid #ff6b35; border-radius: 8px; padding: 12px 16px; font-size: 14px; line-height: 1.5; color: #333; cursor: pointer; transition: all 0.2s ease; }
  .ai-suggestion-item:hover { background: #fff5f0; border-color: #f7931e; transform: translateX(4px); box-shadow: 0 2px 8px rgba(255, 107, 53, 0.15); }
`;
document.head.appendChild(styleElement);

// Observer pour détecter les nouvelles zones de commentaires
const observer = new MutationObserver(() => {
  // Trouver toutes les zones de commentaires qui n'ont pas encore été modifiées
  Array.from(document.getElementsByClassName('comments-comment-texteditor'))
    .filter((commentBox) => !commentBox.hasAttribute('data-ai-injected'))
    .forEach((commentBox) => {
      commentBox.setAttribute('data-ai-injected', 'true');
      addAIButton(commentBox);
    });
});

// Démarrer l'observation
observer.observe(document.body, { childList: true, subtree: true });

// Fonction pour ajouter le bouton Brain AI
const addAIButton = (commentBox) => {
  console.log('✅ Ajout du bouton AI dans une zone de commentaire');

  // Créer le bouton Brain avec les classes LinkedIn
  const button = document.createElement('button');
  button.classList.add(
    'artdeco-button',
    'artdeco-button--muted',
    'artdeco-button--4',
    'artdeco-button--tertiary',
    'ai-brain-button'
  );
  button.type = 'button';
  button.setAttribute('aria-label', 'Générer un commentaire IA');

  // Icône Brain (SVG) - 16x16px pour s'aligner avec les autres boutons
  button.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 18V5"></path>
      <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"></path>
      <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"></path>
      <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"></path>
      <path d="M18 18a4 4 0 0 0 2-7.464"></path>
      <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"></path>
      <path d="M6 18a4 4 0 0 1-2-7.464"></path>
      <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"></path>
    </svg>
  `;

  // Click handler
  button.addEventListener('click', async () => {
    await generateCommentSuggestions(commentBox);
  });

  // Trouver où insérer le bouton (même logique que l'extension de référence)
  const editorDiv = commentBox.querySelector('.comments-comment-box-comment__text-editor');

  if (editorDiv && editorDiv.nextElementSibling && editorDiv.nextElementSibling.firstElementChild) {
    const toolbar = editorDiv.nextElementSibling.firstElementChild;
    toolbar.insertBefore(button, toolbar.firstChild);
    console.log('✅ Bouton inséré dans la toolbar');
  } else {
    console.warn('⚠️ Impossible de trouver la toolbar');
  }
};

// Fonction pour générer les suggestions
const generateCommentSuggestions = async (commentBox, isRegeneration = false) => {
  console.log(isRegeneration ? '🔄 Régénération des suggestions...' : '🔄 Génération des suggestions...');

  // Afficher un loader
  showLoader(commentBox);

  try {
    // Extraire le contenu du post
    const postContent = extractPostContent(commentBox);

    if (!postContent) {
      throw new Error('Impossible de trouver le contenu du post');
    }

    console.log('📝 Contenu du post:', postContent.substring(0, 100) + '...');

    // Envoyer un message au background script (pas de CSP ici !)
    console.log('📤 Envoi du message au background script...');
    const response = await chrome.runtime.sendMessage({
      action: 'generateComments',
      postContent: postContent,
      isRegeneration: isRegeneration
    });

    console.log('📥 Réponse reçue du background script:', response);

    if (!response) {
      throw new Error('Aucune réponse du background script');
    }

    if (response.error) {
      // Vérifier si c'est une erreur de quota
      if (response.quotaExceeded) {
        showQuotaError(commentBox, response.quotaType, response.quota, isRegeneration);
        return;
      }
      throw new Error(response.error);
    }

    console.log('✅ Suggestions reçues:', response.suggestions);
    if (response.quota) {
      console.log('📊 Quota actuel:', response.quota);
    }

    // Afficher les suggestions
    displaySuggestions(commentBox, response.suggestions, response.quota);

  } catch (error) {
    console.error('❌ Erreur:', error);

    // Afficher une erreur user-friendly
    showError(commentBox, error.message || 'Erreur inconnue');
  }
};

// Fonction pour régénérer les commentaires
const regenerateComments = async (commentBox) => {
  await generateCommentSuggestions(commentBox, true);
};

// Extraire le contenu du post
const extractPostContent = (commentBox) => {
  const post = commentBox.closest('.feed-shared-update-v2') ||
               commentBox.closest('.reusable-search__result-container');

  if (!post) return null;

  const textElement = post.querySelector('.feed-shared-text__text-view') ||
                     post.querySelector('.break-words') ||
                     post.querySelector('.feed-shared-inline-show-more-text');

  return textElement?.innerText?.trim() || null;
};

// Afficher le loader
const showLoader = (commentBox) => {
  // Cacher le bouton brain
  const brainButton = commentBox.querySelector('.ai-brain-button');
  if (brainButton) {
    brainButton.style.display = 'none';
  }

  // Créer un conteneur de suggestions s'il n'existe pas
  let suggestionsContainer = commentBox.querySelector('.ai-suggestions-container');

  if (!suggestionsContainer) {
    suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-suggestions-container';

    const editorDiv = commentBox.querySelector('.comments-comment-box-comment__text-editor');
    if (editorDiv) {
      editorDiv.parentElement.insertBefore(suggestionsContainer, editorDiv);
    }
  }

  suggestionsContainer.innerHTML = `
    <div class="ai-suggestions-wrapper">
      <div class="ai-suggestions-header">
        <span class="ai-suggestions-title">💡 Suggestions IA</span>
      </div>
      <div class="ai-suggestions-loading">
        <svg class="ai-spinner" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <span>Les commentaires sont en train d'être générés...</span>
      </div>
    </div>
  `;
};

// Cacher le loader
const hideLoader = (commentBox) => {
  const suggestionsContainer = commentBox.querySelector('.ai-suggestions-container');
  if (suggestionsContainer) {
    suggestionsContainer.remove();
  }

  // Réafficher le bouton brain
  const brainButton = commentBox.querySelector('.ai-brain-button');
  if (brainButton) {
    brainButton.style.display = 'inline-flex';
  }
};

// Afficher une erreur de quota
const showQuotaError = (commentBox, quotaType, quota, isRegeneration) => {
  // Cacher le bouton brain
  const brainButton = commentBox.querySelector('.ai-brain-button');
  if (brainButton) {
    brainButton.style.display = 'none';
  }

  let suggestionsContainer = commentBox.querySelector('.ai-suggestions-container');

  if (!suggestionsContainer) {
    suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-suggestions-container';

    const editorDiv = commentBox.querySelector('.comments-comment-box-comment__text-editor');
    if (editorDiv) {
      editorDiv.parentElement.insertBefore(suggestionsContainer, editorDiv);
    }
  }

  const isCommentQuota = quotaType === 'COMMENT_QUOTA_EXCEEDED';
  const title = isCommentQuota ? '⛔ Quota de commentaires atteint' : '⛔ Quota de régénérations atteint';
  const description = isCommentQuota
    ? `Vous avez utilisé vos ${quota} commentaires gratuits ce mois-ci.`
    : `Vous avez utilisé vos ${quota} régénérations gratuites ce mois-ci.`;

  suggestionsContainer.innerHTML = `
    <div class="ai-suggestions-wrapper">
      <div class="ai-suggestions-header">
        <span class="ai-suggestions-title">${title}</span>
        <button class="ai-suggestions-close" title="Fermer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="ai-quota-exceeded">
        <strong>Limite atteinte</strong>
        ${description}
        <br><br>
        💡 Passez au plan <strong>PRO</strong> pour profiter de 1000 commentaires et 1000 régénérations par mois !
        <a href="#" class="upgrade-link">Passer en PRO</a>
      </div>
    </div>
  `;

  // Ajouter event listener pour le bouton close
  const closeButton = suggestionsContainer.querySelector('.ai-suggestions-close');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      suggestionsContainer.remove();
      const brainButton = commentBox.querySelector('.ai-brain-button');
      if (brainButton) {
        brainButton.style.display = 'inline-flex';
      }
    });
  }
};

// Afficher une erreur générique
const showError = (commentBox, errorMessage) => {
  // Réafficher le bouton brain
  const brainButton = commentBox.querySelector('.ai-brain-button');
  if (brainButton) {
    brainButton.style.display = 'inline-flex';
  }

  let suggestionsContainer = commentBox.querySelector('.ai-suggestions-container');

  if (!suggestionsContainer) {
    suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-suggestions-container';

    const editorDiv = commentBox.querySelector('.comments-comment-box-comment__text-editor');
    if (editorDiv) {
      editorDiv.parentElement.insertBefore(suggestionsContainer, editorDiv);
    }
  }

  suggestionsContainer.innerHTML = `
    <div class="ai-suggestions-wrapper">
      <div class="ai-suggestions-header">
        <span class="ai-suggestions-title">❌ Erreur</span>
        <button class="ai-suggestions-close" title="Fermer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="ai-suggestions-error">
        ${errorMessage}
        <br><br>
        Veuillez vérifier votre connexion ou réessayer plus tard.
      </div>
    </div>
  `;

  // Ajouter event listener pour le bouton close
  const closeButton = suggestionsContainer.querySelector('.ai-suggestions-close');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      suggestionsContainer.remove();
    });
  }

  // Auto-fermer après 5 secondes
  setTimeout(() => {
    if (suggestionsContainer && suggestionsContainer.parentElement) {
      suggestionsContainer.remove();
    }
  }, 5000);
};

// Nettoyer les guillemets au début et à la fin d'un texte
const cleanQuotes = (text) => {
  if (!text) return text;
  // Enlever les guillemets doubles au début et à la fin (guillemets droits " et courbes "")
  return text.replace(/^["""]|["""]$/g, '').trim();
};

// Afficher les suggestions
const displaySuggestions = (commentBox, suggestions) => {
  // Cacher le bouton brain
  const brainButton = commentBox.querySelector('.ai-brain-button');
  if (brainButton) {
    brainButton.style.display = 'none';
  }

  let suggestionsContainer = commentBox.querySelector('.ai-suggestions-container');

  if (!suggestionsContainer) {
    suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'ai-suggestions-container';

    const editorDiv = commentBox.querySelector('.comments-comment-box-comment__text-editor');
    if (editorDiv) {
      editorDiv.parentElement.insertBefore(suggestionsContainer, editorDiv);
    }
  }

  // Nettoyer les suggestions et générer le HTML
  const suggestionsHTML = suggestions.map((suggestion, index) => {
    const cleanedText = cleanQuotes(suggestion.text);
    return `
      <div class="ai-suggestion-item" data-text="${escapeHtml(cleanedText)}">
        ${cleanedText}
      </div>
    `;
  }).join('');

  suggestionsContainer.innerHTML = `
    <div class="ai-suggestions-wrapper">
      <div class="ai-suggestions-header">
        <span class="ai-suggestions-title">💡 Suggestions IA</span>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="ai-refresh-button" title="Régénérer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
            </svg>
          </button>
          <button class="ai-suggestions-close" title="Fermer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
      <div class="ai-suggestions-list">
        ${suggestionsHTML}
      </div>
    </div>
  `;

  // Ajouter event listener pour le bouton refresh
  const refreshButton = suggestionsContainer.querySelector('.ai-refresh-button');
  if (refreshButton) {
    refreshButton.addEventListener('click', () => {
      regenerateComments(commentBox);
    });
  }

  // Ajouter event listener pour le bouton close
  const closeButton = suggestionsContainer.querySelector('.ai-suggestions-close');
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      suggestionsContainer.remove();
      // Réafficher le bouton brain
      const brainButton = commentBox.querySelector('.ai-brain-button');
      if (brainButton) {
        brainButton.style.display = 'inline-flex';
      }
    });
  }

  // Ajouter les event listeners pour chaque suggestion
  suggestionsContainer.querySelectorAll('.ai-suggestion-item').forEach((item) => {
    item.addEventListener('click', () => {
      const text = item.getAttribute('data-text');
      insertComment(commentBox, text);
      suggestionsContainer.remove();
      // Réafficher le bouton brain
      const brainButton = commentBox.querySelector('.ai-brain-button');
      if (brainButton) {
        brainButton.style.display = 'inline-flex';
      }
    });
  });
};

// Insérer le commentaire dans l'éditeur
const insertComment = (commentBox, text) => {
  const editor = commentBox.querySelector('.ql-editor');

  if (editor) {
    editor.innerHTML = `<p>${escapeHtml(text)}</p>`;

    // Déclencher les événements pour que LinkedIn détecte le changement
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    editor.dispatchEvent(new Event('change', { bubbles: true }));

    // Focus sur l'éditeur
    editor.focus();

    console.log('✅ Commentaire inséré');
  }
};

// Escape HTML pour éviter les injections
const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// ========================================
// PANNEAU LATÉRAL EXTENSIBLE
// ========================================

const BACKEND_URL = 'https://api.reagichap.app'; // Production
// const BACKEND_URL = 'http://localhost:3000'; // Développement local

// Fonction utilitaire pour récupérer le token
function getStoredToken() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['token'], ({ token }) => {
      resolve(token || null);
    });
  });
}

// Créer le panneau latéral
function createSidePanel() {
  // Vérifier si le panneau existe déjà
  if (document.getElementById('reagichap-side-panel')) return;

  // Conteneur du panneau
  const container = document.createElement('div');
  container.id = 'reagichap-side-panel';

  container.innerHTML = `
    <style>
      #reagichap-side-toggle {
        position: fixed;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        background: linear-gradient(135deg, #0073b1 0%, #005885 100%);
        color: white;
        border: none;
        border-radius: 8px 0 0 8px;
        padding: 16px 8px;
        cursor: pointer;
        z-index: 999998;
        box-shadow: -2px 0 10px rgba(0,0,0,0.2);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        font-weight: 600;
        font-size: 14px;
        writing-mode: vertical-rl;
        letter-spacing: 2px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      #reagichap-side-toggle:hover {
        right: 2px;
        box-shadow: -4px 0 15px rgba(0,0,0,0.3);
      }

      #reagichap-side-toggle::before {
        content: '«';
        writing-mode: horizontal-tb;
        font-size: 18px;
        font-weight: bold;
      }

      #reagichap-side-panel-container {
        position: fixed;
        right: -600px;
        top: 0;
        height: 100vh;
        width: 600px;
        background: white;
        box-shadow: -2px 0 20px rgba(0,0,0,0.3);
        z-index: 999999;
        transition: right 0.3s ease;
        overflow-y: auto;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      }

      #reagichap-side-panel-container.open {
        right: 0;
      }

      #reagichap-panel-header {
        background: linear-gradient(135deg, #0073b1 0%, #005885 100%);
        color: white;
        padding: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      #reagichap-panel-close {
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #reagichap-panel-content {
        padding: 0;
      }

      .reagichap-tabs {
        display: flex;
        border-bottom: 2px solid #e0e0e0;
        background: #f8f8f8;
      }

      .reagichap-tab {
        flex: 1;
        padding: 16px;
        text-align: center;
        font-size: 15px;
        font-weight: 600;
        color: #666;
        cursor: pointer;
        border-bottom: 3px solid transparent;
        transition: all 0.2s;
        background: none;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .reagichap-tab svg {
        width: 18px;
        height: 18px;
        stroke-width: 2;
      }

      .reagichap-tab:hover {
        background: #f0f0f0;
        color: #333;
      }

      .reagichap-tab.active {
        color: #0073b1;
        border-bottom-color: #0073b1;
        background: white;
      }

      .reagichap-tab-content {
        display: none;
        padding: 20px;
      }

      .reagichap-tab-content.active {
        display: block;
      }

      .reagichap-auth-container {
        margin-bottom: 15px;
      }

      .reagichap-login-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        padding: 12px;
        background: #0073b1;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.3s;
      }

      .reagichap-login-btn:hover {
        background: #005885;
      }

      .reagichap-user-info {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: #f5f5f5;
        border-radius: 6px;
        margin-bottom: 10px;
      }

      .reagichap-user-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: #0073b1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 600;
        font-size: 16px;
      }

      .reagichap-user-avatar img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
      }

      .reagichap-user-details {
        flex: 1;
      }

      .reagichap-user-name {
        font-weight: 600;
        font-size: 14px;
        color: #333;
        margin: 0;
      }

      .reagichap-user-plan {
        font-size: 12px;
        color: #666;
        margin: 2px 0 0 0;
      }

      .reagichap-plan-badge {
        display: inline-block;
        padding: 2px 8px;
        background: #ffd700;
        color: #333;
        border-radius: 4px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
      }

      .reagichap-logout-btn {
        padding: 6px 12px;
        background: #fff;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.2s;
      }

      .reagichap-logout-btn:hover {
        background: #f5f5f5;
        border-color: #999;
      }

      .reagichap-quota-info {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-bottom: 15px;
      }

      .reagichap-quota-card {
        padding: 10px;
        background: #fff;
        border: 1px solid #e0e0e0;
        border-radius: 6px;
        text-align: center;
      }

      .reagichap-quota-label {
        font-size: 11px;
        color: #666;
        margin-bottom: 5px;
      }

      .reagichap-quota-value {
        font-size: 18px;
        font-weight: 700;
        color: #0073b1;
      }

      .reagichap-status {
        padding: 12px;
        background: #e8f5e9;
        border-radius: 6px;
        font-size: 13px;
        color: #2e7d32;
        margin-bottom: 15px;
      }

      .reagichap-status.error {
        background: #ffebee;
        color: #c62828;
      }

      .reagichap-info {
        padding-top: 15px;
        border-top: 1px solid #eee;
        font-size: 12px;
        color: #999;
      }

      .reagichap-hidden {
        display: none !important;
      }

      /* WhatsApp section */
      .reagichap-whatsapp-section {
        margin-top: 20px;
        padding-top: 20px;
        border-top: 2px solid #eee;
      }

      .reagichap-whatsapp-btn {
        width: 100%;
        background: #25D366;
        color: white;
        border: none;
        padding: 12px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        text-decoration: none;
      }

      .reagichap-whatsapp-btn:hover {
        background: #20BA5A;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
      }
    </style>

    <!-- Bouton toggle latéral -->
    <button id="reagichap-side-toggle">REAGICHAP</button>

    <!-- Panneau coulissant -->
    <div id="reagichap-side-panel-container">
      <div id="reagichap-panel-header">
        <h2 style="margin: 0; font-size: 18px;">Reagichap</h2>
        <button id="reagichap-panel-close">×</button>
      </div>

      <div id="reagichap-panel-content">
        <!-- Onglets de navigation -->
        <div class="reagichap-tabs">
          <button class="reagichap-tab active" data-tab="account">${ICONS.user} Mon compte</button>
          <button class="reagichap-tab" data-tab="posts">${ICONS.fileText} Mes posts</button>
        </div>

        <!-- Onglet Mon compte -->
        <div class="reagichap-tab-content active" data-tab-content="account">
          <p style="font-size: 14px; color: #666; margin-bottom: 15px;">
            Commentaires LinkedIn générés par IA
          </p>

          <!-- Section non connecté -->
          <div id="reagichap-logged-out" class="reagichap-auth-container">
            <button id="reagichap-login-btn" class="reagichap-login-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path>
              </svg>
              Se connecter avec LinkedIn
            </button>
            <p style="font-size: 12px; text-align: center; color: #999; margin-top: 10px;">
              Connectez-vous pour utiliser Reagichap
            </p>
          </div>

          <!-- Section connecté -->
          <div id="reagichap-logged-in" class="reagichap-auth-container reagichap-hidden">
            <div class="reagichap-user-info">
              <div class="reagichap-user-avatar" id="reagichap-user-avatar"></div>
              <div class="reagichap-user-details">
                <p class="reagichap-user-name" id="reagichap-user-name">-</p>
                <p class="reagichap-user-plan">
                  Plan: <span class="reagichap-plan-badge" id="reagichap-user-plan">BETA</span>
                </p>
              </div>
              <button id="reagichap-logout-btn" class="reagichap-logout-btn">
                Déconnexion
              </button>
            </div>

            <div class="reagichap-quota-info" id="reagichap-quota-info">
              <div class="reagichap-quota-card">
                <div class="reagichap-quota-label">Commentaires aujourd'hui</div>
                <div class="reagichap-quota-value">
                  <span id="reagichap-daily-comments-used">0</span>/<span id="reagichap-daily-comments-quota">10</span>
                </div>
              </div>
              <div class="reagichap-quota-card">
                <div class="reagichap-quota-label">Régénérations aujourd'hui</div>
                <div class="reagichap-quota-value">
                  <span id="reagichap-daily-regen-used">0</span>/<span id="reagichap-daily-regen-quota">10</span>
                </div>
              </div>
              <!-- Quotas mensuels (affichés seulement pour influenceur/pro) -->
              <div class="reagichap-quota-card reagichap-hidden" id="reagichap-monthly-comments-card">
                <div class="reagichap-quota-label">Commentaires ce mois</div>
                <div class="reagichap-quota-value">
                  <span id="reagichap-monthly-comments-used">0</span>/<span id="reagichap-monthly-comments-quota">1000</span>
                </div>
              </div>
              <div class="reagichap-quota-card reagichap-hidden" id="reagichap-monthly-regen-card">
                <div class="reagichap-quota-label">Régénérations ce mois</div>
                <div class="reagichap-quota-value">
                  <span id="reagichap-monthly-regen-used">0</span>/<span id="reagichap-monthly-regen-quota">1000</span>
                </div>
              </div>
            </div>
          </div>

          <div class="reagichap-status" id="reagichap-status">✅ Extension active</div>

          <div class="reagichap-info">
            <strong>Comment utiliser :</strong><br>
            1. Connectez-vous avec LinkedIn<br>
            2. Cliquez sur un post LinkedIn<br>
            3. Cliquez sur le bouton orange 🧠<br>
            4. Sélectionnez un commentaire
          </div>

          <!-- Section WhatsApp -->
          <div class="reagichap-whatsapp-section">
            <a
              href="https://wa.me/2250777021954?text=Bonjour,%20j'utilise%20Reagichap%20et%20j'aimerais%20vous%20contacter"
              target="_blank"
              class="reagichap-whatsapp-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Des retours à faire ?
            </a>
          </div>
        </div>

        <!-- Onglet Mes posts -->
        <div class="reagichap-tab-content" data-tab-content="posts">
          <!-- Section Gérer les thèmes -->
          <div id="reagichap-themes-section" class="reagichap-themes-section reagichap-hidden">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px;">📚 Gérer mes thèmes</h3>
            <div style="display: flex; gap: 8px; margin-bottom: 12px;">
              <input
                type="text"
                id="reagichap-theme-input"
                placeholder="Nom du thème (ex: Entrepreneuriat)"
                style="flex: 1; padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;"
              />
              <button
                id="reagichap-create-theme-btn"
                style="padding: 8px 16px; background: #0073b1; color: white; border: none; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; white-space: nowrap;">
                Créer
              </button>
            </div>
            <div id="reagichap-theme-message" style="font-size: 12px; margin-top: 8px;"></div>
          </div>

          <!-- Section Posts sauvegardés -->
          <div id="reagichap-saved-posts-section" class="reagichap-saved-posts-section reagichap-hidden" style="margin-top: 20px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px;">📖 Mes posts sauvegardés</h3>
            <div id="reagichap-saved-posts-list">
              <div style="text-align: center; padding: 20px; color: #999; font-size: 14px;">
                Chargement...
              </div>
            </div>
          </div>

          <div id="reagichap-posts-not-logged" style="text-align: center; padding: 40px 20px; color: #999; font-size: 14px;">
            <p>Connectez-vous pour voir vos posts sauvegardés</p>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  // Logique toggle panneau
  const toggleBtn = document.getElementById('reagichap-side-toggle');
  const panel = document.getElementById('reagichap-side-panel-container');
  const closeBtn = document.getElementById('reagichap-panel-close');

  toggleBtn.addEventListener('click', () => {
    panel.classList.toggle('open');
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
  });

  // Gestion des onglets
  const tabs = document.querySelectorAll('.reagichap-tab');
  const tabContents = document.querySelectorAll('.reagichap-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');

      // Retirer la classe active de tous les onglets et contenus
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(tc => tc.classList.remove('active'));

      // Ajouter la classe active à l'onglet cliqué et son contenu
      tab.classList.add('active');
      document.querySelector(`[data-tab-content="${tabName}"]`).classList.add('active');
    });
  });

  // Initialiser l'état d'authentification
  updateAuthStatus();

  // Écouter les changements de storage
  chrome.storage.local.onChanged.addListener((changes) => {
    if (changes.token || changes.user) {
      updateAuthStatus();
    }
  });

  // Gérer la connexion
  document.getElementById('reagichap-login-btn').addEventListener('click', () => {
    const extensionId = chrome.runtime.id;
    window.open(`${BACKEND_URL}/auth/linkedin?extension_id=${extensionId}`, '_blank');
  });

  // Gérer la déconnexion
  document.getElementById('reagichap-logout-btn').addEventListener('click', async () => {
    await chrome.storage.local.remove(['token', 'user']);
    updateAuthStatus();
  });

}

// Mettre à jour l'état d'authentification
async function updateAuthStatus() {
  chrome.storage.local.get(['token', 'user'], async ({ token, user }) => {
    const loggedOut = document.getElementById('reagichap-logged-out');
    const loggedIn = document.getElementById('reagichap-logged-in');

    if (!token || !user) {
      loggedOut.classList.remove('reagichap-hidden');
      loggedIn.classList.add('reagichap-hidden');
      return;
    }

    // Afficher section connecté
    loggedOut.classList.add('reagichap-hidden');
    loggedIn.classList.remove('reagichap-hidden');

    // Afficher les infos utilisateur
    const avatar = document.getElementById('reagichap-user-avatar');
    const name = document.getElementById('reagichap-user-name');
    const plan = document.getElementById('reagichap-user-plan');

    if (user.picture) {
      avatar.innerHTML = `<img src="${user.picture}" alt="${user.name}">`;
    } else {
      avatar.textContent = user.name.charAt(0).toUpperCase();
    }

    name.textContent = user.name;
    plan.textContent = user.plan.toUpperCase();

    // Récupérer les quotas
    try {
      const response = await fetch(`${BACKEND_URL}/api/quota`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        const quota = data.quota || data; // Support both formats

        // Quotas quotidiens
        document.getElementById('reagichap-daily-comments-used').textContent = quota.dailyCommentsUsed || 0;
        document.getElementById('reagichap-daily-comments-quota').textContent = quota.dailyCommentsQuota || 10;
        document.getElementById('reagichap-daily-regen-used').textContent = quota.dailyRegenerationsUsed || 0;
        document.getElementById('reagichap-daily-regen-quota').textContent = quota.dailyRegenerationsQuota || 10;

        // Quotas mensuels (afficher si > 300, donc influencer/pro)
        const isInfluencerOrPro = (quota.monthlyCommentsQuota || 300) > 300;
        if (isInfluencerOrPro) {
          document.getElementById('reagichap-monthly-comments-used').textContent = quota.monthlyCommentsUsed || 0;
          document.getElementById('reagichap-monthly-comments-quota').textContent = quota.monthlyCommentsQuota || 1000;
          document.getElementById('reagichap-monthly-regen-used').textContent = quota.monthlyRegenerationsUsed || 0;
          document.getElementById('reagichap-monthly-regen-quota').textContent = quota.monthlyRegenerationsQuota || 1000;
          document.getElementById('reagichap-monthly-comments-card').classList.remove('reagichap-hidden');
          document.getElementById('reagichap-monthly-regen-card').classList.remove('reagichap-hidden');
        } else {
          document.getElementById('reagichap-monthly-comments-card').classList.add('reagichap-hidden');
          document.getElementById('reagichap-monthly-regen-card').classList.add('reagichap-hidden');
        }
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des quotas:', error);
    }

    // Afficher les sections de thèmes et posts sauvegardés
    const themesSection = document.getElementById('reagichap-themes-section');
    const savedPostsSection = document.getElementById('reagichap-saved-posts-section');
    const postsNotLogged = document.getElementById('reagichap-posts-not-logged');

    if (themesSection) themesSection.classList.remove('reagichap-hidden');
    if (savedPostsSection) savedPostsSection.classList.remove('reagichap-hidden');
    if (postsNotLogged) postsNotLogged.style.display = 'none';

    // Charger les thèmes et posts sauvegardés
    await loadSavedPostsData();
  });
}

// Charger les données des posts sauvegardés
async function loadSavedPostsData() {
  const token = await getStoredToken();
  if (!token) return;

  try {
    const response = await fetch(`${BACKEND_URL}/saved-posts/themes`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des thèmes');
    }

    const themes = await response.json();
    displaySavedPosts(themes);

    // Event listener pour créer un thème
    const createThemeBtn = document.getElementById('reagichap-create-theme-btn');
    const themeInput = document.getElementById('reagichap-theme-input');
    const themeMessage = document.getElementById('reagichap-theme-message');

    if (createThemeBtn && !createThemeBtn.hasAttribute('data-listener')) {
      createThemeBtn.setAttribute('data-listener', 'true');
      createThemeBtn.addEventListener('click', async () => {
        const themeName = themeInput.value.trim();

        if (!themeName) {
          themeMessage.innerHTML = '<span style="color: #c62828;">❌ Veuillez entrer un nom de thème</span>';
          return;
        }

        createThemeBtn.disabled = true;
        createThemeBtn.textContent = 'Création...';
        themeMessage.textContent = '';

        try {
          const createResponse = await fetch(`${BACKEND_URL}/saved-posts/themes`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name: themeName })
          });

          if (!createResponse.ok) {
            const error = await createResponse.json();
            throw new Error(error.message || 'Erreur lors de la création');
          }

          themeInput.value = '';
          themeMessage.innerHTML = '<span style="color: #2e7d32;">✅ Thème créé avec succès !</span>';

          // Recharger la liste
          await loadSavedPostsData();

          setTimeout(() => {
            themeMessage.textContent = '';
          }, 3000);
        } catch (error) {
          themeMessage.innerHTML = `<span style="color: #c62828;">❌ ${error.message}</span>`;
        } finally {
          createThemeBtn.disabled = false;
          createThemeBtn.textContent = 'Créer';
        }
      });
    }

  } catch (error) {
    console.error('Erreur chargement posts sauvegardés:', error);
    const savedPostsList = document.getElementById('reagichap-saved-posts-list');
    if (savedPostsList) {
      savedPostsList.innerHTML = `
        <div style="text-align: center; padding: 20px; color: #c62828; font-size: 14px;">
          Erreur lors du chargement
        </div>
      `;
    }
  }
}

// Afficher les posts sauvegardés avec accordéon
function displaySavedPosts(themes) {
  const savedPostsList = document.getElementById('reagichap-saved-posts-list');

  if (!savedPostsList) return;

  if (themes.length === 0) {
    savedPostsList.innerHTML = `
      <div style="text-align: center; padding: 20px; color: #999; font-size: 14px;">
        Aucun thème créé.<br>Créez un thème ci-dessus pour commencer à sauvegarder des posts.
      </div>
    `;
    return;
  }

  savedPostsList.innerHTML = themes.map((theme, index) => `
    <div class="reagichap-theme-accordion" data-theme-id="${theme.id}" style="margin-bottom: 12px;">
      <div class="reagichap-theme-header" style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: #f5f5f5; border-radius: 8px;">
        <div style="flex: 1; cursor: pointer;">
          <span style="font-weight: 600; font-size: 14px;">${theme.name}</span>
          <span style="margin-left: 8px; color: #666; font-size: 12px;">(${theme.postsCount} posts)</span>
        </div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button class="reagichap-delete-theme-btn" data-theme-id="${theme.id}" style="background: none; border: none; color: #c62828; cursor: pointer; padding: 4px; display: flex; align-items: center;" title="Supprimer le thème">
            ${ICONS.trash}
          </button>
          <span class="reagichap-accordion-icon" style="cursor: pointer; display: flex; align-items: center;">${ICONS.chevronRight}</span>
        </div>
      </div>
      <div class="reagichap-theme-posts" style="display: none; padding: 12px 0; max-height: 400px; overflow-y: auto;">
        <div style="text-align: center; padding: 20px; color: #999; font-size: 14px;">
          Chargement...
        </div>
      </div>
    </div>
  `).join('');

  // Event listeners pour l'accordéon
  savedPostsList.querySelectorAll('.reagichap-theme-header').forEach((header) => {
    header.addEventListener('click', async (e) => {
      // Ne pas ouvrir/fermer si on clique sur le bouton supprimer
      if (e.target.classList.contains('reagichap-delete-theme-btn') || e.target.closest('.reagichap-delete-theme-btn')) {
        return;
      }

      const accordion = header.closest('.reagichap-theme-accordion');
      const postsContainer = accordion.querySelector('.reagichap-theme-posts');
      const icon = header.querySelector('.reagichap-accordion-icon');
      const themeId = accordion.getAttribute('data-theme-id');

      if (postsContainer.style.display === 'none') {
        // Ouvrir et charger les posts
        postsContainer.style.display = 'block';
        icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
        icon.style.transform = 'rotate(0deg)';

        // Charger les posts de ce thème
        await loadThemePosts(themeId, postsContainer);
      } else {
        // Fermer
        postsContainer.style.display = 'none';
        icon.innerHTML = ICONS.chevronRight;
        icon.style.transform = 'rotate(0deg)';
      }
    });
  });

  // Event listeners pour supprimer un thème
  savedPostsList.querySelectorAll('.reagichap-delete-theme-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const themeId = btn.getAttribute('data-theme-id');
      const themeName = btn.closest('.reagichap-theme-accordion').querySelector('span').textContent;

      if (!confirm(`Voulez-vous vraiment supprimer le thème "${themeName}" et tous ses posts ?`)) {
        return;
      }

      btn.disabled = true;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';

      try {
        const token = await getStoredToken();
        const response = await fetch(`${BACKEND_URL}/saved-posts/themes/${themeId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Erreur lors de la suppression');
        }

        // Recharger la liste
        await loadSavedPostsData();
        showNotification('Thème supprimé avec succès');
      } catch (error) {
        alert(`Erreur: ${error.message}`);
        btn.disabled = false;
        btn.innerHTML = ICONS.trash;
      }
    });
  });
}

// Charger les posts d'un thème spécifique
async function loadThemePosts(themeId, container) {
  const token = await getStoredToken();
  if (!token) return;

  try {
    const response = await fetch(`${BACKEND_URL}/saved-posts/themes/${themeId}/posts`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des posts');
    }

    const posts = await response.json();

    if (posts.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 20px; color: #999; font-size: 14px;">
          Aucun post sauvegardé dans ce thème
        </div>
      `;
      return;
    }

    container.innerHTML = posts.map(post => {
      // Format compact par défaut - 120 caractères max
      const shortContent = post.postContent.substring(0, 120);
      const hasMore = post.postContent.length > 120;

      // Séparer le nom et le titre si présents
      const authorLines = post.postAuthor.split('\n');
      const authorName = authorLines[0];
      const authorTitle = authorLines[1] || '';

      // Image miniature
      const thumbnail = post.postImages && post.postImages.length > 0 ? post.postImages[0] : null;

      return `
        <div class="reagichap-saved-post-compact" data-post-id="${post.id}" data-post-url="${post.postUrl}" style="padding: 12px; border: 1px solid #e6e6e6; border-radius: 8px; margin-bottom: 8px; background: white; cursor: pointer; transition: background 0.2s;">
          <!-- Header compact -->
          <div style="display: flex; gap: 10px; align-items: start; margin-bottom: 8px;">
            ${post.postAuthorImage ? `
              <img src="${post.postAuthorImage}" alt="${authorName}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; flex-shrink: 0;">
            ` : `
              <div style="width: 40px; height: 40px; border-radius: 50%; background: #0073b1; color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 16px; flex-shrink: 0;">
                ${authorName.charAt(0).toUpperCase()}
              </div>
            `}
            <div style="flex: 1; min-width: 0;">
              <div style="font-weight: 600; font-size: 13px; color: #000; line-height: 1.3;">${authorName}</div>
              ${authorTitle ? `
                <div style="font-size: 11px; color: #666; line-height: 1.2; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${authorTitle}</div>
              ` : ''}
              <div style="font-size: 11px; color: #999; margin-top: 2px;">
                ${new Date(post.savedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
              </div>
            </div>
            <button class="reagichap-delete-post-btn" data-post-id="${post.id}" style="background: none; border: none; color: #999; cursor: pointer; padding: 4px; display: flex; align-items: center;">
              ${ICONS.x}
            </button>
          </div>

          <!-- Contenu compact avec miniature -->
          <div class="post-compact-content" style="display: flex; gap: 10px;">
            ${thumbnail ? `
              <img src="${thumbnail}" alt="Post" style="width: 70px; height: 70px; border-radius: 6px; object-fit: cover; flex-shrink: 0;">
            ` : ''}
            <div style="flex: 1; min-width: 0;">
              <div class="post-content-compact" style="font-size: 13px; color: #333; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;">
                ${shortContent}${hasMore ? '...' : ''}
              </div>
              ${hasMore ? `
                <button class="reagichap-expand-post-btn" style="background: none; border: none; color: #0073b1; font-size: 12px; cursor: pointer; padding: 0; margin-top: 4px; font-weight: 600;">
                  ...voir plus
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Vue développée (cachée par défaut) -->
          <div class="post-expanded-view" style="display: none; margin-top: 12px; padding-top: 12px; border-top: 1px solid #eee;">
            <div class="post-content-full" style="font-size: 14px; color: #000; line-height: 1.5; white-space: pre-wrap; word-wrap: break-word; margin-bottom: 12px;">
              ${post.postContent}
            </div>
            ${post.postImages && post.postImages.length > 0 ? `
              <div style="display: grid; grid-template-columns: ${post.postImages.length === 1 ? '1fr' : '1fr 1fr'}; gap: 8px;">
                ${post.postImages.slice(0, 4).map(img => `
                  <img src="${img}" alt="Image" style="width: 100%; border-radius: 8px; object-fit: cover; ${post.postImages.length > 1 ? 'height: 180px;' : 'height: auto;'}">
                `).join('')}
                ${post.postImages.length > 4 ? `
                  <div style="background: #f0f0f0; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 600; color: #666; height: 180px;">
                    +${post.postImages.length - 4}
                  </div>
                ` : ''}
              </div>
            ` : ''}
            <button class="reagichap-collapse-post-btn" style="background: none; border: none; color: #0073b1; font-size: 12px; cursor: pointer; padding: 0; margin-top: 8px; font-weight: 600;">
              Réduire
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Event listeners pour "voir plus" (expand)
    container.querySelectorAll('.reagichap-expand-post-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const postCard = btn.closest('.reagichap-saved-post-compact');
        const compactContent = postCard.querySelector('.post-content-compact').parentElement.parentElement;
        const expandedView = postCard.querySelector('.post-expanded-view');

        compactContent.style.display = 'none';
        expandedView.style.display = 'block';
      });
    });

    // Event listeners pour "réduire" (collapse)
    container.querySelectorAll('.reagichap-collapse-post-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const postCard = btn.closest('.reagichap-saved-post-compact');
        const compactContent = postCard.querySelector('.post-compact-content');
        const expandedView = postCard.querySelector('.post-expanded-view');

        if (compactContent) compactContent.style.display = 'flex';
        expandedView.style.display = 'none';
      });
    });

    // Event listeners pour ouvrir le post LinkedIn (clic sur le card)
    container.querySelectorAll('.reagichap-saved-post-compact').forEach(postEl => {
      postEl.addEventListener('click', (e) => {
        // Ne pas ouvrir si on clique sur les boutons
        if (e.target.classList.contains('reagichap-delete-post-btn') ||
            e.target.classList.contains('reagichap-expand-post-btn') ||
            e.target.classList.contains('reagichap-collapse-post-btn') ||
            e.target.tagName === 'BUTTON') {
          return;
        }
        const postUrl = postEl.getAttribute('data-post-url');
        window.open(postUrl, '_blank');
      });
    });

    // Event listeners pour supprimer un post
    container.querySelectorAll('.reagichap-delete-post-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const postId = btn.getAttribute('data-post-id');

        if (!confirm('Voulez-vous vraiment supprimer ce post sauvegardé ?')) {
          return;
        }

        btn.disabled = true;
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';

        try {
          const token = await getStoredToken();

          const response = await fetch(`${BACKEND_URL}/saved-posts/posts/${postId}`, {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });

          if (!response.ok) {
            throw new Error('Erreur lors de la suppression');
          }

          // Recharger la liste complète
          await loadSavedPostsData();
          showNotification('Post supprimé avec succès');
        } catch (error) {
          alert(`Erreur: ${error.message}`);
          btn.disabled = false;
          btn.innerHTML = ICONS.x;
        }
      });
    });

  } catch (error) {
    container.innerHTML = `
      <div style="text-align: center; padding: 20px; color: #c62828; font-size: 14px;">
        Erreur lors du chargement
      </div>
    `;
  }
}

// Écouter les messages du background (notifications de quota)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'quotaUpdated' && request.quota) {
    // Mettre à jour l'affichage des quotas quotidiens
    document.getElementById('reagichap-daily-comments-used').textContent = request.quota.dailyCommentsUsed || 0;
    document.getElementById('reagichap-daily-comments-quota').textContent = request.quota.dailyCommentsQuota || 10;
    document.getElementById('reagichap-daily-regen-used').textContent = request.quota.dailyRegenerationsUsed || 0;
    document.getElementById('reagichap-daily-regen-quota').textContent = request.quota.dailyRegenerationsQuota || 10;

    // Mettre à jour les quotas mensuels si applicable
    const isInfluencerOrPro = (request.quota.monthlyCommentsQuota || 300) > 300;
    if (isInfluencerOrPro) {
      document.getElementById('reagichap-monthly-comments-used').textContent = request.quota.monthlyCommentsUsed || 0;
      document.getElementById('reagichap-monthly-comments-quota').textContent = request.quota.monthlyCommentsQuota || 1000;
      document.getElementById('reagichap-monthly-regen-used').textContent = request.quota.monthlyRegenerationsUsed || 0;
      document.getElementById('reagichap-monthly-regen-quota').textContent = request.quota.monthlyRegenerationsQuota || 1000;
      document.getElementById('reagichap-monthly-comments-card').classList.remove('reagichap-hidden');
      document.getElementById('reagichap-monthly-regen-card').classList.remove('reagichap-hidden');
    }
  }
});

// Créer le panneau au chargement de la page
if (window.location.hostname === 'www.linkedin.com') {
  createSidePanel();
}

// ========================================
// FONCTIONNALITÉ BOOKMARK - SAUVEGARDER LES POSTS
// ========================================

// Observer les posts LinkedIn pour ajouter les boutons bookmark
const postsObserver = new MutationObserver(() => {
  // Trouver tous les posts LinkedIn
  const posts = document.querySelectorAll('.feed-shared-update-v2, .feed-shared-update');

  posts.forEach((post) => {
    // Vérifier si le bookmark n'est pas déjà ajouté
    if (post.hasAttribute('data-reagichap-bookmark')) {
      return;
    }

    post.setAttribute('data-reagichap-bookmark', 'true');

    // Trouver la barre d'actions (boutons J'aime, Commenter, etc.)
    const actionsBar = post.querySelector('.feed-shared-social-action-bar');

    if (actionsBar) {
      addBookmarkButton(actionsBar, post);
    }
  });
});

// Démarrer l'observation des posts
postsObserver.observe(document.body, { childList: true, subtree: true });

// Fonction pour ajouter le bouton bookmark
function addBookmarkButton(actionsBar, post) {
  // Créer le bouton bookmark
  const bookmarkBtn = document.createElement('button');
  bookmarkBtn.className = 'reagichap-bookmark-button';
  bookmarkBtn.setAttribute('aria-label', 'Enregistrer le post');
  bookmarkBtn.setAttribute('data-post-element', 'bookmark');

  // Icône bookmark (vide par défaut)
  bookmarkBtn.innerHTML = `
    <svg class="bookmark-icon-outline" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
    <svg class="bookmark-icon-filled" style="display: none;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    </svg>
  `;

  // Vérifier si le post est déjà sauvegardé
  checkIfPostSaved(post, bookmarkBtn);

  // Event listener pour ouvrir la modal
  bookmarkBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Extraire les données du post
    const postData = extractPostData(post);

    if (!postData) {
      console.error('❌ Impossible d\'extraire les données du post');
      return;
    }

    // Ouvrir la modal de sélection de thème
    await openThemeSelectionModal(postData, bookmarkBtn);
  });

  // Ajouter le bouton à la fin de la barre d'actions
  actionsBar.appendChild(bookmarkBtn);
}

// Fonction pour extraire les données d'un post LinkedIn
function extractPostData(postElement) {
  try {
    // Méthode principale: extraire l'URN du post (plus fiable)
    let postUrl = null;
    let urn = postElement.getAttribute('data-urn');

    // Si l'URN n'est pas sur l'élément principal, chercher dans les enfants
    if (!urn) {
      const urnElement = postElement.querySelector('[data-urn]');
      if (urnElement) {
        urn = urnElement.getAttribute('data-urn');
      }
    }

    // Extraire l'ID d'activité depuis l'URN
    if (urn) {
      console.log('🔍 URN trouvé:', urn);

      // Format: urn:li:activity:123456789
      if (urn.includes('activity:')) {
        const activityId = urn.match(/activity:(\d+)/)?.[1];
        if (activityId) {
          postUrl = `https://www.linkedin.com/feed/update/urn:li:activity:${activityId}`;
          console.log('✅ URL construite depuis URN:', postUrl);
        }
      }
      // Format: urn:li:ugcPost:123456789
      else if (urn.includes('ugcPost:')) {
        const postId = urn.match(/ugcPost:(\d+)/)?.[1];
        if (postId) {
          postUrl = `https://www.linkedin.com/feed/update/urn:li:ugcPost:${postId}`;
          console.log('✅ URL construite depuis URN ugcPost:', postUrl);
        }
      }
      // Format: urn:li:share:123456789
      else if (urn.includes('share:')) {
        const shareId = urn.match(/share:(\d+)/)?.[1];
        if (shareId) {
          postUrl = `https://www.linkedin.com/feed/update/urn:li:share:${shareId}`;
          console.log('✅ URL construite depuis URN share:', postUrl);
        }
      }
    }

    if (!postUrl) {
      console.error('❌ Impossible de construire l\'URL depuis l\'URN', { urn, postElement });
      return null;
    }

    // Auteur du post - essayer plusieurs sélecteurs
    let authorName = 'Auteur inconnu';
    let authorTitle = '';

    console.log('🔍 DEBUT EXTRACTION AUTEUR - Post element:', postElement);

    // Essayer différents sélecteurs de nom d'auteur (du plus spécifique au plus général)
    const authorSelectors = [
      // Sélecteurs pour les posts standards
      '.update-components-actor__name span[aria-hidden="true"]',
      '.update-components-actor__name span[dir="ltr"]',
      '.update-components-actor__name span:first-child',
      '.update-components-actor__name',

      // Sélecteurs feed-shared
      '.feed-shared-actor__name span[aria-hidden="true"]',
      '.feed-shared-actor__name span[dir="ltr"]',
      '.feed-shared-actor__name span:first-child',
      '.feed-shared-actor__name',

      // Sélecteurs via lien profil
      '.update-components-actor__container a[href*="/in/"] span[aria-hidden="true"]',
      '.update-components-actor__container a[href*="/in/"] span',
      '.feed-shared-actor__container a[href*="/in/"] span[aria-hidden="true"]',
      '.feed-shared-actor__container a[href*="/in/"] span',

      // Sélecteurs génériques
      '[data-control-name="actor"] span[dir="ltr"]',
      '[data-control-name="actor"] span[aria-hidden="true"]',
      '[data-control-name="actor"] span',
      '.app-aware-link[href*="/in/"] span[aria-hidden="true"]',
      '.app-aware-link[href*="/in/"] span',

      // Sélecteurs titre (parfois le nom est là)
      '.feed-shared-actor__title span',
      '.feed-shared-actor__title',

      // Dernier recours
      '.update-components-actor a[data-control-name="actor"] span',
      '.feed-shared-actor a.app-aware-link span'
    ];

    for (const selector of authorSelectors) {
      const element = postElement.querySelector(selector);
      console.log(`🔍 Test sélecteur "${selector}":`, element ? `Trouvé - innerText="${element.innerText}"` : 'Non trouvé');

      if (element && element.innerText && element.innerText.trim()) {
        const text = element.innerText.trim();
        // Validation: texte court, pas de caractères spéciaux indésirables
        if (text.length > 2 && text.length < 100 &&
            !text.includes('•') &&
            !text.includes('Following') &&
            !text.includes('\n') &&
            !text.match(/^\d+$/)) {  // Pas juste des chiffres
          authorName = text;
          console.log('✅✅✅ Auteur trouvé avec sélecteur:', selector, '→', authorName);
          break;
        } else {
          console.log('❌ Texte invalide:', text);
        }
      }
    }

    // Si toujours pas trouvé, essayer aria-label
    if (authorName === 'Auteur inconnu') {
      console.log('🔍 Essai aria-label...');
      const actorLinks = postElement.querySelectorAll('a[aria-label*="View"]');
      console.log('🔍 Liens trouvés avec aria-label:', actorLinks.length);

      for (const actorLink of actorLinks) {
        const ariaLabel = actorLink.getAttribute('aria-label');
        console.log('🔍 aria-label:', ariaLabel);

        if (ariaLabel) {
          // Extraire le nom depuis "View NAME's profile"
          const match = ariaLabel.match(/View (.+)'s profile/i);
          if (match && match[1]) {
            authorName = match[1];
            console.log('✅✅✅ Auteur trouvé depuis aria-label:', authorName);
            break;
          }
        }
      }
    }

    // Si toujours pas trouvé, essayer le href du profil
    if (authorName === 'Auteur inconnu') {
      console.log('🔍 Essai extraction depuis href...');
      const profileLink = postElement.querySelector('a[href*="/in/"]');
      if (profileLink) {
        const href = profileLink.getAttribute('href');
        console.log('🔍 Lien profil trouvé:', href);
        // Extraire le slug du profil (ex: /in/john-doe/ → john-doe)
        const match = href.match(/\/in\/([^\/\?]+)/);
        if (match && match[1]) {
          // Convertir john-doe en John Doe
          authorName = match[1].split('-').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' ');
          console.log('✅ Auteur extrait depuis href:', authorName);
        }
      }
    }

    console.log('📊 RESULTAT FINAL AUTEUR:', authorName);

    // Titre professionnel de l'auteur
    const titleElement = postElement.querySelector('.update-components-actor__description') ||
                        postElement.querySelector('.feed-shared-actor__description');
    if (titleElement) {
      authorTitle = titleElement.innerText.trim();
      console.log('✅ Titre auteur:', authorTitle);
    }

    // Image de profil de l'auteur - essayer plusieurs sélecteurs
    let authorImage = null;
    const authorImageElement = postElement.querySelector('.update-components-actor__image img') ||
                              postElement.querySelector('.feed-shared-actor__avatar img') ||
                              postElement.querySelector('.feed-shared-actor__avatar-image') ||
                              postElement.querySelector('img.ivm-view-attr__img--centered');

    if (authorImageElement) {
      authorImage = authorImageElement.src;
      console.log('✅ Image auteur:', authorImage);
    }

    // Contenu du post - extraire le HTML pour conserver le formatage
    const contentElement = postElement.querySelector('.feed-shared-update-v2__description') ||
                          postElement.querySelector('.feed-shared-inline-show-more-text') ||
                          postElement.querySelector('.feed-shared-text') ||
                          postElement.querySelector('.break-words');

    let postContent = '';
    if (contentElement) {
      // Garder le texte brut avec les retours à la ligne
      postContent = contentElement.innerText.trim();
      console.log('✅ Contenu extrait:', postContent.substring(0, 100) + '...');
    }

    // Titre du post (premiers 100 caractères)
    const postTitle = postContent.substring(0, 100) + (postContent.length > 100 ? '...' : '');

    // Images et vidéos du post
    const postImages = [];

    // Extraire les images (en excluant la photo de profil de l'auteur ET des commentateurs)
    const imageElements = postElement.querySelectorAll('.feed-shared-image__image, .feed-shared-image__container img, img[src*="media.licdn.com"]');

    console.log('🔍 Images trouvées:', imageElements.length);

    imageElements.forEach((img) => {
      // Vérifier si l'image est dans la section commentaires
      const isInComments = img.closest('.comments-comment-item') ||
                          img.closest('.comments-comment-item__main-content') ||
                          img.closest('.comments-comments-list') ||
                          img.closest('.comments-comment-social-bar') ||
                          img.closest('[data-test-id="comments-list"]');

      // Vérifier si l'image est dans le CONTENU du post (zones de contenu)
      const isInPostContent = img.closest('.feed-shared-update-v2__description') ||
                             img.closest('.feed-shared-inline-show-more-text') ||
                             img.closest('.feed-shared-image__container') ||
                             img.closest('.feed-shared-image') ||
                             img.closest('.update-components-image') ||
                             img.closest('.feed-shared-update-v2__content') ||
                             img.classList.contains('feed-shared-image__image');

      // Vérifier si c'est une photo de profil de l'auteur du post (dans le header)
      const isAuthorAvatar = img.closest('.feed-shared-actor__avatar') ||
                            img.closest('.update-components-actor__image') ||
                            img.closest('.update-components-actor__avatar');

      // Vérifier la taille de l'image (les avatars sont généralement petits ≤ 56px)
      const isSmallAvatar = (img.width > 0 && img.width <= 56) || (img.height > 0 && img.height <= 56);

      // URL contient des indices sur le type d'image
      const urlIndicatesAvatar = img.src.includes('profile-displayphoto-shrink') ||
                                img.src.includes('profile-displayphoto-scale');

      // URL contient des indices que c'est une image de post
      const urlIndicatesPostImage = img.src.includes('feedshare') ||
                                   img.src.includes('videocover');

      console.log('🔍 Image:', img.src.substring(0, 80), {
        isInComments,
        isInPostContent,
        isAuthorAvatar,
        isSmallAvatar,
        urlIndicatesAvatar,
        urlIndicatesPostImage,
        width: img.width,
        height: img.height,
        classes: img.className
      });

      // Logique améliorée :
      // INCLURE si :
      // - C'est dans le contenu du post OU l'URL indique que c'est une image de post
      // - ET ce n'est PAS la photo de l'auteur
      // - ET ce n'est pas dans les commentaires
      // EXCLURE si :
      // - C'est un petit avatar
      // - OU c'est dans la zone avatar de l'auteur
      // - OU c'est la même URL que la photo de l'auteur

      const shouldInclude = img.src &&
                           !img.src.includes('data:image') &&
                           !postImages.includes(img.src) &&
                           img.src !== authorImage &&
                           !isInComments &&
                           (isInPostContent || urlIndicatesPostImage) &&
                           !isAuthorAvatar &&
                           !(isSmallAvatar && urlIndicatesAvatar);

      if (shouldInclude) {
        postImages.push(img.src);
        console.log('✅✅✅ Image extraite:', img.src);
      } else {
        console.log('❌ Image exclue:', {
          sameAsAuthor: img.src === authorImage,
          isInComments: !!isInComments,
          isAuthorAvatar,
          isSmallAvatar,
          notInPostContent: !isInPostContent && !urlIndicatesPostImage
        });
      }
    });

    // Extraire les vidéos (thumbnail ou URL)
    const videoElements = postElement.querySelectorAll('video, .feed-shared-external-video__image');
    videoElements.forEach((video) => {
      if (video.tagName === 'VIDEO' && video.poster) {
        // Utiliser le poster de la vidéo
        if (!postImages.includes(video.poster)) {
          postImages.push(video.poster);
          console.log('✅ Poster vidéo extrait:', video.poster);
        }
      } else if (video.tagName === 'IMG' && video.src) {
        // Thumbnail de vidéo externe
        if (!postImages.includes(video.src)) {
          postImages.push(video.src);
          console.log('✅ Thumbnail vidéo extrait:', video.src);
        }
      }
    });

    // Combiner nom et titre de l'auteur
    const fullAuthor = authorTitle ? `${authorName}\n${authorTitle}` : authorName;

    return {
      postUrl,
      postTitle,
      postAuthor: fullAuthor,
      postAuthorImage: authorImage,
      postContent,
      postImages
    };
  } catch (error) {
    console.error('❌ Erreur extraction données post:', error);
    return null;
  }
}

// Fonction pour vérifier si un post est déjà sauvegardé
async function checkIfPostSaved(postElement, bookmarkBtn) {
  try {
    const postLink = postElement.querySelector('a[href*="/feed/update/"]');
    if (!postLink) return;

    const postUrl = encodeURIComponent(postLink.href);
    const token = await getStoredToken();

    if (!token) return;

    const response = await fetch(`${BACKEND_URL}/saved-posts/check/${postUrl}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      const data = await response.json();
      if (data.isSaved) {
        // Marquer comme sauvegardé
        bookmarkBtn.classList.add('saved');
        bookmarkBtn.querySelector('.bookmark-icon-outline').style.display = 'none';
        bookmarkBtn.querySelector('.bookmark-icon-filled').style.display = 'block';
      }
    }
  } catch (error) {
    // Silencieux - l'utilisateur n'est peut-être pas connecté
  }
}

// Fonction pour ouvrir la modal de sélection de thème
async function openThemeSelectionModal(postData, bookmarkBtn) {
  // Créer l'overlay
  const overlay = document.createElement('div');
  overlay.className = 'reagichap-modal-overlay';

  // Créer la modal
  const modal = document.createElement('div');
  modal.className = 'reagichap-theme-modal';
  modal.innerHTML = `
    <div class="reagichap-modal-header">
      <div class="reagichap-modal-title">Enregistrer dans quel thème ?</div>
      <button class="reagichap-modal-close">×</button>
    </div>
    <div class="reagichap-modal-loading">
      Chargement des thèmes...
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(modal);

  // Fermer au clic sur overlay ou bouton close
  const closeModal = () => {
    overlay.remove();
    modal.remove();
  };

  overlay.addEventListener('click', closeModal);
  modal.querySelector('.reagichap-modal-close').addEventListener('click', closeModal);

  // Charger les thèmes
  try {
    const token = await getStoredToken();

    if (!token) {
      modal.querySelector('.reagichap-modal-loading').innerHTML = `
        <div class="reagichap-modal-error">
          Vous devez être connecté pour sauvegarder des posts
        </div>
        <button class="reagichap-modal-btn reagichap-modal-btn-primary reagichap-close-modal-btn">
          OK
        </button>
      `;

      // Ajouter event listener pour fermer la modal
      const closeBtn = modal.querySelector('.reagichap-close-modal-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          const modalOverlay = document.querySelector('.reagichap-theme-modal');
          if (modalOverlay) {
            modalOverlay.previousElementSibling?.click();
          }
        });
      }

      return;
    }

    const response = await fetch(`${BACKEND_URL}/saved-posts/themes`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des thèmes');
    }

    const themes = await response.json();

    if (themes.length === 0) {
      modal.querySelector('.reagichap-modal-loading').innerHTML = `
        <div class="reagichap-modal-error">
          Aucun thème créé. Créez d'abord un thème dans le panneau Reagichap.
        </div>
        <button class="reagichap-modal-btn reagichap-modal-btn-primary reagichap-close-modal-btn">
          OK
        </button>
      `;

      // Ajouter event listener pour fermer la modal
      const closeBtn = modal.querySelector('.reagichap-close-modal-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          const modalOverlay = document.querySelector('.reagichap-theme-modal');
          if (modalOverlay) {
            modalOverlay.previousElementSibling?.click();
          }
        });
      }

      return;
    }

    // Afficher la liste des thèmes
    let selectedThemeId = null;

    modal.querySelector('.reagichap-modal-loading').outerHTML = `
      <div class="reagichap-theme-list">
        ${themes.map(theme => `
          <div class="reagichap-theme-item" data-theme-id="${theme.id}">
            <div class="reagichap-theme-name">${theme.name}</div>
            <div class="reagichap-theme-count">${theme.postsCount} posts</div>
          </div>
        `).join('')}
      </div>
      <div class="reagichap-modal-actions">
        <button class="reagichap-modal-btn reagichap-modal-btn-secondary" data-action="cancel">
          Annuler
        </button>
        <button class="reagichap-modal-btn reagichap-modal-btn-primary" data-action="save" disabled>
          Enregistrer
        </button>
      </div>
    `;

    // Gestion de la sélection de thème
    const themeItems = modal.querySelectorAll('.reagichap-theme-item');
    const saveBtn = modal.querySelector('[data-action="save"]');
    const cancelBtn = modal.querySelector('[data-action="cancel"]');

    themeItems.forEach(item => {
      item.addEventListener('click', () => {
        themeItems.forEach(i => i.classList.remove('selected'));
        item.classList.add('selected');
        selectedThemeId = item.getAttribute('data-theme-id');
        saveBtn.disabled = false;
      });
    });

    cancelBtn.addEventListener('click', closeModal);

    saveBtn.addEventListener('click', async () => {
      if (!selectedThemeId) return;

      saveBtn.disabled = true;
      saveBtn.textContent = 'Enregistrement...';

      try {
        const saveResponse = await fetch(`${BACKEND_URL}/saved-posts/posts`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            themeId: selectedThemeId,
            ...postData
          })
        });

        if (!saveResponse.ok) {
          const error = await saveResponse.json();
          throw new Error(error.message || 'Erreur lors de la sauvegarde');
        }

        // Marquer le bookmark comme sauvegardé
        bookmarkBtn.classList.add('saved');
        bookmarkBtn.querySelector('.bookmark-icon-outline').style.display = 'none';
        bookmarkBtn.querySelector('.bookmark-icon-filled').style.display = 'block';

        closeModal();

        // Recharger les thèmes pour mettre à jour le comptage
        await loadSavedPostsData();

        // Afficher une confirmation
        showNotification('Post enregistré avec succès !');
      } catch (error) {
        modal.querySelector('.reagichap-modal-actions').insertAdjacentHTML('beforebegin', `
          <div class="reagichap-modal-error">${error.message}</div>
        `);
        saveBtn.disabled = false;
        saveBtn.textContent = 'Enregistrer';
      }
    });

  } catch (error) {
    modal.querySelector('.reagichap-modal-loading').innerHTML = `
      <div class="reagichap-modal-error">
        Erreur lors du chargement des thèmes: ${error.message}
      </div>
      <button class="reagichap-modal-btn reagichap-modal-btn-primary reagichap-close-modal-btn">
        OK
      </button>
    `;

    // Ajouter event listener pour fermer la modal
    const closeBtn = modal.querySelector('.reagichap-close-modal-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        const modalOverlay = document.querySelector('.reagichap-theme-modal');
        if (modalOverlay) {
          modalOverlay.previousElementSibling?.click();
        }
      });
    }
  }
}

// Fonction pour afficher une notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #0073b1;
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 999999;
    font-size: 14px;
    font-weight: 500;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

console.log('✅ Extension initialisée et observateur démarré');
