import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Referral, ReferralStatus } from './entities/referral.entity';
import { CreateReferralDto } from './dto/create-referral.dto';
import { UpdateReferralStatusDto } from './dto/update-referral-status.dto';

@Injectable()
export class ReferralsService {
  constructor(
    @InjectRepository(Referral)
    private referralsRepository: Repository<Referral>,
  ) {}

  async create(createReferralDto: CreateReferralDto): Promise<Referral> {
    if (createReferralDto.fromMemberId === createReferralDto.toMemberId) {
      throw new BadRequestException('Você não pode criar uma indicação para si mesmo');
    }

    const referral = this.referralsRepository.create(createReferralDto);
    return await this.referralsRepository.save(referral);
  }

  async findAll(memberId?: string, type?: 'given' | 'received', status?: ReferralStatus) {
    const queryBuilder = this.referralsRepository
      .createQueryBuilder('referral')
      .leftJoinAndSelect('referral.fromMember', 'fromMember')
      .leftJoinAndSelect('referral.toMember', 'toMember')
      .orderBy('referral.createdAt', 'DESC');

    if (memberId && type === 'given') {
      queryBuilder.where('referral.fromMemberId = :memberId', { memberId });
    } else if (memberId && type === 'received') {
      queryBuilder.where('referral.toMemberId = :memberId', { memberId });
    } else if (memberId) {
      queryBuilder.where(
        '(referral.fromMemberId = :memberId OR referral.toMemberId = :memberId)',
        { memberId },
      );
    }

    if (status) {
      queryBuilder.andWhere('referral.status = :status', { status });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Referral> {
    const referral = await this.referralsRepository.findOne({
      where: { id },
      relations: ['fromMember', 'toMember'],
    });

    if (!referral) {
      throw new NotFoundException('Indicação não encontrada');
    }

    return referral;
  }

  async updateStatus(id: string, updateStatusDto: UpdateReferralStatusDto): Promise<Referral> {
    const referral = await this.findOne(id);

    referral.status = updateStatusDto.status;
    if (updateStatusDto.notes) {
      referral.notes = updateStatusDto.notes;
    }

    return await this.referralsRepository.save(referral);
  }

  async getStatsByMember(memberId: string) {
    const given = await this.referralsRepository.count({
      where: { fromMemberId: memberId },
    });

    const received = await this.referralsRepository.count({
      where: { toMemberId: memberId },
    });

    const closed = await this.referralsRepository.count({
      where: [
        { fromMemberId: memberId, status: ReferralStatus.CLOSED },
        { toMemberId: memberId, status: ReferralStatus.CLOSED },
      ],
    });

    return {
      given,
      received,
      closed,
    };
  }
}
