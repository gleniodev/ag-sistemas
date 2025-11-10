import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IntentionsController } from './intentions.controller';
import { IntentionsService } from './intentions.service';
import { Intention } from './entities/intention.entity';
import { Invitation } from './entities/invitation.entity';
import { AuthModule } from '../auth/auth.module';
import { EmailService } from '../../common/services/email.service';
import { TokenGeneratorService } from '../../common/services/token-generator.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Intention, Invitation]),
    AuthModule,
  ],
  controllers: [IntentionsController],
  providers: [
    IntentionsService,
    {
      provide: 'IEmailService',
      useClass: EmailService,
    },
    {
      provide: 'ITokenGenerator',
      useClass: TokenGeneratorService,
    },
  ],
  exports: [IntentionsService],
})
export class IntentionsModule {}
