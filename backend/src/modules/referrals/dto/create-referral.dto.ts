import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsOptional,
  IsNumber,
  Length,
  Min,
} from 'class-validator';

export class CreateReferralDto {
  @IsUUID()
  @IsNotEmpty()
  fromMemberId: string;

  @IsUUID()
  @IsNotEmpty()
  toMemberId: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 255)
  clientName: string;

  @IsString()
  @IsOptional()
  @Length(5, 255)
  clientContact?: string;

  @IsString()
  @IsNotEmpty()
  @Length(10, 1000)
  description: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  estimatedValue?: number;
}
