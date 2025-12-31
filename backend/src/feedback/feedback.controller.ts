import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import * as emailjs from '@emailjs/nodejs';

interface FeedbackDto {
  message: string;
}

@Controller('api/feedback')
export class FeedbackController {
  @Post()
  async sendFeedback(@Body() body: FeedbackDto) {
    const { message } = body;

    if (!message || message.trim().length === 0) {
      throw new HttpException(
        'Message is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      console.log('📨 Envoi du feedback...');

      const templateParams = {
        name: 'Utilisateur Anonyme',
        message: message.trim(),
        email: 'anonyme@reagichap.app'
      };

      await emailjs.send(
        'service_5i7chsf',     // Service ID
        'template_w4w95uq',    // Template ID
        templateParams,
        {
          publicKey: 'CK6KHIuPUOJZHKWNY',
          privateKey: process.env.EMAILJS_PRIVATE_KEY || '', // À ajouter dans .env
        }
      );

      console.log('✅ Feedback envoyé avec succès');

      return {
        success: true,
        message: 'Feedback envoyé avec succès'
      };

    } catch (error) {
      console.error('❌ Erreur envoi feedback:', error);
      throw new HttpException(
        'Erreur lors de l\'envoi du feedback',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
