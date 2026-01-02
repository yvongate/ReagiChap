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

const BACKEND_URL = 'https://api.reagichap.app';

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
        right: -350px;
        top: 0;
        height: 100vh;
        width: 350px;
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
        padding: 20px;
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
  });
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

console.log('✅ Extension initialisée et observateur démarré');
