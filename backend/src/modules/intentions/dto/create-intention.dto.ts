import { IsString, IsEmail, IsNotEmpty, Length } from 'class-validator';

export class CreateIntentionDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 255)
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(10, 20)
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 255)
  company: string;
}
