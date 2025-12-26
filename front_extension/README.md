# LinkedIn AI Comments - Extension Chrome ✅

Extension Chrome qui génère des commentaires LinkedIn intelligents avec l'IA.

## 🎯 Architecture simplifiée (Vanilla JS)

Cette extension utilise une approche **simple et fiable** sans framework complexe :

- ✅ **Vanilla JavaScript** (pas de React/build)
- ✅ **Injection DOM native** (utilise les classes LinkedIn)
- ✅ **MutationObserver** pour détection automatique
- ✅ **Backend NestJS** sur `localhost:3000` (SaaS)

## 🚀 Installation dans Chrome

1. **Charger l'extension** :
   ```
   1. Ouvrir chrome://extensions/
   2. Activer "Mode développeur" (coin supérieur droit)
   3. Cliquer "Charger l'extension non empaquetée"
   4. Sélectionner : front_extension/
   ```

2. **Démarrer le backend** :
   ```bash
   cd ../backend
   pnpm install
   pnpm run start:dev
   ```

   Vérifier : `🚀 Server running on: http://localhost:3000`

3. **Tester sur LinkedIn** :
   ```
   1. Aller sur https://www.linkedin.com/feed/
   2. Console (F12) → Voir "🚀 LinkedIn AI Comments extension loaded"
   3. Cliquer "Commenter" sous un post
   4. Le bouton Brain orange 🧠 apparaît (32x32px)
   5. Cliquer → 3 suggestions s'affichent
   6. Sélectionner → Le commentaire s'insère
   ```

## 💻 Utilisation

Les 3 suggestions générées :
- 💬 **Normal** : Commentaire réactionnel naturel
- ❓ **Question** : Commentaire engageant avec question (vouvoiement)
- 💥 **Punchy** : Commentaire court et percutant (5-25 mots)

## 📁 Structure des fichiers

```
front_extension/
├── manifest.json       # Configuration Chrome Extension V3
├── content.js          # Script principal (8 KB, vanilla JS)
├── content.css         # Styles du bouton et suggestions
├── popup.html          # Popup de l'extension
├── icon16.png          # Icône 16x16
├── icon48.png          # Icône 48x48
└── icon128.png         # Icône 128x128
```

## 🔧 Fonctionnement technique

### Détection automatique
```javascript
// MutationObserver surveille le DOM
const observer = new MutationObserver(() => {
  Array.from(document.getElementsByClassName('comments-comment-texteditor'))
    .filter((commentBox) => !commentBox.hasAttribute('data-ai-injected'))
    .forEach((commentBox) => {
      commentBox.setAttribute('data-ai-injected', 'true');
      addAIButton(commentBox);
    });
});
```

### Appel backend
```javascript
const response = await fetch('http://localhost:3000/api/comments/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ postContent }),
});
```

### Insertion du commentaire
```javascript
editor.innerHTML = `<p>${text}</p>`;
editor.dispatchEvent(new Event('input', { bubbles: true }));
editor.focus();
```

## 🐛 Debug

### Console logs attendus
```
🚀 LinkedIn AI Comments extension loaded
✅ Extension initialisée et observateur démarré
✅ Ajout du bouton AI dans une zone de commentaire
✅ Bouton inséré dans la toolbar
🔄 Génération des suggestions...
📝 Contenu du post: ...
✅ Suggestions reçues: [...]
✅ Commentaire inséré
```

### Problèmes courants

**Le bouton n'apparaît pas :**
- Recharger la page LinkedIn
- Cliquer sur "Commenter" pour ouvrir la zone
- Vérifier la console : `✅ Ajout du bouton AI`

**Erreur "Failed to fetch" :**
- Vérifier que le backend tourne sur `http://localhost:3000`
- Vérifier `backend/.env` contient `DEEPINFRA_API_KEY`

## 📚 Ressources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/)
- Backend : Voir `../backend/README.md`
