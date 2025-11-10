import { IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { ReferralStatus } from '../entities/referral.entity';

export class UpdateReferralStatusDto {
  @IsEnum(ReferralStatus)
  status: ReferralStatus;

  @IsString()
  @IsOptional()
  @Length(5, 1000)
  notes?: string;
}
