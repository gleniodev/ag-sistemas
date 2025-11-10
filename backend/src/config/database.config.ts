import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Intention } from '../modules/intentions/entities/intention.entity';
import { Invitation } from '../modules/intentions/entities/invitation.entity';
import { Member } from '../modules/members/entities/member.entity';
import { Referral } from '../modules/referrals/entities/referral.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  database: process.env.DATABASE_NAME || 'networking_platform',
  entities: [Intention, Invitation, Member, Referral],
  synchronize: process.env.NODE_ENV === 'development', // Only for development
  logging: process.env.NODE_ENV === 'development',
};
