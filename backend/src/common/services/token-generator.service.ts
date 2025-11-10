import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export interface ITokenGenerator {
  generate(): string;
  generateWithExpiry(daysToExpire: number): { token: string; expiresAt: Date };
}

@Injectable()
export class TokenGeneratorService implements ITokenGenerator {
  generate(): string {
    return uuidv4();
  }

  generateWithExpiry(daysToExpire: number): { token: string; expiresAt: Date } {
    const token = this.generate();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + daysToExpire);

    return { token, expiresAt };
  }
}
