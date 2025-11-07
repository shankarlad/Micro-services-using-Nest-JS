import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtauthModule } from '@app/common';

@Module({
  imports: [UsersModule,JwtauthModule],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
