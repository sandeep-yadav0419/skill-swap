import { Resend } from 'resend';
import { env } from '../config/env';
import { logger } from '../utils/logger';

class EmailService {
  private client: Resend | null;

  constructor() {
    this.client = env.resendApiKey ? new Resend(env.resendApiKey) : null;
  }

  private async send(to: string, subject: string, html: string): Promise<void> {
    if (!this.client) {
      logger.warn('RESEND_API_KEY not set - skipping real email send (dev mode)', { to, subject });
      return;
    }
    try {
      await this.client.emails.send({ from: env.emailFrom, to, subject, html });
    } catch (error) {
      logger.error('Failed to send email', { to, subject, error });
    }
  }

  async sendVerificationEmail(to: string, name: string, token: string): Promise<void> {
    const url = `${env.clientUrl}/verify-email?token=${token}`;
    await this.send(
      to,
      'Verify your SkillSwap AI account',
      `<p>Hi ${name},</p><p>Confirm your email to start swapping skills:</p><p><a href="${url}">${url}</a></p>`
    );
  }

  async sendPasswordResetEmail(to: string, name: string, token: string): Promise<void> {
    const url = `${env.clientUrl}/reset-password?token=${token}`;
    await this.send(
      to,
      'Reset your SkillSwap AI password',
      `<p>Hi ${name},</p><p>Reset your password here (expires in 1 hour):</p><p><a href="${url}">${url}</a></p>`
    );
  }
}

export const emailService = new EmailService();
