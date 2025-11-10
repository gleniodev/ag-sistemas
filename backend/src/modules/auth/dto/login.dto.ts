import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsString()
  @MinLength(3, { message: 'Senha deve ter no mínimo 3 caracteres' })
  password: string;
}
