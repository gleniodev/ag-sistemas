import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto): Promise<{ accessToken: string }> {
    const { password } = loginDto;

    // Verifica senha contra variável de ambiente
    if (password !== process.env.ADMIN_PASSWORD) {
      throw new UnauthorizedException('Senha incorreta');
    }

    // Gera token JWT
    const payload = { role: 'admin', timestamp: Date.now() };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken };
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      this.jwtService.verify(token);
      return true;
    } catch {
      return false;
    }
  }
}
