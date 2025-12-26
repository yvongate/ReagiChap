# Configuration des Prompts et Paramètres

## Emplacement des fichiers

Les prompts et paramètres pour la génération de commentaires IA sont maintenant stockés dans le backend :

```
backend/
├── src/
│   └── ai/
│       ├── prompts/
│       │   ├── prompt_normal.txt
│       │   ├── prompt_question.txt
│       │   └── prompt_punchy.txt
│       └── params/
│           ├── parametre_normal.txt
│           ├── parametre_question.txt
│           └── parametre_punchy.txt
```

## Comment modifier les prompts

1. Éditez les fichiers `.txt` dans `src/ai/prompts/` ou `src/ai/params/`
2. Redémarrez le serveur backend pour appliquer les changements

## Comment ça fonctionne

- Le service `AiService` lit ces fichiers au moment de générer les commentaires
- Les fichiers sont automatiquement copiés dans le dossier `dist/` lors du build (configuré dans `nest-cli.json`)
- Chaque mode (normal, question, punchy) a son propre prompt et ses propres paramètres

## Format des fichiers de paramètres

Les fichiers de paramètres utilisent le format :

```
model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
temperature: 0.8,
top_p: 0.9,
frequency_penalty: 0.8,
presence_penalty: 0.6,
max_tokens: 150
```

Ces valeurs sont parsées automatiquement par le service.

## Suppression des anciens fichiers

Les fichiers `prompt_*.txt` et `parametre_*.txt` qui étaient à la racine du projet peuvent maintenant être supprimés en toute sécurité. Ils ont été copiés dans le backend.

Le fichier `test-prompts.js` à la racine était juste un script de test et peut également être supprimé si vous n'en avez plus besoin.
