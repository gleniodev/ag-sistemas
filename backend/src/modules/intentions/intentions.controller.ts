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
  UseGuards,
} from '@nestjs/common';
import { IntentionsService } from './intentions.service';
import { CreateIntentionDto } from './dto/create-intention.dto';
import { IntentionStatus } from './entities/intention.entity';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('intentions')
export class IntentionsController {
  constructor(private readonly intentionsService: IntentionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createIntentionDto: CreateIntentionDto) {
    const intention = await this.intentionsService.create(createIntentionDto);
    return {
      data: intention,
      message: 'Intenção enviada com sucesso! Aguarde aprovação do administrador.',
    };
  }

  @Get()
  @UseGuards(AdminGuard)
  async findAll(@Query('status') status?: IntentionStatus) {
    const intentions = await this.intentionsService.findAll(status);
    return {
      data: intentions,
      meta: {
        total: intentions.length,
      },
    };
  }

  @Get(':id')
  @UseGuards(AdminGuard)
  async findOne(@Param('id') id: string) {
    const intention = await this.intentionsService.findOne(id);
    return {
      data: intention,
    };
  }

  @Patch(':id/approve')
  @UseGuards(AdminGuard)
  async approve(@Param('id') id: string) {
    const result = await this.intentionsService.approve(id);
    return {
      data: result,
      message: 'Intenção aprovada e convite gerado com sucesso!',
    };
  }

  @Patch(':id/reject')
  @UseGuards(AdminGuard)
  async reject(@Param('id') id: string) {
    const intention = await this.intentionsService.reject(id);
    return {
      data: intention,
      message: 'Intenção rejeitada.',
    };
  }

  @Get('invitations/:token/validate')
  async validateToken(@Param('token') token: string) {
    const invitation = await this.intentionsService.validateInvitationToken(token);
    return {
      data: {
        valid: true,
        intention: invitation.intention,
      },
    };
  }
}
