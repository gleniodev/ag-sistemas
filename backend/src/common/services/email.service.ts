import { Injectable, Logger } from '@nestjs/common';

export interface IEmailService {
  sendInvitationEmail(email: string, token: string, name: string): Promise<void>;
}

@Injectable()
export class EmailService implements IEmailService {
  private readonly logger = new Logger(EmailService.name);

  async sendInvitationEmail(
    email: string,
    token: string,
    name: string,
  ): Promise<void> {
    // Em produção, integrar com serviço de email (SendGrid, AWS SES, etc)
    // Por enquanto, apenas simula o envio

    const invitationLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/cadastro/${token}`;

    this.logger.log(`
      Email de convite simulado
      ========================================
      Para: ${email}
      Destinatário: ${name}
      Link: ${invitationLink}
      ========================================
    `);

    // Simula delay de envio
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
