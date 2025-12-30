const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Configuration
const DEEPINFRA_API_KEY = "vmuYKUQoIzUp2oW3tG1Qqrz7ff2iYJHS";
const DEEPINFRA_API_URL = "https://api.deepinfra.com/v1/openai/chat/completions";

// Lire le prompt
function readPrompt(mode) {
  const promptPath = path.join(__dirname, `src/ai/prompts/prompt_${mode}.txt`);
  return fs.readFileSync(promptPath, "utf-8");
}

// Lire les parametres
function readParams(mode) {
  const paramsPath = path.join(__dirname, `src/ai/params/parametre_${mode}.txt`);
  const content = fs.readFileSync(paramsPath, "utf-8");

  const params = {};
  const lines = content.split("\n");

  for (const line of lines) {
    if (line.includes(":") && !line.trim().startsWith("//")) {
      const [key, value] = line.split(":");
      const cleanKey = key.trim();
      let cleanValue = value.trim().replace(/,?\s*\/\/.*$/, "").replace(/,$/, "").replace(/["\"']/g, "");

      if (!isNaN(cleanValue) && cleanValue !== "") {
        cleanValue = parseFloat(cleanValue);
      }

      params[cleanKey] = cleanValue;
    }
  }

  return params;
}

// Generer un commentaire pour un mode spécifique
async function generateComment(postContent, mode) {
  const prompt = readPrompt(mode);
  const params = readParams(mode);

  const requestBody = {
    model: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
    messages: [
      {
        role: "system",
        content: prompt
      },
      {
        role: "user",
        content: `Post LinkedIn:\n${postContent}\n\n⚠️ INTERDIT DE COPIER: Ne reprends AUCUNE phrase du post. Utilise ton propre vocabulaire.\nGénère un commentaire naturel.`
      }
    ],
    temperature: params.temperature,
    top_p: params.top_p,
    frequency_penalty: params.frequency_penalty,
    presence_penalty: params.presence_penalty,
    max_tokens: params.max_tokens
  };

  try {
    const response = await axios.post(DEEPINFRA_API_URL, requestBody, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${DEEPINFRA_API_KEY}`
      }
    });

    const content = response.data.choices[0].message.content.trim();
    return content.replace(/^[""\"]|[""\"]$/g, "").trim();
  } catch (error) {
    console.error(`Erreur API (mode ${mode}):`, error.response?.data || error.message);
    throw error;
  }
}

// UTILISATION SIMPLE:
// Colle ton post ci-dessous entre les backticks, puis execute: node test-ai.js

const POST_TEST = `Tu peux être le meilleur de ton marché
Si ton branding dit pas qui tu es, personne le saura👇

Mon profil LinkedIn était flou
Ma proposition de valeur, noyée dans du jargon tech

Atrakt a tout repris

Le visuel
Le copywriting
Le message

Maintenant en 3 secondes tu sais ce que je fais
Pour qui
Et pourquoi me contacter

Ils ont pas juste "fait joli"
Ils ont posé les bons mots sur ce que je fais vraiment

Une accroche qui donne envie de lire
Un message qu'on comprend instantanément
Une offre qu'on retient

J'ai pas changé ce que je fais 
Juste la façon dont les gens le voient
`;

async function main() {
  if (POST_TEST.trim() === "COLLE TON POST LINKEDIN ICI") {
    console.log("⚠️  Edite test-ai.js et colle un vrai post LinkedIn dans POST_TEST");
    return;
  }

  console.log("═══════════════════════════════════════════════");
  console.log("🧪 Test Reagichap AI - Llama 3.3-70B");
  console.log("═══════════════════════════════════════════════\n");
  console.log("⏳ Generation en cours...\n");

  try {
    const modes = ['normal', 'question', 'punchy'];
    const modeLabels = {
      'normal': 'NORMAL (réactionnel sans question)',
      'question': 'QUESTION (termine par une question)',
      'punchy': 'PUNCHY (ultra-court 8-25 mots)'
    };

    const comments = await Promise.all(
      modes.map(mode => generateComment(POST_TEST, mode))
    );

    console.log("📝 POST:");
    console.log(POST_TEST.substring(0, 150) + "...\n");
    console.log("💬 COMMENTAIRES GENERES:\n");

    comments.forEach((comment, i) => {
      const mode = modes[i];
      console.log(`\n▶️  Commentaire ${i + 1} - ${modeLabels[mode]}:`);
      console.log(`   ${comment}`);
      console.log("   " + "─".repeat(60));
    });

    console.log("\n✅ Test terminé!\n");

  } catch (error) {
    console.error("❌ Erreur:", error.message);
  }
}

main();
