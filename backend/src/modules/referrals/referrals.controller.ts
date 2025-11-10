import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ReferralsService } from './referrals.service';
import { CreateReferralDto } from './dto/create-referral.dto';
import { UpdateReferralStatusDto } from './dto/update-referral-status.dto';
import { ReferralStatus } from './entities/referral.entity';

@Controller('referrals')
export class ReferralsController {
  constructor(private readonly referralsService: ReferralsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createReferralDto: CreateReferralDto) {
    const referral = await this.referralsService.create(createReferralDto);
    return {
      data: referral,
      message: 'Indicação criada com sucesso!',
    };
  }

  @Get()
  async findAll(
    @Query('memberId') memberId?: string,
    @Query('type') type?: 'given' | 'received',
    @Query('status') status?: ReferralStatus,
  ) {
    const referrals = await this.referralsService.findAll(memberId, type, status);
    return {
      data: referrals,
      meta: {
        total: referrals.length,
      },
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const referral = await this.referralsService.findOne(id);
    return {
      data: referral,
    };
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateReferralStatusDto,
  ) {
    const referral = await this.referralsService.updateStatus(id, updateStatusDto);
    return {
      data: referral,
      message: 'Status atualizado com sucesso!',
    };
  }

  @Get('stats/:memberId')
  async getStats(@Param('memberId') memberId: string) {
    const stats = await this.referralsService.getStatsByMember(memberId);
    return {
      data: stats,
    };
  }
}
