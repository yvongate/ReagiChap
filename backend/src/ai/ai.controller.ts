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
   * Vérifie si les quotas quotidiens doivent être resetés (nouveau jour)
   * Reset automatique à minuit
   */
  private async checkAndResetDailyQuota(usage: any): Promise<any> {
    const now = new Date();
    const lastReset = new Date(usage.lastDailyResetAt);

    // Vérifier si on est un nouveau jour
    const isSameDay =
      now.getFullYear() === lastReset.getFullYear() &&
      now.getMonth() === lastReset.getMonth() &&
      now.getDate() === lastReset.getDate();

    if (!isSameDay) {
      console.log('🔄 Nouveau jour détecté - Reset des quotas quotidiens');

      // Reset les compteurs quotidiens
      const updated = await this.prisma.usage.update({
        where: { userId: usage.userId },
        data: {
          dailyCommentsUsed: 0,
          dailyRegenerationsUsed: 0,
          lastDailyResetAt: now,
        },
      });

      return updated;
    }

    return usage;
  }

  /**
   * Vérifie si les quotas mensuels doivent être resetés (nouveau mois)
   * Reset automatique le 1er du mois
   */
  private async checkAndResetMonthlyQuota(usage: any): Promise<any> {
    const now = new Date();
    const lastReset = new Date(usage.lastMonthlyResetAt);

    // Vérifier si on est un nouveau mois
    const isSameMonth =
      now.getFullYear() === lastReset.getFullYear() &&
      now.getMonth() === lastReset.getMonth();

    if (!isSameMonth) {
      console.log('🔄 Nouveau mois détecté - Reset des quotas mensuels');

      // Reset les compteurs mensuels
      const updated = await this.prisma.usage.update({
        where: { userId: usage.userId },
        data: {
          monthlyCommentsUsed: 0,
          monthlyRegenerationsUsed: 0,
          lastMonthlyResetAt: now,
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

          // Remettre les quotas beta (10/jour, 300/mois)
          if (usage) {
            await this.prisma.usage.update({
              where: { userId },
              data: {
                dailyCommentsQuota: 10,
                dailyRegenerationsQuota: 10,
                monthlyCommentsQuota: 300,
                monthlyRegenerationsQuota: 300,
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
        const isInfluencerOrPro = user.plan === 'pro' || user.plan === 'influencer';
        const dailyQuota = isInfluencerOrPro ? 32 : 10;
        const monthlyQuota = isInfluencerOrPro ? 1000 : 300;

        usage = await this.prisma.usage.create({
          data: {
            userId: userId,
            dailyCommentsUsed: 0,
            dailyRegenerationsUsed: 0,
            monthlyCommentsUsed: 0,
            monthlyRegenerationsUsed: 0,
            dailyCommentsQuota: dailyQuota,
            dailyRegenerationsQuota: dailyQuota,
            monthlyCommentsQuota: monthlyQuota,
            monthlyRegenerationsQuota: monthlyQuota,
          },
        });
      }

      // Vérifier et reset les quotas quotidiens si nouveau jour
      usage = await this.checkAndResetDailyQuota(usage);
      if (!usage) {
        throw new HttpException(
          'Usage data not found after daily reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Vérifier et reset les quotas mensuels si nouveau mois
      usage = await this.checkAndResetMonthlyQuota(usage);
      if (!usage) {
        throw new HttpException(
          'Usage data not found after monthly reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Vérifier le quota selon le type de génération
      if (isRegeneration) {
        // Vérifier quota régénération quotidien
        if (usage.dailyRegenerationsUsed >= usage.dailyRegenerationsQuota) {
          throw new HttpException(
            {
              message: 'Quota quotidien de régénérations atteint. Revenez demain !',
              type: 'DAILY_REGENERATION_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.dailyRegenerationsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }

        // Vérifier quota régénération mensuel
        if (usage.monthlyRegenerationsUsed >= usage.monthlyRegenerationsQuota) {
          throw new HttpException(
            {
              message: 'Quota mensuel de régénérations atteint. Revenez le mois prochain !',
              type: 'MONTHLY_REGENERATION_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.monthlyRegenerationsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }

        console.log(
          `📊 Quota régénération: ${usage.dailyRegenerationsUsed + 1}/${usage.dailyRegenerationsQuota} (jour) | ${usage.monthlyRegenerationsUsed + 1}/${usage.monthlyRegenerationsQuota} (mois)`,
        );
      } else {
        // Vérifier quota commentaires quotidien
        if (usage.dailyCommentsUsed >= usage.dailyCommentsQuota) {
          throw new HttpException(
            {
              message: 'Quota quotidien de commentaires atteint. Revenez demain !',
              type: 'DAILY_COMMENT_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.dailyCommentsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }

        // Vérifier quota commentaires mensuel
        if (usage.monthlyCommentsUsed >= usage.monthlyCommentsQuota) {
          throw new HttpException(
            {
              message: 'Quota mensuel de commentaires atteint. Revenez le mois prochain !',
              type: 'MONTHLY_COMMENT_QUOTA_EXCEEDED',
              remaining: 0,
              quota: usage.monthlyCommentsQuota,
            },
            HttpStatus.FORBIDDEN,
          );
        }

        console.log(
          `📊 Quota commentaires: ${usage.dailyCommentsUsed + 1}/${usage.dailyCommentsQuota} (jour) | ${usage.monthlyCommentsUsed + 1}/${usage.monthlyCommentsQuota} (mois)`,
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
          data: {
            dailyRegenerationsUsed: { increment: 1 },
            monthlyRegenerationsUsed: { increment: 1 },
          },
        });
        console.log('✅ Régénération réussie - Compteurs quotidien et mensuel incrémentés');
      } else {
        await this.prisma.usage.update({
          where: { userId: userId },
          data: {
            dailyCommentsUsed: { increment: 1 },
            monthlyCommentsUsed: { increment: 1 },
          },
        });
        console.log('✅ Génération réussie - Compteurs quotidien et mensuel incrémentés');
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
          // Quotas quotidiens
          dailyCommentsUsed: updatedUsage.dailyCommentsUsed,
          dailyCommentsQuota: updatedUsage.dailyCommentsQuota,
          dailyRegenerationsUsed: updatedUsage.dailyRegenerationsUsed,
          dailyRegenerationsQuota: updatedUsage.dailyRegenerationsQuota,
          // Quotas mensuels
          monthlyCommentsUsed: updatedUsage.monthlyCommentsUsed,
          monthlyCommentsQuota: updatedUsage.monthlyCommentsQuota,
          monthlyRegenerationsUsed: updatedUsage.monthlyRegenerationsUsed,
          monthlyRegenerationsQuota: updatedUsage.monthlyRegenerationsQuota,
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

      // Vérifier et reset les quotas quotidiens si nouveau jour
      usage = await this.checkAndResetDailyQuota(usage);
      if (!usage) {
        throw new HttpException(
          'Usage data not found after daily reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Vérifier et reset les quotas mensuels si nouveau mois
      usage = await this.checkAndResetMonthlyQuota(usage);
      if (!usage) {
        throw new HttpException(
          'Usage data not found after monthly reset',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return {
        quota: {
          // Quotas quotidiens
          dailyCommentsUsed: usage.dailyCommentsUsed,
          dailyCommentsQuota: usage.dailyCommentsQuota,
          dailyRegenerationsUsed: usage.dailyRegenerationsUsed,
          dailyRegenerationsQuota: usage.dailyRegenerationsQuota,
          // Quotas mensuels
          monthlyCommentsUsed: usage.monthlyCommentsUsed,
          monthlyCommentsQuota: usage.monthlyCommentsQuota,
          monthlyRegenerationsUsed: usage.monthlyRegenerationsUsed,
          monthlyRegenerationsQuota: usage.monthlyRegenerationsQuota,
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
