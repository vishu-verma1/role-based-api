import {  Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from 'src/user/entities/user.entity';


@Module({
  imports: [
    ConfigModule,
    SequelizeModule.forFeature([User])
  ],
  providers: [AuthService,],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
