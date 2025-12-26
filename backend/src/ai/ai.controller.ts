import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AiService, CommentMode } from './ai.service';

interface GenerateCommentsDto {
  postContent: string;
}

@Controller('api/comments')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate')
  async generateComments(@Body() body: GenerateCommentsDto) {
    const { postContent } = body;

    if (!postContent) {
      throw new HttpException(
        'postContent is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      const suggestions = await this.aiService.generateComments(postContent);
      return { suggestions };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to generate comments',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
