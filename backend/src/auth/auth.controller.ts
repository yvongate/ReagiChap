import { Controller, Get, Query, Res, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * TEMPORAIRE - Connexion test pour Chrome Web Store review
   * À RETIRER après validation de l'extension
   */
  @Get('test-login')
  async testLogin() {
    // Compte test fixe pour les reviewers Chrome
    const testUser = await this.authService.findOrCreateTestUser();
    const jwt = this.authService.generateJWT(testUser);

    return {
      success: true,
      token: jwt,
      user: {
        id: testUser.id,
        name: testUser.name,
        email: testUser.email,
        plan: testUser.plan,
        picture: testUser.picture
      }
    };
  }

  /**
   * Endpoint pour initier l'OAuth LinkedIn
   * Redirige vers la page d'autorisation LinkedIn
   */
  @Get('linkedin')
  async initiateLinkedInAuth(
    @Query('extension_id') extensionId: string,
    @Res() res: Response,
  ) {
    const authUrl = this.authService.getLinkedInAuthUrl(extensionId);
    return res.redirect(authUrl);
  }

  /**
   * Endpoint de callback LinkedIn OAuth
   * Reçoit le code d'autorisation et génère un JWT
   */
  @Get('linkedin/callback')
  async linkedInCallback(
    @Query('code') code: string,
    @Query('state') state: string,
    @Query('error') error: string,
    @Query('error_description') errorDescription: string,
    @Res() res: Response,
  ) {
    // Si l'utilisateur a refusé l'autorisation
    if (error) {
      console.error('LinkedIn OAuth Error:', error);
      console.error('Error description:', errorDescription);
      return res.send(`
        <html>
          <head>
            <title>Authentification annulée</title>
          </head>
          <body>
            <h1>❌ Authentification annulée</h1>
            <p>Erreur LinkedIn: ${error}</p>
            <p>Description: ${errorDescription || 'Aucune description'}</p>
            <p>State: ${state}</p>
            <button onclick="window.close()" style="margin-top: 20px; padding: 10px 20px;">Fermer</button>
          </body>
        </html>
      `);
    }

    if (!code) {
      throw new HttpException('Authorization code missing', HttpStatus.BAD_REQUEST);
    }

    try {
      // Extraire l'extension_id du state (format: "random:extension_id")
      let extensionId: string | null = null;
      if (state && state.includes(':')) {
        const parts = state.split(':');
        extensionId = parts[1];
      }

      console.log('🔍 Extension ID from state:', extensionId);
      console.log('🔍 Full state:', state);

      // Échanger le code contre un access token
      const accessToken = await this.authService.exchangeCodeForToken(code);

      // Récupérer le profil LinkedIn
      const linkedInProfile = await this.authService.getLinkedInProfile(accessToken);

      // Créer ou mettre à jour l'utilisateur
      const user = await this.authService.findOrCreateUser(linkedInProfile);

      // Générer un JWT pour l'extension
      const jwt = this.authService.generateJWT(user);

      // Retourner une page HTML qui stocke le token dans l'extension
      return res.send(`
        <html>
          <head>
            <title>Authentification réussie</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
              }
              .container {
                text-align: center;
                background: rgba(255, 255, 255, 0.1);
                padding: 40px;
                border-radius: 20px;
                backdrop-filter: blur(10px);
              }
              h1 {
                margin: 0 0 20px 0;
              }
              .checkmark {
                font-size: 64px;
                animation: bounceIn 0.5s;
              }
              @keyframes bounceIn {
                0% { transform: scale(0); }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); }
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="checkmark">✅</div>
              <h1>Authentification réussie !</h1>
              <p>Bienvenue ${user.name} 👋</p>
              <p>Vous pouvez fermer cette fenêtre ou elle se fermera dans <span id="countdown">10</span> secondes...</p>
              <button id="close-btn" style="margin-top: 20px; padding: 12px 24px; background: white; color: #667eea; border: 2px solid white; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 16px;">
                Fermer maintenant
              </button>
            </div>
            <script>
              // Stocker les données d'auth
              const authData = {
                token: '${jwt}',
                user: {
                  id: '${user.id}',
                  name: '${user.name}',
                  email: '${user.email}',
                  plan: '${user.plan}',
                  picture: '${user.picture || ''}'
                }
              };

              const extensionId = '${extensionId}';
              console.log('🔍 Extension ID in browser:', extensionId);
              console.log('🔍 Chrome runtime available:', typeof chrome !== 'undefined' && chrome.runtime);

              // Envoyer à l'extension via chrome.runtime.sendMessage (nécessite externally_connectable)
              if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
                console.log('📤 Sending auth data to extension:', extensionId);
                chrome.runtime.sendMessage(extensionId, {
                  action: 'storeAuth',
                  ...authData
                }, (response) => {
                  if (chrome.runtime.lastError) {
                    console.error('❌ Error sending to extension:', chrome.runtime.lastError);
                  } else {
                    console.log('✅ Auth data sent to extension:', response);
                  }
                });
              } else {
                console.error('❌ Chrome runtime not available or sendMessage not supported');
              }

              // Fallback: essayer window.opener pour compatibilité
              if (window.opener && !window.opener.closed) {
                try {
                  window.opener.postMessage({
                    type: 'LINKEDIN_AUTH_SUCCESS',
                    ...authData
                  }, '*');
                } catch (e) {
                  console.error('PostMessage failed:', e);
                }
              }

              // Countdown timer
              let timeLeft = 10;
              const countdownEl = document.getElementById('countdown');
              countdownEl.textContent = timeLeft;

              const interval = setInterval(() => {
                timeLeft--;
                countdownEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                  clearInterval(interval);
                  window.close();
                }
              }, 1000);

              // Bouton de fermeture manuel
              document.getElementById('close-btn').addEventListener('click', () => {
                clearInterval(interval);
                window.close();
              });
            </script>
          </body>
        </html>
      `);
    } catch (error) {
      console.error('LinkedIn callback error:', error);
      return res.send(`
        <html>
          <head>
            <title>Erreur d'authentification</title>
          </head>
          <body>
            <h1>❌ Erreur d'authentification</h1>
            <p>${error.message}</p>
            <script>
              setTimeout(() => window.close(), 5000);
            </script>
          </body>
        </html>
      `);
    }
  }
}
