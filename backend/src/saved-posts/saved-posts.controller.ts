import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

// DTO pour créer un thème
class CreateThemeDto {
  name: string;
}

// DTO pour sauvegarder un post
class SavePostDto {
  themeId: string;
  postUrl: string;
  postTitle?: string;
  postAuthor: string;
  postAuthorImage?: string;
  postContent: string;
  postImages?: string[];
}

@Controller('saved-posts')
export class SavedPostsController {
  constructor(private prisma: PrismaService) {}

  // ========================================
  // GESTION DES THÈMES
  // ========================================

  /**
   * Créer un nouveau thème
   */
  @Post('themes')
  @UseGuards(JwtAuthGuard)
  async createTheme(@Body() dto: CreateThemeDto, @Request() req) {
    try {
      const userId = req.user.sub;

      // Vérifier que le thème n'existe pas déjà
      const existing = await this.prisma.savedPostTheme.findFirst({
        where: {
          userId,
          name: dto.name,
        },
      });

      if (existing) {
        throw new HttpException(
          'Un thème avec ce nom existe déjà',
          HttpStatus.CONFLICT,
        );
      }

      const theme = await this.prisma.savedPostTheme.create({
        data: {
          userId,
          name: dto.name,
        },
      });

      console.log(`✅ Thème créé: ${dto.name} par ${userId}`);
      return theme;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('❌ Erreur création thème:', error);
      throw new HttpException(
        'Erreur lors de la création du thème',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Lister tous les thèmes de l'utilisateur avec le nombre de posts
   */
  @Get('themes')
  @UseGuards(JwtAuthGuard)
  async getThemes(@Request() req) {
    try {
      const userId = req.user.sub;

      const themes = await this.prisma.savedPostTheme.findMany({
        where: { userId },
        include: {
          _count: {
            select: { savedPosts: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      return themes.map((theme) => ({
        id: theme.id,
        name: theme.name,
        createdAt: theme.createdAt,
        postsCount: theme._count.savedPosts,
      }));
    } catch (error) {
      console.error('❌ Erreur récupération thèmes:', error);
      throw new HttpException(
        'Erreur lors de la récupération des thèmes',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Supprimer un thème (et tous ses posts)
   */
  @Delete('themes/:themeId')
  @UseGuards(JwtAuthGuard)
  async deleteTheme(@Param('themeId') themeId: string, @Request() req) {
    try {
      const userId = req.user.sub;

      // Vérifier que le thème appartient à l'utilisateur
      const theme = await this.prisma.savedPostTheme.findFirst({
        where: { id: themeId, userId },
      });

      if (!theme) {
        throw new HttpException('Thème introuvable', HttpStatus.NOT_FOUND);
      }

      await this.prisma.savedPostTheme.delete({
        where: { id: themeId },
      });

      console.log(`✅ Thème supprimé: ${theme.name} par ${userId}`);
      return { success: true, message: 'Thème supprimé' };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('❌ Erreur suppression thème:', error);
      throw new HttpException(
        'Erreur lors de la suppression du thème',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ========================================
  // GESTION DES POSTS SAUVEGARDÉS
  // ========================================

  /**
   * Sauvegarder un post dans un thème
   */
  @Post('posts')
  @UseGuards(JwtAuthGuard)
  async savePost(@Body() dto: SavePostDto, @Request() req) {
    try {
      const userId = req.user.sub;

      // Vérifier que le thème existe et appartient à l'utilisateur
      const theme = await this.prisma.savedPostTheme.findFirst({
        where: { id: dto.themeId, userId },
      });

      if (!theme) {
        throw new HttpException('Thème introuvable', HttpStatus.NOT_FOUND);
      }

      // Vérifier si le post n'est pas déjà sauvegardé dans ce thème
      const existing = await this.prisma.savedPost.findFirst({
        where: {
          themeId: dto.themeId,
          userId,
          postUrl: dto.postUrl,
        },
      });

      if (existing) {
        throw new HttpException(
          'Ce post est déjà sauvegardé dans ce thème',
          HttpStatus.CONFLICT,
        );
      }

      const savedPost = await this.prisma.savedPost.create({
        data: {
          themeId: dto.themeId,
          userId,
          postUrl: dto.postUrl,
          postTitle: dto.postTitle,
          postAuthor: dto.postAuthor,
          postAuthorImage: dto.postAuthorImage,
          postContent: dto.postContent,
          postImages: dto.postImages || [],
        },
      });

      console.log(`✅ Post sauvegardé dans thème ${theme.name} par ${userId}`);
      return savedPost;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('❌ Erreur sauvegarde post:', error);
      throw new HttpException(
        'Erreur lors de la sauvegarde du post',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Lister tous les posts d'un thème
   */
  @Get('themes/:themeId/posts')
  @UseGuards(JwtAuthGuard)
  async getPostsByTheme(@Param('themeId') themeId: string, @Request() req) {
    try {
      const userId = req.user.sub;

      // Vérifier que le thème appartient à l'utilisateur
      const theme = await this.prisma.savedPostTheme.findFirst({
        where: { id: themeId, userId },
      });

      if (!theme) {
        throw new HttpException('Thème introuvable', HttpStatus.NOT_FOUND);
      }

      const posts = await this.prisma.savedPost.findMany({
        where: { themeId, userId },
        orderBy: { savedAt: 'desc' },
      });

      return posts;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('❌ Erreur récupération posts:', error);
      throw new HttpException(
        'Erreur lors de la récupération des posts',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Vérifier si un post est déjà sauvegardé
   */
  @Get('check/:postUrl')
  @UseGuards(JwtAuthGuard)
  async checkIfSaved(@Param('postUrl') postUrl: string, @Request() req) {
    try {
      const userId = req.user.sub;
      const decodedUrl = decodeURIComponent(postUrl);

      const savedPost = await this.prisma.savedPost.findFirst({
        where: { userId, postUrl: decodedUrl },
        include: { theme: true },
      });

      return {
        isSaved: !!savedPost,
        theme: savedPost ? savedPost.theme : null,
      };
    } catch (error) {
      console.error('❌ Erreur vérification post:', error);
      throw new HttpException(
        'Erreur lors de la vérification',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Supprimer un post sauvegardé
   */
  @Delete('posts/:postId')
  @UseGuards(JwtAuthGuard)
  async deletePost(@Param('postId') postId: string, @Request() req) {
    try {
      const userId = req.user.sub;

      // Vérifier que le post appartient à l'utilisateur
      const post = await this.prisma.savedPost.findFirst({
        where: { id: postId, userId },
      });

      if (!post) {
        throw new HttpException('Post introuvable', HttpStatus.NOT_FOUND);
      }

      await this.prisma.savedPost.delete({
        where: { id: postId },
      });

      console.log(`✅ Post supprimé par ${userId}`);
      return { success: true, message: 'Post supprimé' };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      console.error('❌ Erreur suppression post:', error);
      throw new HttpException(
        'Erreur lors de la suppression du post',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
