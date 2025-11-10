import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { MembersService } from './members.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { MemberStatus } from './entities/member.entity';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createMemberDto: CreateMemberDto) {
    const member = await this.membersService.create(createMemberDto);
    return {
      data: member,
      message: 'Cadastro concluído com sucesso! Bem-vindo ao grupo.',
    };
  }

  @Get()
  async findAll(@Query('status') status?: MemberStatus) {
    const members = await this.membersService.findAll(status);
    return {
      data: members,
      meta: {
        total: members.length,
      },
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const member = await this.membersService.findOne(id);
    return {
      data: member,
    };
  }

  @Get(':id/stats')
  async getStats(@Param('id') id: string) {
    const result = await this.membersService.getStats(id);
    return {
      data: result,
    };
  }
}
