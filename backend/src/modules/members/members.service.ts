import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member, MemberStatus } from './entities/member.entity';
import { CreateMemberDto } from './dto/create-member.dto';
import { IntentionsService } from '../intentions/intentions.service';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private membersRepository: Repository<Member>,
    private intentionsService: IntentionsService,
  ) {}

  async create(createMemberDto: CreateMemberDto): Promise<Member> {
    // Validate invitation token
    const invitation = await this.intentionsService.validateInvitationToken(
      createMemberDto.invitationToken,
    );

    const { intention } = invitation;

    // Create member from intention data
    const member = this.membersRepository.create({
      intentionId: intention.id,
      name: intention.name,
      email: intention.email,
      phone: intention.phone,
      company: intention.company,
      position: createMemberDto.position,
      bio: createMemberDto.bio,
      website: createMemberDto.website,
      linkedin: createMemberDto.linkedin,
      address: createMemberDto.address,
      status: MemberStatus.ACTIVE,
    });

    const savedMember = await this.membersRepository.save(member);

    // Mark invitation as completed
    await this.intentionsService.markInvitationAsCompleted(createMemberDto.invitationToken);

    return savedMember;
  }

  async findAll(status?: MemberStatus): Promise<Member[]> {
    const where = status ? { status } : {};
    return await this.membersRepository.find({
      where,
      order: { joinedAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Member> {
    const member = await this.membersRepository.findOne({
      where: { id },
      relations: ['referralsGiven', 'referralsReceived'],
    });

    if (!member) {
      throw new NotFoundException('Membro não encontrado');
    }

    return member;
  }

  async getStats(id: string) {
    const member = await this.findOne(id);

    return {
      member,
      stats: {
        referralsGiven: member.referralsGiven?.length || 0,
        referralsReceived: member.referralsReceived?.length || 0,
      },
    };
  }
}
