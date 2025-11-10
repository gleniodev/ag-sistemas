import {
  Injectable,
  Inject,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Intention, IntentionStatus } from './entities/intention.entity';
import { Invitation, InvitationStatus } from './entities/invitation.entity';
import { CreateIntentionDto } from './dto/create-intention.dto';
import { IEmailService } from '../../common/services/email.service';
import { ITokenGenerator } from '../../common/services/token-generator.service';

@Injectable()
export class IntentionsService {
  constructor(
    @InjectRepository(Intention)
    private readonly intentionsRepository: Repository<Intention>,
    @InjectRepository(Invitation)
    private readonly invitationsRepository: Repository<Invitation>,
    @Inject('IEmailService')
    private readonly emailService: IEmailService,
    @Inject('ITokenGenerator')
    private readonly tokenGenerator: ITokenGenerator,
  ) {}

  async create(createIntentionDto: CreateIntentionDto): Promise<Intention> {
    await this.validateUniqueEmail(createIntentionDto.email);

    const intention = this.intentionsRepository.create(createIntentionDto);
    return await this.intentionsRepository.save(intention);
  }

  /**
   */
  private async validateUniqueEmail(email: string): Promise<void> {
    const existingIntention = await this.intentionsRepository.findOne({
      where: { email },
    });

    if (existingIntention) {
      throw new ConflictException('Este email já possui uma intenção cadastrada');
    }
  }

  /**
   */
  async findAll(status?: IntentionStatus): Promise<Intention[]> {
    const where = status ? { status } : {};
    return await this.intentionsRepository.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  /**
   */
  async findOne(id: string): Promise<Intention> {
    const intention = await this.intentionsRepository.findOne({
      where: { id },
    });

    if (!intention) {
      throw new NotFoundException('Intenção não encontrada');
    }

    return intention;
  }

  /**
   */
  async approve(id: string): Promise<{ intention: Intention; invitation: Invitation }> {
    const intention = await this.findOne(id);

    this.validatePendingStatus(intention);

    // Atualiza status
    intention.status = IntentionStatus.APPROVED;
    await this.intentionsRepository.save(intention);

    // Cria convite
    const invitation = await this.createInvitation(intention);

    await this.emailService.sendInvitationEmail(
      intention.email,
      invitation.token,
      intention.name,
    );

    return { intention, invitation };
  }

  /**
   */
  private validatePendingStatus(intention: Intention): void {
    if (intention.status !== IntentionStatus.PENDING) {
      throw new BadRequestException('Apenas intenções pendentes podem ser aprovadas');
    }
  }

  /**
   */
  private async createInvitation(intention: Intention): Promise<Invitation> {
    const { token, expiresAt } = this.tokenGenerator.generateWithExpiry(7);

    const invitation = this.invitationsRepository.create({
      token,
      intentionId: intention.id,
      expiresAt,
    });

    return await this.invitationsRepository.save(invitation);
  }

  /**
   */
  async reject(id: string): Promise<Intention> {
    const intention = await this.findOne(id);

    if (intention.status !== IntentionStatus.PENDING) {
      throw new BadRequestException('Apenas intenções pendentes podem ser rejeitadas');
    }

    intention.status = IntentionStatus.REJECTED;
    return await this.intentionsRepository.save(intention);
  }

  /**
   */
  async validateInvitationToken(token: string): Promise<Invitation> {
    const invitation = await this.findInvitationByToken(token);

    this.validateInvitationStatus(invitation);
    this.validateInvitationExpiry(invitation);

    return invitation;
  }

  /**
   */
  private async findInvitationByToken(token: string): Promise<Invitation> {
    const invitation = await this.invitationsRepository.findOne({
      where: { token },
      relations: ['intention'],
    });

    if (!invitation) {
      throw new NotFoundException('Token de convite inválido');
    }

    return invitation;
  }

  /**
   */
  private validateInvitationStatus(invitation: Invitation): void {
    if (invitation.status === InvitationStatus.COMPLETED) {
      throw new BadRequestException('Este convite já foi utilizado');
    }
  }

  /**
   */
  private async validateInvitationExpiry(invitation: Invitation): Promise<void> {
    if (invitation.status === InvitationStatus.EXPIRED || new Date() > invitation.expiresAt) {
      invitation.status = InvitationStatus.EXPIRED;
      await this.invitationsRepository.save(invitation);
      throw new BadRequestException('Este convite expirou');
    }
  }

  /**
   */
  async markInvitationAsCompleted(token: string): Promise<void> {
    const invitation = await this.invitationsRepository.findOne({
      where: { token },
    });

    if (invitation) {
      invitation.status = InvitationStatus.COMPLETED;
      await this.invitationsRepository.save(invitation);
    }
  }
}
