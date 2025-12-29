console.log('🚀 Reagichap extension loaded');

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
        Assurez-vous que le backend est démarré sur <strong>http://localhost:3000</strong>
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

console.log('✅ Extension initialisée et observateur démarré');
