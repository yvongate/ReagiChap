import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Génère l'URL d'autorisation LinkedIn OAuth
   */
  getLinkedInAuthUrl(extensionId?: string): string {
    const clientId = process.env.LINKEDIN_CLIENT_ID;
    const redirectUri = encodeURIComponent(process.env.LINKEDIN_REDIRECT_URI || '');
    const scope = encodeURIComponent('openid profile email');

    // Encoder l'extension_id dans le state pour le récupérer au callback
    const randomState = this.generateRandomState();
    const state = extensionId ? `${randomState}:${extensionId}` : randomState;

    return `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scope}&state=${state}`;
  }

  /**
   * Échange le code d'autorisation contre un access token LinkedIn
   */
  async exchangeCodeForToken(code: string): Promise<string> {
    const tokenUrl = 'https://www.linkedin.com/oauth/v2/accessToken';

    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: process.env.LINKEDIN_REDIRECT_URI || '',
      client_id: process.env.LINKEDIN_CLIENT_ID || '',
      client_secret: process.env.LINKEDIN_CLIENT_SECRET || '',
    });

    try {
      const response = await axios.post(tokenUrl, params, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      return response.data.access_token;
    } catch (error) {
      console.error('Error exchanging code for token:', error.response?.data || error.message);
      throw new HttpException(
        'Failed to exchange authorization code',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  /**
   * Récupère les informations de profil LinkedIn
   */
  async getLinkedInProfile(accessToken: string): Promise<any> {
    try {
      // Récupérer le profil de base
      const profileResponse = await axios.get('https://api.linkedin.com/v2/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return profileResponse.data;
    } catch (error) {
      console.error('Error fetching LinkedIn profile:', error.response?.data || error.message);
      throw new HttpException(
        'Failed to fetch LinkedIn profile',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  /**
   * Crée ou met à jour un utilisateur dans la base de données
   */
  async findOrCreateUser(linkedInProfile: any): Promise<any> {
    const { sub: linkedinId, email, name, picture } = linkedInProfile;

    // Chercher l'utilisateur existant
    let user = await this.prisma.user.findUnique({
      where: { linkedinId },
    });

    if (user) {
      // Mettre à jour les infos si elles ont changé
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: {
          email,
          name,
          picture,
        },
      });
    } else {
      // Créer un nouvel utilisateur
      user = await this.prisma.user.create({
        data: {
          linkedinId,
          email,
          name,
          picture,
          plan: 'beta', // Plan Beta gratuit par défaut (phase de lancement)
        },
      });

      // Créer l'entrée usage pour le nouvel utilisateur
      await this.prisma.usage.create({
        data: {
          userId: user.id,
          commentsUsed: 0,
          regenerationsUsed: 0,
          commentsQuota: 450, // Plan beta: 15/jour * 30 jours
          regenerationsQuota: 450, // Plan beta: 15/jour * 30 jours
        },
      });
    }

    return user;
  }

  /**
   * Génère un JWT pour l'utilisateur
   */
  generateJWT(user: any): string {
    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
    };

    return this.jwtService.sign(payload, {
      expiresIn: '30d', // Token valide 30 jours
    });
  }

  /**
   * TEMPORAIRE - Crée ou récupère l'utilisateur test pour Chrome review
   * À RETIRER après validation
   */
  async findOrCreateTestUser(): Promise<any> {
    const testLinkedInId = 'test-chrome-review-reagichap-2025';
    const testEmail = 'chromereview@reagichap.app';
    const testName = 'Chrome Reviewer Test Account';

    // Chercher l'utilisateur test existant
    let user = await this.prisma.user.findUnique({
      where: { linkedinId: testLinkedInId },
    });

    if (!user) {
      // Créer l'utilisateur test
      user = await this.prisma.user.create({
        data: {
          linkedinId: testLinkedInId,
          email: testEmail,
          name: testName,
          picture: null,
          plan: 'beta', // Plan Beta pour le test
        },
      });

      // Créer l'entrée usage
      await this.prisma.usage.create({
        data: {
          userId: user.id,
          commentsUsed: 0,
          regenerationsUsed: 0,
          commentsQuota: 450, // Plan beta
          regenerationsQuota: 450,
        },
      });
    }

    return user;
  }

  /**
   * Génère un état aléatoire pour OAuth (CSRF protection)
   */
  private generateRandomState(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
