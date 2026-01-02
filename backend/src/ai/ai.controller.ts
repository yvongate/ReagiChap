import { Controller, Post, Get, Body, HttpException, HttpStatus, UseGuards, Request } from '@nestjs/common';
import { AiService, CommentMode } from './ai.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface GenerateCommentsDto {
  postContent: string;
  isRegeneration?: boolean;
}

@Controller('api')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Vérifie si les quotas doivent être resetés (nouveau jour)
   * Reset automatique à minuit
   */
  private async checkAndResetDailyQuota(usage: any): Promise<any> {
    const now = new Date();
    const lastReset = new Date(usage.lastResetAt);

    // Vérifier si on est un nouveau jour
    const isSameDay =
      now.getFullYear() === lastReset.getFullYear() &&
      now.getMonth() === lastReset.getMonth() &&
      now.getDate() === lastReset.getDate();

    if (!isSameDay) {
      console.log('🔄 Nouveau jour détecté - Reset des quotas quotidiens');

      // Reset les compteurs
      const updated = await this.prisma.usage.update({
        where: { userId: usage.userId },
        data: {
          commentsUsed: 0,
          regenerationsUsed: 0,
          lastResetAt: now,
        },
      });

      return updated;
    }

    return usage;
  }

  @Post('comments/generate')
  @UseGuards(JwtAuthGuard) // Protection par JWT
  async generateComments(@Body() body: GenerateCommentsDto, @Request() req) {
    const { postContent, isRegeneration = false } = body;

    if (!postContent) {
      throw new HttpException(
        'postContent is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Extraire l'userId du JWT token
    const userId = req.user.sub; // 'sub' contient l'ID utilisateur
    console.log(`👤 User ID (from JWT): ${userId}`);

    // Logger pour tracking
    console.log(
      isRegeneration
        ? '🔄 Régénération de commentaires demandée'
        : '🧠 Génération de commentaires demandée',
    );

    try {
      // ========================================
      // VÉRIFICATION DES QUOTAS
      // ========================================

      // Récupérer l'usage de l'utilisateur
      let usage = await this.prisma.usage.findUnique({
        where: { userId },
      });

      // Vérifier si l'user existe et gérer l'expiration influencer
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new HttpException(
          'Utilisateur non trouvé',
          HttpStatus.UNAUTHORIZED,
        );
      }

      // Vérifier si le plan influencer a expiré
      if (user.plan === 'influencer' && user.influencerExpiresAt) {
        const now = new Date();
        if (now > user.influencerExpiresAt) {
          console.log(`⏰ Plan influencer expiré pour ${user.email}, retour au plan beta`);

          // Remettre en plan beta
          await this.prisma.user.update({
            where: { id: userId },
            data: {
              plan: 'beta',
              influencerExpiresAt: null,
            },
          });

          // Remettre les quotas beta
          if (usage) {
            await this.prisma.usage.update({
              where: { userId },
              data: {
                commentsQuota: 10,
                regenerationsQuota: 10,
              },
            });
          }

          // Recharger l'usage
          usage = await this.prisma.usage.findUnique({
            where: { userId },
          });
        }
      }

      // Si l'utilisateur n'a pas encore d'usage, le créer
      if (!usage) {
        console.log('⚠️  Usage inexistant, création automatique');

        // Créer l'usage selon le plan actuel
        const quotas = user.plan === 'pro' || user.plan === 'influencer' ? 1000 : 10;

        usage = await this.prisma.usage.create({
          data: {
            userId: userId,
            commentsUsed: 0,
            regenerationsUsed: 0,
            commentsQuota: quotas,
            regenerationsQuota: quotas,
          },
        });
      }

      // Vérifier et reset les quotas si on est un nouveau jour
      usage = await this.checkAndResetDailyQuota(usage);

      if (!usage) {
        throw new HttpException(
          'Usage data not found after reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Vérifier le quota selon le type de génération
      if (isRegeneration) {
        // Vérifier quota régénération
        if (usage.regenerationsUsed >= usage.regenerationsQuota) {
          throw new HttpException(
            {
              message: 'Quota de régénérations atteint. Revenez demain !',
              type: 'REGENERATION_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.regenerationsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }
        console.log(
          `📊 Quota régénération: ${usage.regenerationsUsed + 1}/${usage.regenerationsQuota}`,
        );
      } else {
        // Vérifier quota commentaires
        if (usage.commentsUsed >= usage.commentsQuota) {
          throw new HttpException(
            {
              message: 'Quota de commentaires atteint. Revenez demain !',
              type: 'COMMENT_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.commentsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }
        console.log(
          `📊 Quota commentaires: ${usage.commentsUsed + 1}/${usage.commentsQuota}`,
        );
      }

      // ========================================
      // GÉNÉRATION DES COMMENTAIRES
      // ========================================

      const suggestions = await this.aiService.generateComments(postContent);

      // ========================================
      // INCRÉMENTATION DES COMPTEURS
      // ========================================

      if (isRegeneration) {
        await this.prisma.usage.update({
          where: { userId: userId },
          data: { regenerationsUsed: { increment: 1 } },
        });
        console.log('✅ Régénération réussie - Compteur incrémenté');
      } else {
        await this.prisma.usage.update({
          where: { userId: userId },
          data: { commentsUsed: { increment: 1 } },
        });
        console.log('✅ Génération réussie - Compteur incrémenté');
      }

      // Retourner les suggestions avec les infos de quota
      const updatedUsage = await this.prisma.usage.findUnique({
        where: { userId: userId },
      });

      if (!updatedUsage) {
        throw new HttpException(
          'Usage data not found',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return {
        suggestions,
        quota: {
          commentsUsed: updatedUsage.commentsUsed,
          commentsQuota: updatedUsage.commentsQuota,
          regenerationsUsed: updatedUsage.regenerationsUsed,
          regenerationsQuota: updatedUsage.regenerationsQuota,
        },
      };
    } catch (error) {
      // Si c'est une HttpException, la relancer telle quelle
      if (error instanceof HttpException) {
        throw error;
      }

      // Sinon, wrapper dans une HttpException
      throw new HttpException(
        error.message || 'Failed to generate comments',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('quota')
  @UseGuards(JwtAuthGuard) // Protection par JWT
  async getQuota(@Request() req) {
    try {
      // Extraire l'userId du JWT token
      const userId = req.user.sub;
      console.log(`📊 Récupération des quotas pour l'utilisateur: ${userId}`);

      // Récupérer l'usage de l'utilisateur
      let usage = await this.prisma.usage.findUnique({
        where: { userId },
      });

      if (!usage) {
        throw new HttpException(
          'Usage data not found',
          HttpStatus.NOT_FOUND,
        );
      }

      // Vérifier et reset les quotas si on est un nouveau jour
      usage = await this.checkAndResetDailyQuota(usage);

      if (!usage) {
        throw new HttpException(
          'Usage data not found after reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return {
        quota: {
          commentsUsed: usage.commentsUsed,
          commentsQuota: usage.commentsQuota,
          regenerationsUsed: usage.regenerationsUsed,
          regenerationsQuota: usage.regenerationsQuota,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        error.message || 'Failed to get quota',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
