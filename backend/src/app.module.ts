import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { IntentionsModule } from './modules/intentions/intentions.module';
import { MembersModule } from './modules/members/members.module';
import { ReferralsModule } from './modules/referrals/referrals.module';
import { databaseConfig } from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(databaseConfig),
    AuthModule,
    IntentionsModule,
    MembersModule,
    ReferralsModule,
  ],
})
export class AppModule {}
