import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AiService, CommentMode } from './ai.service';
import { PrismaService } from '../prisma/prisma.service';

interface GenerateCommentsDto {
  postContent: string;
  isRegeneration?: boolean;
  userId?: string; // Temporaire, sera remplacé par JWT token
}

@Controller('api/comments')
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly prisma: PrismaService,
  ) {}

  @Post('generate')
  async generateComments(@Body() body: GenerateCommentsDto) {
    const { postContent, isRegeneration = false, userId } = body;

    if (!postContent) {
      throw new HttpException(
        'postContent is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Logger pour tracking
    console.log(
      isRegeneration
        ? '🔄 Régénération de commentaires demandée'
        : '🧠 Génération de commentaires demandée',
    );

    // TEMPORAIRE: userId pour les tests (sera remplacé par JWT)
    // Pour tester, créez d'abord un user dans la BDD
    const testUserId = userId || 'test-user-id';
    console.log(`👤 User ID (temporaire): ${testUserId}`);

    try {
      // ========================================
      // VÉRIFICATION DES QUOTAS
      // ========================================

      // Récupérer l'usage de l'utilisateur
      let usage = await this.prisma.usage.findUnique({
        where: { userId: testUserId },
      });

      // Si l'utilisateur n'a pas encore d'usage, le créer (pour les tests)
      if (!usage) {
        console.log('⚠️  Usage inexistant, création automatique (mode DEV)');

        // Vérifier si l'user existe
        const user = await this.prisma.user.findUnique({
          where: { id: testUserId },
        });

        if (!user) {
          throw new HttpException(
            'Utilisateur non trouvé. Créez d\'abord un utilisateur dans la BDD.',
            HttpStatus.UNAUTHORIZED,
          );
        }

        // Créer l'usage
        usage = await this.prisma.usage.create({
          data: {
            userId: testUserId,
            commentsUsed: 0,
            regenerationsUsed: 0,
            commentsQuota: user.plan === 'pro' ? 1000 : 10,
            regenerationsQuota: user.plan === 'pro' ? 1000 : 10,
          },
        });
      }

      // Vérifier le quota selon le type de génération
      if (isRegeneration) {
        // Vérifier quota régénération
        if (usage.regenerationsUsed >= usage.regenerationsQuota) {
          throw new HttpException(
            {
              message: 'Quota de régénérations atteint',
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
              message: 'Quota de commentaires atteint',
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
          where: { userId: testUserId },
          data: { regenerationsUsed: { increment: 1 } },
        });
        console.log('✅ Régénération réussie - Compteur incrémenté');
      } else {
        await this.prisma.usage.update({
          where: { userId: testUserId },
          data: { commentsUsed: { increment: 1 } },
        });
        console.log('✅ Génération réussie - Compteur incrémenté');
      }

      // Retourner les suggestions avec les infos de quota
      const updatedUsage = await this.prisma.usage.findUnique({
        where: { userId: testUserId },
      });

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
}
