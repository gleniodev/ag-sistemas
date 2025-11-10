import { IsString, IsNotEmpty, IsOptional, IsObject, Length, IsUrl } from 'class-validator';

export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  invitationToken: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 255)
  position: string;

  @IsString()
  @IsOptional()
  @Length(10, 1000)
  bio?: string;

  @IsUrl()
  @IsOptional()
  website?: string;

  @IsUrl()
  @IsOptional()
  linkedin?: string;

  @IsObject()
  @IsOptional()
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
}
