import { Controller, Post, Get, Body, HttpException, HttpStatus, Headers } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface GrantInfluencerDto {
  email: string;
  duration: number; // en mois
}

@Controller('admin')
export class AdminController {
  constructor(private prisma: PrismaService) {}

  /**
   * Endpoint pour activer un influenceur
   * Protégé par un secret admin simple
   */
  @Post('grant-influencer')
  async grantInfluencer(
    @Body() body: GrantInfluencerDto,
    @Headers('x-admin-secret') adminSecret: string,
  ) {
    // Vérifier le secret admin
    const ADMIN_SECRET = process.env.ADMIN_SECRET || 'reagichap-admin-2025';
    if (adminSecret !== ADMIN_SECRET) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }

    const { email, duration } = body;

    if (!email || !duration) {
      throw new HttpException(
        'Email et durée requis',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      // Chercher l'utilisateur par email
      const user = await this.prisma.user.findUnique({
        where: { email },
        include: { usage: true },
      });

      if (!user) {
        throw new HttpException(
          `Utilisateur avec email ${email} introuvable`,
          HttpStatus.NOT_FOUND,
        );
      }

      // Calculer la date d'expiration
      const expiresAt = new Date();
      expiresAt.setMonth(expiresAt.getMonth() + duration);

      // Mettre à jour le plan
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          plan: 'influencer',
          influencerExpiresAt: expiresAt,
        },
      });

      // Mettre à jour les quotas (1000/mois au lieu de 10/jour)
      if (user.usage) {
        await this.prisma.usage.update({
          where: { userId: user.id },
          data: {
            commentsQuota: 1000,
            regenerationsQuota: 1000,
          },
        });
      } else {
        // Créer l'usage si n'existe pas
        await this.prisma.usage.create({
          data: {
            userId: user.id,
            commentsUsed: 0,
            regenerationsUsed: 0,
            commentsQuota: 1000,
            regenerationsQuota: 1000,
          },
        });
      }

      console.log(`✅ Influenceur activé: ${email} jusqu'au ${expiresAt.toLocaleDateString()}`);

      return {
        success: true,
        message: `Influenceur ${user.name} activé jusqu'au ${expiresAt.toLocaleDateString()}`,
        user: {
          email: user.email,
          name: user.name,
          plan: 'influencer',
          expiresAt: expiresAt,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('❌ Erreur activation influenceur:', error);
      throw new HttpException(
        'Erreur lors de l\'activation',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Liste tous les influenceurs actifs
   */
  @Get('influencers')
  async listInfluencers(@Headers('x-admin-secret') adminSecret: string) {
    // Vérifier le secret admin
    const ADMIN_SECRET = process.env.ADMIN_SECRET || 'reagichap-admin-2025';
    if (adminSecret !== ADMIN_SECRET) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }

    try {
      const influencers = await this.prisma.user.findMany({
        where: {
          plan: 'influencer',
        },
        include: {
          usage: true,
        },
        orderBy: {
          influencerExpiresAt: 'asc',
        },
      });

      const now = new Date();

      return influencers.map((inf) => ({
        email: inf.email,
        name: inf.name,
        expiresAt: inf.influencerExpiresAt,
        isExpired: inf.influencerExpiresAt && inf.influencerExpiresAt < now,
        commentsUsed: inf.usage?.commentsUsed || 0,
        commentsQuota: inf.usage?.commentsQuota || 1000,
      }));
    } catch (error) {
      console.error('❌ Erreur liste influenceurs:', error);
      throw new HttpException(
        'Erreur lors de la récupération',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
