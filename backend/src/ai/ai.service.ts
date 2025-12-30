import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import * as fs from 'fs';
import * as path from 'path';

export interface CommentMode {
  mode: 'normal' | 'question' | 'punchy';
  text: string;
}

interface AIParameters {
  model: string | number;
  temperature: string | number;
  top_p: string | number;
  frequency_penalty: string | number;
  presence_penalty: string | number;
  max_tokens: string | number;
}

@Injectable()
export class AiService {
  private readonly apiKey: string;
  private readonly apiUrl: string;

  constructor(
    private configService: ConfigService,
    private httpService: HttpService,
  ) {
    this.apiKey = this.configService.get<string>('DEEPINFRA_API_KEY') || '';
    this.apiUrl = this.configService.get<string>('DEEPINFRA_API_URL') || '';

    if (!this.apiKey || !this.apiUrl) {
      throw new Error('DEEPINFRA_API_KEY and DEEPINFRA_API_URL must be set in environment variables');
    }
  }

  /**
   * Lit un fichier de prompt depuis src/ai/prompts
   */
  private readPrompt(mode: string): string {
    const promptPath = path.join(__dirname, 'prompts', `prompt_${mode}.txt`);
    return fs.readFileSync(promptPath, 'utf-8');
  }

  /**
   * Lit et parse les paramètres depuis src/ai/params
   */
  private readParams(mode: string): AIParameters {
    const paramsPath = path.join(__dirname, 'params', `parametre_${mode}.txt`);
    const content = fs.readFileSync(paramsPath, 'utf-8');

    const params: any = {};
    const lines = content.split('\n');

    for (const line of lines) {
      if (line.includes(':') && !line.trim().startsWith('//')) {
        const [key, value] = line.split(':');
        const cleanKey = key.trim();
        let cleanValueStr = value.trim().replace(/,?\s*\/\/.*$/, '').replace(/,$/, '');
        let cleanValue: string | number = cleanValueStr;

        // Convertir les valeurs
        if (cleanValueStr.startsWith("'") || cleanValueStr.startsWith('"')) {
          cleanValue = cleanValueStr.slice(1, -1);
        } else if (!isNaN(Number(cleanValueStr))) {
          cleanValue = parseFloat(cleanValueStr);
        }

        params[cleanKey] = cleanValue;
      }
    }

    return params as AIParameters;
  }

  /**
   * Génère un commentaire pour un mode spécifique
   */
  private async generateSingleComment(
    mode: 'normal' | 'question' | 'punchy',
    postContent: string,
  ): Promise<string> {
    const prompt = this.readPrompt(mode);
    const params = this.readParams(mode);

    const requestBody = {
      model: params.model,
      messages: [
        {
          role: 'system',
          content: prompt,
        },
        {
          role: 'user',
          content: `Post LinkedIn:\n${postContent}\n\n⚠️ INTERDIT DE COPIER: Ne reprends AUCUNE phrase du post. Utilise ton propre vocabulaire.\nGénère un commentaire naturel.`,
        },
      ],
      temperature: params.temperature,
      top_p: params.top_p,
      frequency_penalty: params.frequency_penalty,
      presence_penalty: params.presence_penalty,
      max_tokens: params.max_tokens,
    };

    try {
      const response = await firstValueFrom(
        this.httpService.post(this.apiUrl, requestBody, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.apiKey}`,
          },
        }),
      );

      const content = response.data.choices[0].message.content.trim();
      // Nettoyer les guillemets au début et à la fin (guillemets droits " et courbes "")
      return content.replace(/^["""]|["""]$/g, '').trim();
    } catch (error) {
      console.error(`Error generating ${mode} comment:`, error.response?.data || error.message);
      throw new HttpException(
        `Failed to generate ${mode} comment`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Génère les 3 commentaires (normal, question, punchy)
   */
  async generateComments(postContent: string): Promise<CommentMode[]> {
    if (!postContent || postContent.trim().length === 0) {
      throw new HttpException('Post content is required', HttpStatus.BAD_REQUEST);
    }

    try {
      const modes: Array<'normal' | 'question' | 'punchy'> = ['normal', 'question', 'punchy'];

      const comments = await Promise.all(
        modes.map(async (mode) => ({
          mode,
          text: await this.generateSingleComment(mode, postContent),
        })),
      );

      return comments;
    } catch (error) {
      throw new HttpException(
        'Failed to generate comments',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
